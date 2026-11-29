import React,{useEffect,useRef,useState} from 'react';
import {Button,ArrowLink} from '../components/site/ui.jsx';
import {small} from '../components/site/responsive.js';
import {priceText} from './goods.js';
import {merchant,payment,providerLine,delivery} from './shopInfo.js';
import {useCart,setQty,removeLine,priced} from './cart.js';
import {label,useShopMeta,Crumbs,Qty} from './parts.jsx';
// The cart and checkout (/shop/cart/): 01 購物車, 02 訂購資料, 03 確認訂單. Step 03 lists everything ECPay asks to be
// shown before payment (goods, quantities, amount including tax, delivery, payment method, who processes the card)
// and requires agreeing to the terms. Card payment opens once ECPay approves the account (shopInfo.js payment.open);
// until then the order can be sent by e-mail. Nothing is stored or sent by the page itself.
const steps=['購物車','訂購資料','確認訂單'];
const empty={name:'',mobile:'',email:'',same:true,toName:'',toMobile:'',method:'home',address:'',store:'',note:'',agree:false};
const mobileOk=v=>/^09\d{8}$/.test(v.replace(/[\s-]/g,''));
const emailOk=v=>/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim());
function check(f){
 const e={};
 if(!f.name.trim())e.name='請填寫訂購人姓名';
 if(!mobileOk(f.mobile))e.mobile='請填寫 09 開頭的 10 碼手機號碼';
 if(!emailOk(f.email))e.email='請填寫正確的 Email';
 if(!f.same){if(!f.toName.trim())e.toName='請填寫收件人姓名';if(!mobileOk(f.toMobile))e.toMobile='請填寫 09 開頭的 10 碼手機號碼'}
 if(f.method==='home'&&!f.address.trim())e.address='請填寫收件地址';
 if(f.method!=='home'&&!f.store.trim())e.store='請填寫取貨門市名稱或店號';
 if(!f.agree)e.agree='請閱讀並勾選同意';
 return e;
}
const methodOf=id=>delivery.find(d=>d.id===id);
const orderNo=()=>{const d=new Date(),p=n=>String(n).padStart(2,'0');return `RO${String(d.getFullYear()).slice(2)}${p(d.getMonth()+1)}${p(d.getDate())}${p(d.getHours())}${p(d.getMinutes())}${Math.floor(Math.random()*90+10)}`};

function Field({id,label:name,error,children,hint}){
 return <div className={`es-field${error?' is-error':''}`}><label htmlFor={id}>{name}</label>{children}{hint&&<small id={`${id}-hint`}>{hint}</small>}{error&&<small className="es-error" id={`${id}-error`}>{error}</small>}</div>;
}

