import{v as P,s as _,e as D,c as E,a as F}from"./index-CR9PLzYs.js";const s={tableau:null,erreur:"",message:"",charge:!1,onglet:"tableau",comptes:null,recherche:"",signalements:null,filtre:"nouveau",usage:null,sante:null,journal:null,mfa:{etat:"inconnu",facteur:null,enCours:null}},R=[["tableau","Tableau"],["comptes","Comptes"],["signalements","Signalements"],["sante","Santé"],["journal","Journal"]],S=e=>/double authentification/i.test(e||"");let m=()=>{},C=!1;const i=e=>String(e??"").replace(/[&<>"']/g,t=>`&#${t.charCodeAt(0)};`),v=e=>{try{return new Date(e).toLocaleDateString("fr-FR",{day:"numeric",month:"short",hour:"2-digit",minute:"2-digit"})}catch{return""}};async function q(e){var n,r;const{data:t}=await e.auth.mfa.getAuthenticatorAssuranceLevel(),{data:a}=await e.auth.mfa.listFactors();s.mfa.facteur=((r=(n=a==null?void 0:a.totp)==null?void 0:n[0])==null?void 0:r.id)||null,s.mfa.etat=(t==null?void 0:t.currentLevel)==="aal2"?"ok":s.mfa.facteur?"a_verifier":"a_activer"}async function p(e,t,a,n){const{data:r,error:o}=await e.rpc(t,a);return o?S(o.message)?(s.mfa.etat=s.mfa.facteur?"a_verifier":"a_activer",s.erreur="",!1):(s.erreur=`${t} : ${o.message}`,!1):(n(r),s.erreur="",!0)}async function T(e){const t=s.onglet;t==="tableau"?(await p(e,"admin_tableau",void 0,a=>{s.tableau=a}),await p(e,"admin_usage",void 0,a=>{s.usage=a})):t==="comptes"?await p(e,"admin_comptes",{p_q:s.recherche||null,p_limite:50},a=>{s.comptes=a}):t==="signalements"?await p(e,"admin_signalements",{p_statut:s.filtre||null},a=>{s.signalements=a}):t==="sante"?await p(e,"admin_sante",void 0,a=>{s.sante=a}):t==="journal"&&await p(e,"admin_journal",{p_limite:60},a=>{s.journal=a})}const A=e=>T(e);async function b(e){m=e||m,s.charge=!0,m();try{const t=await _();t&&(await q(t),s.mfa.etat==="ok"?await A(t):s.tableau=null)}catch(t){s.erreur=`Erreur : ${String((t==null?void 0:t.message)||t).slice(0,120)}`}s.charge=!1,m()}async function L(){var r,o;const e=await _(),{data:t}=await e.auth.mfa.listFactors();for(const u of(t==null?void 0:t.all)||[])u.factor_type==="totp"&&u.status==="unverified"&&await e.auth.mfa.unenroll({factorId:u.id});const{data:a,error:n}=await e.auth.mfa.enroll({factorType:"totp",friendlyName:"Unydex administration"});if(n){s.message=`Activation impossible : ${n.message}`;return}s.mfa.enCours={id:a.id,qr:((r=a.totp)==null?void 0:r.qr_code)||"",secret:((o=a.totp)==null?void 0:o.secret)||""},s.message=""}async function N(e){var r;const t=((r=s.mfa.enCours)==null?void 0:r.id)||s.mfa.facteur,a=await _();if(!t||!a)return;const{error:n}=await a.auth.mfa.challengeAndVerify({factorId:t,code:String(e||"").replace(/\s+/g,"")});if(n){s.message="Code refusé. Réessaie avec le code affiché maintenant.";return}s.mfa.enCours=null,s.message="Double authentification validée.",await E(),await q(a),await A(a)}async function y(e,t,a){const n=await _(),{data:r,error:o}=await n.rpc(e,t);return o?(s.message=/double authentification/i.test(o.message)?"Double authentification requise.":o.message,null):(s.message=a(r),await A(n),r)}function X(e,t){m=t||m,!C&&(C=!0,e.addEventListener("click",async a=>{var o,u;const n=a.target.closest("[data-adm]");if(!n)return;const r=n.dataset.adm;if(r==="voir"){P(n.dataset.v||""),m();return}if(r==="actualiser"){await b();return}if(r==="onglet"){s.onglet=n.dataset.o,s.message="",await b();return}if(r==="ouvre"){s.ouvert=String(s.ouvert)===n.dataset.id?null:n.dataset.id,m();return}if(r==="filtre"){s.filtre=n.dataset.f,await b();return}if(r==="statut"){const l=await _(),x=(u=(o=a.target.closest(".adm-sig"))==null?void 0:o.querySelector('[name="note"]'))==null?void 0:u.value,{error:$}=await l.rpc("admin_signalement_maj",{p_id:Number(n.dataset.id),p_statut:n.dataset.s,p_note:x||null});s.message=$?S($.message)?"Double authentification requise.":$.message:"Signalement mis à jour.",$&&S($.message)&&(s.mfa.etat="a_verifier"),await b();return}s.occupe=!0;try{r==="mfa-activer"?await L():r==="assistant"&&await y("admin_assistant",{p_actif:n.dataset.val==="true"},()=>"Assistant mis à jour.")}catch(l){s.message=String((l==null?void 0:l.message)||l).slice(0,140)}s.occupe=!1,m()}),e.addEventListener("submit",async a=>{const n=a.target.closest("[data-adm-form]");if(!n)return;a.preventDefault();const r=new FormData(n);try{if(n.dataset.admForm==="code")await N(r.get("code"));else if(n.dataset.admForm==="recherche"){s.recherche=String(r.get("q")||"").slice(0,80),await b();return}else if(n.dataset.admForm==="offre"){const o=r.get("jours")==="fin"?null:Number(r.get("jours"));await y("admin_offre_pro",{p_email:String(r.get("email")||""),p_jours:o},()=>`Pro offert (${o==null?"sans échéance":`${o} jours`}).`)}else n.dataset.admForm==="retire"&&await y("admin_retire_pro",{p_email:String(r.get("email")||"")},o=>`${o} abonnement(s) offert(s) retiré(s).`)}catch(o){s.message=String((o==null?void 0:o.message)||o).slice(0,140)}m()}))}const w=(e,t)=>`
  <div class="reg-entree info"><span class="reg-entree-txt"><b>${i(e)}</b></span><span class="reg-valeur">${i(t)}</span></div>`,O=(e,t,a="")=>`
  ${`<h2 class="reg-titre">${i(e)}</h2>`}<div class="reg-groupe">${t}</div>${a?`<p class="reg-note">${a}</p>`:""}`;function M(){const e=s.mfa;let t=w("Rôle","Administrateur");return e.etat==="ok"?t+=w("Double authentification","Vérifiée dans cette session"):e.enCours?t+=`
      <div class="adm-bloc">
        <p class="reg-note">Scanne ce code avec ton application d'authentification (Google Authenticator, 1Password, Authy…), puis entre le code à six chiffres qu'elle affiche.</p>
        ${e.enCours.qr?`<img class="adm-qr" src="${i(e.enCours.qr)}" alt="Code QR de la double authentification" />`:""}
        <p class="reg-note">Pas de caméra ? Clé à saisir : <b class="adm-cle">${i(e.enCours.secret)}</b></p>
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
      </div>`:t+=w("Double authentification","Lecture…"),O("Sécurité",t)}const c=e=>String(e??0),V=e=>i(String(e||"?").trim().charAt(0).toUpperCase()||"?"),d=(e,t="")=>`<span class="adm-chip ${t}">${i(e)}</span>`,g=e=>`<p class="adm-vide">${i(e)}</p>`,h=(e,t,a="")=>`
  <section class="adm-carte">${e?`<h2>${i(e)}</h2>`:""}${t}${a?`<p class="adm-note">${a}</p>`:""}</section>`,f=(e,t,a="",n="")=>`
  <${n?'button type="button" data-adm="onglet" data-o="'+n+'"':"div"} class="adm-tuile ${a}">
    <b>${i(e)}</b><span>${i(t)}</span>
  </${n?"button":"div"}>`;function I(){const e=s.usage,t=s.tableau||{},a=t.signalements||{},n=t.prix_dernier_jour?Math.floor((Date.now()-Date.parse(t.prix_dernier_jour))/864e5):null;if(!e&&!s.tableau)return"";const r=`<div class="adm-tuiles">
      ${f(c(a.nouveaux),"à traiter",a.nouveaux?"alerte":"","signalements")}
      ${f(c(e==null?void 0:e.connectes_maintenant),"en ligne")}
      ${f(c(e==null?void 0:e.actifs_7j),"actifs (7 j)")}
      ${f(c((e==null?void 0:e.comptes)??t.comptes),"comptes","","comptes")}
      ${f(c(t.abonnes_pro),"Pro")}
      ${f(n==null?"–":n<=1?"à jour":`${n} j`,"prix",n>1?"alerte":"")}
    </div>`,o=Math.max(1,...((e==null?void 0:e.inscriptions)||[]).map(l=>l.n)),u=e?h("Inscriptions, 30 jours",`
      <div class="adm-barres" role="img" aria-label="Inscriptions par jour">${(e.inscriptions||[]).map(l=>`<i style="height:${Math.max(4,Math.round(100*l.n/o))}%" title="${i(l.jour)} : ${l.n}"></i>`).join("")||g("Aucune inscription.")}</div>
      <p class="adm-note">Actifs : ${c(e.actifs_1j)} aujourd'hui · ${c(e.actifs_7j)} sur 7 j · ${c(e.actifs_30j)} sur 30 j</p>
      <p class="adm-note">${i((e.plateformes||[]).map(l=>`${l.plateforme||"?"} ${l.installations}`).join(" · "))}</p>
      <p class="adm-note">${i((e.versions||[]).map(l=>`${l.version||"?"} ${l.installations}`).join(" · "))}</p>`):"";return r+u}function k(){const e=s.tableau;if(!e)return"";const t=e.assistant||{},a=e.assistant_jour||{},n=t.actif!==!1;return h("Assistant",`
    <button class="adm-bascule" type="button" role="switch" aria-checked="${n}" data-adm="assistant" data-val="${!n}">
      <span><b>${n?"Actif":"Coupé"}</b><small>Coupe tout de suite, sans nouvelle version</small></span>
      <i aria-hidden="true"></i>
    </button>
    <p class="adm-note">${i(String(t.modele||"").replace("@cf/",""))} · ${c(a.questions)} question(s) aujourd'hui · ${c(a.neurons)} / ${i(t.plafond_global??"?")} neurons</p>`)}function J(){return s.tableau?`<details class="adm-carte adm-plie">
    <summary><h2>Offrir ou retirer le Pro</h2></summary>
    <form class="adm-form adm-colonne" data-adm-form="offre">
      <input class="bs-name" type="email" name="email" placeholder="adresse du compte" required autocomplete="off" />
      <select class="bs-name sig-select" name="jours">
        <option value="7">7 jours</option><option value="30" selected>30 jours</option><option value="90">90 jours</option>
        <option value="365">1 an</option><option value="fin">Sans échéance</option>
      </select>
      <button class="btn primaire" type="submit">Offrir le Pro</button>
    </form>
    <form class="adm-form" data-adm-form="retire">
      <input class="bs-name" type="email" name="email" placeholder="adresse du compte" required autocomplete="off" />
      <button class="btn" type="submit">Retirer</button>
    </form>
    <p class="adm-note">Chaque action est inscrite au journal d'audit.</p>
  </details>`:""}function U(){const e=F(),t=(a,n)=>`<button class="adm-seg-btn ${e===a?"on":""}" type="button" data-adm="voir" data-v="${a}" aria-pressed="${e===a}">${i(n)}</button>`;return h("Voir l'appli comme…",`<div class="adm-seg">${t("","Admin")}${t("pro","Pro")}${t("public","Public")}</div>`,"Sans changer de compte. Se rétablit à la fermeture de l'appli.")}function G(){const e=s.comptes,t=((e==null?void 0:e.comptes)||[]).map(a=>`
    <article class="adm-ligne">
      <span class="adm-avatar" aria-hidden="true">${V(a.pseudo||a.email)}</span>
      <div class="adm-ligne-corps">
        <b>${i(a.pseudo||a.email||"(sans nom)")}</b>
        <small>${i(a.email||"")}</small>
        <div class="adm-chips">${a.admin?d("Admin","ball"):""}${a.pro?d("Pro","or"):""}${d(`${c(a.cartes)} cartes`)}${a.fournisseurs?d(a.fournisseurs):""}</div>
        <small>Inscrit ${i(v(a.cree))} · vu ${i(v(a.derniere_connexion))}</small>
      </div>
    </article>`).join("");return`
    <form class="adm-recherche" data-adm-form="recherche" role="search">
      <input class="bs-name" type="search" name="q" value="${i(s.recherche)}" placeholder="Chercher un e-mail ou un pseudo" maxlength="80" autocomplete="off" />
      <button class="btn primaire" type="submit">Chercher</button>
    </form>
    <p class="adm-note adm-total">${c(e==null?void 0:e.total)} compte(s) au total${s.recherche?` · filtre « ${i(s.recherche)} »`:""}</p>
    ${t?`<div class="adm-liste">${t}</div>`:g("Aucun compte.")}
    <p class="adm-note">Chaque consultation est inscrite au journal d'audit.</p>`}const j=[["nouveau","Nouveau","ball"],["en_cours","En cours","or"],["regle","Réglé",""],["ecarte","Écarté",""]];function B(){const e=`<div class="adm-filtres">${[["","Tous"],...j].map(([a,n])=>`<button class="adm-pilule ${s.filtre===a?"on":""}" type="button" data-adm="filtre" data-f="${a}" aria-pressed="${s.filtre===a}">${n}</button>`).join("")}</div>`,t=(s.signalements||[]).map(a=>{const n=j.find(o=>o[0]===a.statut)||j[0],r=String(s.ouvert)===String(a.id);return`
    <article class="adm-sig adm-ligne ${r?"ouvert":""}">
      <button class="adm-ligne-tete" type="button" data-adm="ouvre" data-id="${i(a.id)}" aria-expanded="${r}">
        <span class="adm-ligne-corps">
          <span class="adm-chips">${d(n[1],n[2])}${d(a.genre||"")}</span>
          <b class="adm-extrait">${i(a.texte)}</b>
          <small>${i(v(a.cree))} · ${i(a.plateforme||"")} ${i(a.version||"")}</small>
        </span>
      </button>
      ${r?`<div class="adm-detail">
        <p class="adm-texte">${i(a.texte)}</p>
        <small>${a.carte?`Carte : ${i(a.carte)}<br>`:""}${a.email?`Réponse à : ${i(a.email)}`:"Sans adresse de réponse"}</small>
        <input class="bs-name" name="note" value="${i(a.note||"")}" placeholder="Note interne" maxlength="300" />
        <div class="adm-actions">${j.map(([o,u])=>`<button class="btn ${a.statut===o?"primaire":""}" type="button" data-adm="statut" data-id="${i(a.id)}" data-s="${o}">${u}</button>`).join("")}</div>
      </div>`:""}
    </article>`}).join("");return e+(t?`<div class="adm-liste">${t}</div>`:g("Aucun signalement ici."))}function Q(){const e=s.sante;if(!e)return"";const t=(e.bugs||[]).map(n=>`
    <article class="adm-ligne"><div class="adm-ligne-corps">
      <b class="adm-extrait">${i(n.message)}</b>
      <div class="adm-chips">${d(`${c(n.occurrences)} fois`,"ball")}${d(`${c(n.installations)} appareil(s)`)}${n.vue?d(n.vue):""}</div>
      <small>${i(n.versions||"")} · ${i(n.plateformes||"")} · dernier ${i(v(n.derniere_fois))}</small>
    </div></article>`).join(""),a=(e.sorties||[]).map(n=>`
    <div class="adm-kv"><span>${i(n.derniere_vue||"?")}</span><b>${c(n.sorties)} <small>· ${i(n.pct_sessions_moins_30s??"?")} % &lt; 30 s</small></b></div>`).join("");return h("Bugs",t?`<div class="adm-liste">${t}</div>`:g("Aucun bug relevé."))+h("Pages de sortie",a||g("Aucune donnée."))}function z(){const e=(s.journal||[]).map(t=>`
    <article class="adm-ligne"><div class="adm-ligne-corps">
      <b>${i(t.action)}</b>
      <small>${i(v(t.cree_le))} · ${i(t.qui||"")}</small>
      ${Object.keys(t.detail||{}).length?`<small class="adm-json">${i(JSON.stringify(t.detail))}</small>`:""}
    </div></article>`).join("");return(e?`<div class="adm-liste">${e}</div>`:g("Journal vide."))+`<p class="adm-note">En ajout seul : il ne se modifie ni ne s'efface.</p>`}function H(){return`<nav class="adm-onglets" role="tablist" aria-label="Administration">${R.map(([e,t])=>`<button class="adm-onglet ${s.onglet===e?"on":""}" type="button" role="tab" data-adm="onglet" data-o="${e}" aria-selected="${s.onglet===e}">${t}</button>`).join("")}</nav>`}function K(){return s.charge&&!(s.tableau||s.comptes||s.signalements||s.sante||s.journal)?'<p class="adm-vide">Chargement…</p>':s.onglet==="comptes"?G():s.onglet==="signalements"?B():s.onglet==="sante"?Q():s.onglet==="journal"?z():I()+k()+J()+U()}function Y(){const e=s.mfa.etat==="ok";return`
    <div class="adm ${s.charge?"charge":""}">
      ${D()&&!e?M():""}
      ${e?H():""}
      ${s.message?`<p class="adm-message" role="status">${i(s.message)}</p>`:""}
      ${s.erreur?`<p class="adm-message erreur" role="alert">${i(s.erreur)}</p>`:""}
      ${e?`<div class="adm-corps">${K()}</div>`:""}
      ${e?'<button class="adm-actualiser" type="button" data-adm="actualiser">Actualiser</button>':""}
    </div>`}export{X as branchePage,Y as html,b as ouvre};
