import{v as w,e as b,s as f,c as _,a as j}from"./index-DPr8mHUM.js";const r={tableau:null,erreur:"",message:"",charge:!1,mfa:{etat:"inconnu",facteur:null,enCours:null}};let l=()=>{},h=!1;const o=e=>String(e??"").replace(/[&<>"']/g,t=>`&#${t.charCodeAt(0)};`),S=e=>{try{return new Date(e).toLocaleDateString("fr-FR",{day:"numeric",month:"short",hour:"2-digit",minute:"2-digit"})}catch{return""}},C=e=>{try{return new Date(e).toLocaleDateString("fr-FR",{day:"numeric",month:"long",year:"numeric"})}catch{return""}};async function v(e){var s,n;const{data:t}=await e.auth.mfa.getAuthenticatorAssuranceLevel(),{data:a}=await e.auth.mfa.listFactors();r.mfa.facteur=((n=(s=a==null?void 0:a.totp)==null?void 0:s[0])==null?void 0:n.id)||null,r.mfa.etat=(t==null?void 0:t.currentLevel)==="aal2"?"ok":r.mfa.facteur?"a_verifier":"a_activer"}async function g(e){const{data:t,error:a}=await e.rpc("admin_tableau");if(a){r.tableau=null,r.erreur=/double authentification/i.test(a.message)?"":`Tableau de bord : ${a.message}`;return}r.tableau=t,r.erreur=""}async function A(e){l=e||l,r.charge=!0,r.message="",l();try{const t=await f();t&&(await v(t),r.mfa.etat==="ok"?await g(t):r.tableau=null)}catch(t){r.erreur=`Erreur : ${String((t==null?void 0:t.message)||t).slice(0,120)}`}r.charge=!1,l()}async function x(){var n,i;const e=await f(),{data:t}=await e.auth.mfa.listFactors();for(const m of(t==null?void 0:t.all)||[])m.factor_type==="totp"&&m.status==="unverified"&&await e.auth.mfa.unenroll({factorId:m.id});const{data:a,error:s}=await e.auth.mfa.enroll({factorType:"totp",friendlyName:"Unydex administration"});if(s){r.message=`Activation impossible : ${s.message}`;return}r.mfa.enCours={id:a.id,qr:((n=a.totp)==null?void 0:n.qr_code)||"",secret:((i=a.totp)==null?void 0:i.secret)||""},r.message=""}async function q(e){var n;const t=((n=r.mfa.enCours)==null?void 0:n.id)||r.mfa.facteur,a=await f();if(!t||!a)return;const{error:s}=await a.auth.mfa.challengeAndVerify({factorId:t,code:String(e||"").replace(/\s+/g,"")});if(s){r.message="Code refusé. Réessaie avec le code affiché maintenant.";return}r.mfa.enCours=null,r.message="Double authentification validée.",await _(),await v(a),await g(a)}async function p(e,t,a){const s=await f(),{data:n,error:i}=await s.rpc(e,t);return i?(r.message=/double authentification/i.test(i.message)?"Double authentification requise.":i.message,null):(r.message=a(n),await g(s),n)}function k(e,t){l=t||l,!h&&(h=!0,e.addEventListener("click",async a=>{const s=a.target.closest("[data-adm]");if(!s)return;const n=s.dataset.adm;if(n==="voir"){w(s.dataset.v||""),l();return}if(n==="actualiser"){await A();return}r.occupe=!0;try{n==="mfa-activer"?await x():n==="assistant"&&await p("admin_assistant",{p_actif:s.dataset.val==="true"},()=>"Assistant mis à jour.")}catch(i){r.message=String((i==null?void 0:i.message)||i).slice(0,140)}r.occupe=!1,l()}),e.addEventListener("submit",async a=>{const s=a.target.closest("[data-adm-form]");if(!s)return;a.preventDefault();const n=new FormData(s);try{if(s.dataset.admForm==="code")await q(n.get("code"));else if(s.dataset.admForm==="offre"){const i=n.get("jours")==="fin"?null:Number(n.get("jours"));await p("admin_offre_pro",{p_email:String(n.get("email")||""),p_jours:i},()=>`Pro offert (${i==null?"sans échéance":`${i} jours`}).`)}else s.dataset.admForm==="retire"&&await p("admin_retire_pro",{p_email:String(n.get("email")||"")},i=>`${i} abonnement(s) offert(s) retiré(s).`)}catch(i){r.message=String((i==null?void 0:i.message)||i).slice(0,140)}l()}))}const c=(e,t)=>`
  <div class="reg-entree info"><span class="reg-entree-txt"><b>${o(e)}</b></span><span class="reg-valeur">${o(t)}</span></div>`,u=(e,t,a="")=>`
  ${e?`<h2 class="reg-titre">${o(e)}</h2>`:""}<div class="reg-groupe">${t}</div>${a?`<p class="reg-note">${a}</p>`:""}`,D=(e,t,a,s)=>`
  <button class="reg-entree reg-switch" role="switch" aria-checked="${s}" data-adm="${e}" data-val="${!s}">
    <span class="reg-entree-txt"><b>${o(t)}</b>${`<small>${o(a)}</small>`}</span>
    <span class="reg-bascule" aria-hidden="true"></span>
  </button>`;function P(){const e=r.mfa;let t=c("Rôle","Administrateur");return e.etat==="ok"?t+=c("Double authentification","Vérifiée dans cette session"):e.enCours?t+=`
      <div class="adm-bloc">
        <p class="reg-note">Scanne ce code avec ton application d'authentification (Google Authenticator, 1Password, Authy…), puis entre le code à six chiffres qu'elle affiche.</p>
        ${e.enCours.qr?`<img class="adm-qr" src="${o(e.enCours.qr)}" alt="Code QR de la double authentification" />`:""}
        <p class="reg-note">Pas de caméra ? Clé à saisir : <b class="adm-cle">${o(e.enCours.secret)}</b></p>
        <form class="adm-form" data-adm-form="code">
          <input class="bs-name" name="code" inputmode="numeric" autocomplete="one-time-code" maxlength="8" placeholder="123456" required />
          <button class="btn primaire" type="submit">Valider</button>
        </form>
      </div>`:e.etat==="a_verifier"?t+=`
      <div class="adm-bloc">
        <p class="reg-note">Entre le code à six chiffres de ton application d'authentification pour ouvrir l'administration.</p>
        <form class="adm-form" data-adm-form="code">
          <input class="bs-name" name="code" inputmode="numeric" autocomplete="one-time-code" maxlength="8" placeholder="123456" required />
          <button class="btn primaire" type="submit">Valider</button>
        </form>
      </div>`:e.etat==="a_activer"?t+=`
      <div class="adm-bloc">
        <p class="reg-note">Sans double authentification, l'administration reste fermée : le serveur refuse toute action.</p>
        <button class="btn primaire" type="button" data-adm="mfa-activer">Activer la double authentification</button>
      </div>`:t+=c("Double authentification","Lecture…"),u("Sécurité",t)}function L(){const e=j(),t=(a,s)=>`<button class="puce ${e===a?"on":""}" type="button" data-adm="voir" data-v="${a}" aria-pressed="${e===a}">${o(s)}</button>`;return u("Voir l'appli comme…",`<div class="puces adm-voir">${t("","Administrateur")}${t("pro","Pro")}${t("public","Grand public")}</div>`,"Pour tester ce que voient les autres, sans changer de compte. Se rétablit à la fermeture de l'appli.")}function F(){const e=r.tableau;if(!e)return"";const t=e.assistant||{},a=e.assistant_jour||{},s=e.signalements||{},n=e.prix_dernier_jour?Math.floor((Date.now()-Date.parse(e.prix_dernier_jour))/864e5):null,i=u("Assistant",`
      ${D("assistant","Assistant actif","Coupe tout de suite, sans nouvelle version de l'appli",t.actif!==!1)}
      ${c("Modèle",String(t.modele||"").replace("@cf/",""))}
      ${c("Aujourd'hui",`${a.questions??0} question(s), ${a.comptes??0} compte(s)`)}
      ${c("Consommation du jour",`${a.neurons??0} / ${t.plafond_global??"?"} neurons`)}`),m=u("Signalements",`
      ${c("Nouveaux",String(s.nouveaux??0))}
      ${c("Sept derniers jours",String(s.sept_jours??0))}
      ${(s.derniers||[]).map(d=>`
        <div class="reg-entree info adm-sig"><span class="reg-entree-txt"><b>${o(d.genre)}</b><small>${o(S(d.cree))} · ${o(d.plateforme||"")} ${o(d.version||"")}</small><small>${o(d.texte)}</small></span></div>`).join("")}`),$=u("Exploitation",`
      ${c("Dernier relevé des prix",e.prix_dernier_jour?`${C(e.prix_dernier_jour)}${n>1?` (il y a ${n} jours !)`:""}`:"aucun")}
      ${c("Comptes",String(e.comptes??0))}
      ${c("Abonnés Pro",String(e.abonnes_pro??0))}`),y=u("Offrir le Pro",`
      <div class="adm-bloc">
        <form class="adm-form adm-colonne" data-adm-form="offre">
          <input class="bs-name" type="email" name="email" placeholder="adresse du compte" required />
          <select class="bs-name sig-select" name="jours">
            <option value="7">7 jours</option><option value="30" selected>30 jours</option><option value="90">90 jours</option>
            <option value="365">1 an</option><option value="fin">Sans échéance</option>
          </select>
          <button class="btn primaire" type="submit">Offrir le Pro</button>
        </form>
        <form class="adm-form" data-adm-form="retire">
          <input class="bs-name" type="email" name="email" placeholder="adresse du compte" required />
          <button class="btn" type="submit">Retirer</button>
        </form>
      </div>`,"Un Pro offert est une ligne de la table abonnements (source « offert »). Les actions sont inscrites au journal d'audit.");return i+m+$+y}function E(){return`
    <p class="sig-intro">Réservé à l'administrateur. Le serveur revérifie le rôle et la double authentification à chaque action.</p>
    ${b()?P():""}
    ${b()?L():""}
    ${r.charge&&!r.tableau?'<p class="reg-note">Chargement…</p>':F()}
    ${r.erreur?`<p class="sig-erreur" role="alert">${o(r.erreur)}</p>`:""}
    ${r.message?`<p class="reg-note" role="status">${o(r.message)}</p>`:""}
    ${r.mfa.etat==="ok"?'<button class="btn" type="button" data-adm="actualiser">Actualiser</button>':""}`}export{k as branchePage,E as html,A as ouvre};