export default function Checkout(){
 useShopMeta('shop/cart/',[['購物車與結帳','#/read/shop/cart']]);
 const lines=useCart(),order=priced(lines);
 const [step,setStep]=useState(0),[form,setForm]=useState(empty),[errors,setErrors]=useState({}),[sent,setSent]=useState('');
 const top=useRef(null);
 useEffect(()=>{if(step>0)top.current?.scrollIntoView({block:'start'})},[step]);
 useEffect(()=>{if(!order.count&&step>0)setStep(0)},[order.count,step]);
 const set=(k,v)=>setForm(f=>({...f,[k]:v}));
 const input=(k,props={})=>({id:`es-${k}`,value:form[k],onChange:e=>set(k,e.target.value),'aria-invalid':errors[k]?true:undefined,'aria-describedby':errors[k]?`es-${k}-error`:undefined,...props});
 const next=e=>{e.preventDefault();const found=check(form);setErrors(found);const first=Object.keys(found)[0];if(first){document.getElementById(`es-${first}`)?.focus();return}setStep(2)};
 const to=form.same?{name:form.name,mobile:form.mobile}:{name:form.toName,mobile:form.toMobile};
 const place=form.method==='home'?form.address:form.store;
 const mail=()=>{
  const no=orderNo();
  const text=[`訂單編號：${no}`,'',...order.rows.map(r=>`${label(r.good)}${r.key?`・${r.key.replace('/','・')}`:''} × ${r.qty}　${priceText(r.total)}`),'',`應付總額：${priceText(order.total)}（含稅，免運費）`,'',`訂購人：${form.name}　${form.mobile}　${form.email}`,`收件人：${to.name}　${to.mobile}`,`配送：${methodOf(form.method).label}　${place}`,form.note?`備註：${form.note}`:''].filter(x=>x!==null).join('\n');
  setSent(no);
  window.location.href=`mailto:${merchant.email}?subject=${encodeURIComponent(`匠子生活選物訂單 ${no}`)}&body=${encodeURIComponent(text)}`;
 };
 return <main className="pg es-checkout">
  <Crumbs items={[['匠子生活選物','#/read/shop'],['購物車與結帳']]}/>
  <header className="es-checkout-head folio-gutter" ref={top}>
   <h1>購物車與結帳</h1>
   <ol className="es-steps">{steps.map((s,i)=><li key={s} aria-current={i===step?'step':undefined} className={i<step?'is-done':undefined}><span>{String(i+1).padStart(2,'0')}</span>{s}</li>)}</ol>
  </header>
  {!order.count?<div className="es-empty folio-gutter"><p>購物車還是空的。</p><ArrowLink href="#/read/shop">去看看匠子生活選物</ArrowLink></div>:
  <div className="es-checkout-body folio-gutter">
   <div className="es-checkout-main">
    {step===0&&<section aria-labelledby="es-cart-title"><h2 id="es-cart-title">購物車</h2>
     <ul className="es-lines">{order.rows.map(r=>{const photo=r.good.photos[r.key][0];return <li key={r.slug+r.key}>
      <a className="es-line-photo" href={`#/read/shop/${r.slug}`}><img src={photo.src} {...small(photo,'120px')} alt="" width={photo.width} height={photo.height} loading="lazy"/></a>
      <div className="es-line-text"><a href={`#/read/shop/${r.slug}`}><strong>{label(r.good)}</strong></a><span>{r.key?r.key.replace('/','・'):r.good.material}</span><span>單價 {priceText(r.good.price)}</span></div>
      <Qty value={r.qty} onChange={n=>setQty(r.slug,r.key,n)} label={`${label(r.good)} 的數量`}/>
      <strong className="es-line-total">{priceText(r.total)}</strong>
      <button type="button" className="es-line-remove" onClick={()=>removeLine(r.slug,r.key)}>移除<span className="sr-only">{label(r.good)}</span></button>
     </li>})}</ul>
     <div className="es-actions"><ArrowLink href="#/read/shop">繼續選購</ArrowLink><Button onClick={()=>setStep(1)}>填寫訂購資料</Button></div>
    </section>}
    {step===1&&<form className="es-form" onSubmit={next} noValidate aria-labelledby="es-form-title">
     <h2 id="es-form-title">訂購資料</h2>
     <fieldset><legend>訂購人</legend>
      <Field id="es-name" label="姓名" error={errors.name}><input {...input('name',{autoComplete:'name'})}/></Field>
      <Field id="es-mobile" label="手機" error={errors.mobile}><input {...input('mobile',{type:'tel',inputMode:'tel',autoComplete:'tel',placeholder:'0912345678'})}/></Field>
      <Field id="es-email" label="Email" error={errors.email}><input {...input('email',{type:'email',autoComplete:'email'})}/></Field>
     </fieldset>
     <fieldset><legend>收件人</legend>
      <label className="es-check"><input type="checkbox" checked={form.same} onChange={e=>set('same',e.target.checked)}/>與訂購人相同</label>
      {!form.same&&<><Field id="es-toName" label="姓名" error={errors.toName}><input {...input('toName',{autoComplete:'shipping name'})}/></Field>
       <Field id="es-toMobile" label="手機" error={errors.toMobile}><input {...input('toMobile',{type:'tel',inputMode:'tel',placeholder:'0912345678'})}/></Field></>}
     </fieldset>
     <fieldset><legend>配送方式</legend>
      <div className="es-radios">{delivery.map(d=><label key={d.id} className="es-radio"><input type="radio" name="es-method" value={d.id} checked={form.method===d.id} onChange={()=>set('method',d.id)}/><span><strong>{d.label}</strong><small>{d.note}</small></span></label>)}</div>
      {form.method==='home'
       ?<Field id="es-address" label="收件地址" error={errors.address}><input {...input('address',{autoComplete:'shipping street-address',placeholder:'縣市、區、路名與門牌'})}/></Field>
       :<Field id="es-store" label="取貨門市" error={errors.store} hint="請填寫門市名稱或店號"><input {...input('store')}/></Field>}
     </fieldset>
     <fieldset><legend>付款方式</legend>
      <label className="es-radio is-only"><input type="radio" checked readOnly name="es-pay"/><span><strong>{payment.method}</strong><small>{providerLine}</small></span></label>
     </fieldset>
     <Field id="es-note" label="備註（選填）" hint="開立電子發票。公司訂單需要統一編號，請在這裡填寫統一編號與抬頭。"><textarea {...input('note',{rows:3,maxLength:200})}/></Field>
     <div className={`es-agree${errors.agree?' is-error':''}`}>
      <label className="es-check"><input type="checkbox" id="es-agree" checked={form.agree} onChange={e=>set('agree',e.target.checked)} aria-invalid={errors.agree?true:undefined} aria-describedby={errors.agree?'es-agree-error':undefined}/>
       <span>我已閱讀並同意<a href="#/read/shop/terms" target="_blank" rel="noopener">服務條款</a>、<a href="#/read/shop/returns" target="_blank" rel="noopener">退換貨與退款政策</a>與<a href="#/read/shop/privacy" target="_blank" rel="noopener">隱私權政策</a>。</span></label>
      {errors.agree&&<small className="es-error" id="es-agree-error">{errors.agree}</small>}
     </div>
     <div className="es-actions"><button type="button" className="es-back" onClick={()=>setStep(0)}>回到購物車</button><Button type="submit">確認訂單</Button></div>
    </form>}
    {step===2&&<section aria-labelledby="es-confirm-title" className="es-confirm"><h2 id="es-confirm-title">確認訂單</h2>
     <table className="es-table"><caption className="sr-only">訂購商品</caption><thead><tr><th scope="col">商品</th><th scope="col">數量</th><th scope="col">小計</th></tr></thead>
      <tbody>{order.rows.map(r=><tr key={r.slug+r.key}><th scope="row">{label(r.good)}{r.key&&<span>{r.key.replace('/','・')}</span>}</th><td>{r.qty}</td><td>{priceText(r.total)}</td></tr>)}</tbody></table>
     <dl className="es-confirm-info">
      <div><dt>訂購人</dt><dd>{form.name}・{form.mobile}・{form.email}</dd></div>
      <div><dt>收件人</dt><dd>{to.name}・{to.mobile}</dd></div>
      <div><dt>配送</dt><dd>{methodOf(form.method).label}・{place}<small>{methodOf(form.method).note}；現貨付款後約 2～3 個工作天寄出</small></dd></div>
      <div><dt>付款</dt><dd>{payment.method}<small>{providerLine}卡號在綠界科技的付款頁面輸入，re.O 不經手、也不保存。</small></dd></div>
      {form.note&&<div><dt>備註</dt><dd>{form.note}</dd></div>}
     </dl>
     <div className="es-pay">
      <Button disabled={!payment.open} aria-describedby={payment.open?undefined:'es-pay-wait'}>前往綠界付款　{priceText(order.total)}</Button>
      {!payment.open&&<p id="es-pay-wait" className="es-pay-wait">信用卡付款服務開通中，開通後即可在這裡付款。現在訂購，請按「以 Email 送出訂單」，我們會回信與您確認訂單與付款。</p>}
      {!payment.open&&<button type="button" className="es-mail" onClick={mail}>以 Email 送出訂單</button>}
      {sent&&<p className="es-sent" role="status">已開啟您的郵件程式（訂單編號 {sent}）。寄出後，我們會回信確認；若郵件程式沒有開啟，請直接寫信到 <a href={`mailto:${merchant.email}`}>{merchant.email}</a>。</p>}
     </div>
     <div className="es-actions"><button type="button" className="es-back" onClick={()=>setStep(1)}>修改訂購資料</button></div>
    </section>}
   </div>
   <aside className="es-summary" aria-label="訂單金額">
    <h2>訂單金額</h2>
    <dl>
     <div><dt>商品小計（{order.count} 件）</dt><dd>{priceText(order.subtotal)}</dd></div>
     <div><dt>運費</dt><dd>免運費</dd></div>
     <div className="is-total"><dt>應付總額</dt><dd>{priceText(order.total)}</dd></div>
    </dl>
    <p>價格以新台幣標示，已含營業稅；信用卡付款不另收手續費。開立電子發票。</p>
    <p>現貨商品享有收到商品次日起七天猶豫期。<a href="#/read/shop/returns">退換貨與退款政策</a></p>
   </aside>
  </div>}
 </main>;
}
