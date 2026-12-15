/* Swaapo waitlist: mobile number with any country's code.
   The phone library is only fetched when someone actually uses the field. */
(function(){
  var COUNTRIES="IN|India|91;AF|Afghanistan|93;AX|Åland Islands|358;AL|Albania|355;DZ|Algeria|213;AS|American Samoa|1;AD|Andorra|376;AO|Angola|244;AI|Anguilla|1;AG|Antigua & Barbuda|1;AR|Argentina|54;AM|Armenia|374;AW|Aruba|297;AC|Ascension Island|247;AU|Australia|61;AT|Austria|43;AZ|Azerbaijan|994;BS|Bahamas|1;BH|Bahrain|973;BD|Bangladesh|880;BB|Barbados|1;BY|Belarus|375;BE|Belgium|32;BZ|Belize|501;BJ|Benin|229;BM|Bermuda|1;BT|Bhutan|975;BO|Bolivia|591;BA|Bosnia & Herzegovina|387;BW|Botswana|267;BR|Brazil|55;IO|British Indian Ocean Territory|246;VG|British Virgin Islands|1;BN|Brunei|673;BG|Bulgaria|359;BF|Burkina Faso|226;BI|Burundi|257;KH|Cambodia|855;CM|Cameroon|237;CA|Canada|1;CV|Cape Verde|238;BQ|Caribbean Netherlands|599;KY|Cayman Islands|1;CF|Central African Republic|236;TD|Chad|235;CL|Chile|56;CN|China|86;CX|Christmas Island|61;CC|Cocos (Keeling) Islands|61;CO|Colombia|57;KM|Comoros|269;CG|Congo - Brazzaville|242;CD|Congo - Kinshasa|243;CK|Cook Islands|682;CR|Costa Rica|506;CI|Côte d’Ivoire|225;HR|Croatia|385;CU|Cuba|53;CW|Curaçao|599;CY|Cyprus|357;CZ|Czechia|420;DK|Denmark|45;DJ|Djibouti|253;DM|Dominica|1;DO|Dominican Republic|1;EC|Ecuador|593;EG|Egypt|20;SV|El Salvador|503;GQ|Equatorial Guinea|240;ER|Eritrea|291;EE|Estonia|372;SZ|Eswatini|268;ET|Ethiopia|251;FK|Falkland Islands|500;FO|Faroe Islands|298;FJ|Fiji|679;FI|Finland|358;FR|France|33;GF|French Guiana|594;PF|French Polynesia|689;GA|Gabon|241;GM|Gambia|220;GE|Georgia|995;DE|Germany|49;GH|Ghana|233;GI|Gibraltar|350;GR|Greece|30;GL|Greenland|299;GD|Grenada|1;GP|Guadeloupe|590;GU|Guam|1;GT|Guatemala|502;GG|Guernsey|44;GN|Guinea|224;GW|Guinea-Bissau|245;GY|Guyana|592;HT|Haiti|509;HN|Honduras|504;HK|Hong Kong SAR China|852;HU|Hungary|36;IS|Iceland|354;ID|Indonesia|62;IR|Iran|98;IQ|Iraq|964;IE|Ireland|353;IM|Isle of Man|44;IL|Israel|972;IT|Italy|39;JM|Jamaica|1;JP|Japan|81;JE|Jersey|44;JO|Jordan|962;KZ|Kazakhstan|7;KE|Kenya|254;KI|Kiribati|686;XK|Kosovo|383;KW|Kuwait|965;KG|Kyrgyzstan|996;LA|Laos|856;LV|Latvia|371;LB|Lebanon|961;LS|Lesotho|266;LR|Liberia|231;LY|Libya|218;LI|Liechtenstein|423;LT|Lithuania|370;LU|Luxembourg|352;MO|Macao SAR China|853;MG|Madagascar|261;MW|Malawi|265;MY|Malaysia|60;MV|Maldives|960;ML|Mali|223;MT|Malta|356;MH|Marshall Islands|692;MQ|Martinique|596;MR|Mauritania|222;MU|Mauritius|230;YT|Mayotte|262;MX|Mexico|52;FM|Micronesia|691;MD|Moldova|373;MC|Monaco|377;MN|Mongolia|976;ME|Montenegro|382;MS|Montserrat|1;MA|Morocco|212;MZ|Mozambique|258;MM|Myanmar (Burma)|95;NA|Namibia|264;NR|Nauru|674;NP|Nepal|977;NL|Netherlands|31;NC|New Caledonia|687;NZ|New Zealand|64;NI|Nicaragua|505;NE|Niger|227;NG|Nigeria|234;NU|Niue|683;NF|Norfolk Island|672;KP|North Korea|850;MK|North Macedonia|389;MP|Northern Mariana Islands|1;NO|Norway|47;OM|Oman|968;PK|Pakistan|92;PW|Palau|680;PS|Palestinian Territories|970;PA|Panama|507;PG|Papua New Guinea|675;PY|Paraguay|595;PE|Peru|51;PH|Philippines|63;PL|Poland|48;PT|Portugal|351;PR|Puerto Rico|1;QA|Qatar|974;RE|Réunion|262;RO|Romania|40;RU|Russia|7;RW|Rwanda|250;WS|Samoa|685;SM|San Marino|378;ST|São Tomé & Príncipe|239;SA|Saudi Arabia|966;SN|Senegal|221;RS|Serbia|381;SC|Seychelles|248;SL|Sierra Leone|232;SG|Singapore|65;SX|Sint Maarten|1;SK|Slovakia|421;SI|Slovenia|386;SB|Solomon Islands|677;SO|Somalia|252;ZA|South Africa|27;KR|South Korea|82;SS|South Sudan|211;ES|Spain|34;LK|Sri Lanka|94;BL|St. Barthélemy|590;SH|St. Helena|290;KN|St. Kitts & Nevis|1;LC|St. Lucia|1;MF|St. Martin|590;PM|St. Pierre & Miquelon|508;VC|St. Vincent & Grenadines|1;SD|Sudan|249;SR|Suriname|597;SJ|Svalbard & Jan Mayen|47;SE|Sweden|46;CH|Switzerland|41;SY|Syria|963;TW|Taiwan|886;TJ|Tajikistan|992;TZ|Tanzania|255;TH|Thailand|66;TL|Timor-Leste|670;TG|Togo|228;TK|Tokelau|690;TO|Tonga|676;TT|Trinidad & Tobago|1;TA|Tristan da Cunha|290;TN|Tunisia|216;TR|Türkiye|90;TM|Turkmenistan|993;TC|Turks & Caicos Islands|1;TV|Tuvalu|688;VI|U.S. Virgin Islands|1;UG|Uganda|256;UA|Ukraine|380;AE|United Arab Emirates|971;GB|United Kingdom|44;US|United States|1;UY|Uruguay|598;UZ|Uzbekistan|998;VU|Vanuatu|678;VA|Vatican City|39;VE|Venezuela|58;VN|Vietnam|84;WF|Wallis & Futuna|681;EH|Western Sahara|212;YE|Yemen|967;ZM|Zambia|260;ZW|Zimbabwe|263";
  var WL_RPC="https://sojejhnbayfwvuxxhdwt.supabase.co/rest/v1/rpc/wl_join";
  var WL_KEY="sb_publishable_306uxHCDJXmxIT4_XeF9Ew_USCg9ONX";
  var LIB="/wl-phone.js?v=1";
  var CSS=".phonerow{display:flex;flex-wrap:wrap;gap:8px}"+
    ".phonerow select{flex:1 1 100%;min-width:0;background:rgba(110,170,255,.06);border:1px solid var(--line);border-radius:12px;color:var(--ink);font-family:inherit;font-size:16px;padding:15px 38px 15px 16px;-webkit-appearance:none;appearance:none;background-image:linear-gradient(45deg,transparent 50%,#8A94AE 50%),linear-gradient(135deg,#8A94AE 50%,transparent 50%);background-position:calc(100% - 20px) 23px,calc(100% - 14px) 23px;background-size:6px 6px,6px 6px;background-repeat:no-repeat}"+
    ".phonerow select:focus{outline:0;border-color:rgba(255,200,87,.6);background-color:rgba(110,170,255,.09);box-shadow:0 0 0 4px rgba(255,200,87,.09)}"+
    ".phonerow input{flex:1 1 100%;min-width:0}"+
    ".phhint{margin-top:8px;font-size:12.5px;line-height:1.5;color:var(--faint)}"+
    ".phhint.bad{color:#FFB4C2}"+
    ".phhint.good{color:#8CF5D6}"+
    "@media (min-width:560px){.phonerow{flex-wrap:nowrap}.phonerow select{flex:0 0 44%}.phonerow input{flex:1 1 auto}}";

  function ready(fn){ if(document.readyState!=="loading"){ fn(); } else { document.addEventListener("DOMContentLoaded",fn); } }

  ready(function(){
    var oldForm=document.getElementById("wl");
    var oldNum=document.getElementById("wl-m");
    if(!oldForm||!oldNum){ return; }

    var st=document.createElement("style");
    st.appendChild(document.createTextNode(CSS));
    document.head.appendChild(st);

    var wrap=document.createElement("div");
    wrap.className="phonerow";
    oldNum.parentNode.insertBefore(wrap,oldNum);
    var sel=document.createElement("select");
    sel.id="wl-c";
    sel.setAttribute("aria-label","Country and country code");
    var parts=COUNTRIES.split(";"), html="";
    for(var i=0;i<parts.length;i++){
      var p=parts[i].split("|");
      if(p.length===3){ html+='<option value="'+p[0]+'">'+p[1]+" +"+p[2]+"</option>"; }
    }
    sel.innerHTML=html;
    sel.value="IN";
    wrap.appendChild(sel);
    wrap.appendChild(oldNum);
    var hint=document.createElement("p");
    hint.className="phhint";
    hint.id="wl-mh";
    hint.textContent="We will message this number when Swaapo opens.";
    wrap.parentNode.insertBefore(hint,wrap.nextSibling);

    /* replace the form node so the page's old submit handler is gone */
    var form=oldForm.cloneNode(true);
    oldForm.parentNode.replaceChild(form,oldForm);

    var msg=form.querySelector("#wl-msg"), go=form.querySelector("#wl-go"),
        num=form.querySelector("#wl-m"), selc=form.querySelector("#wl-c"),
        nm=form.querySelector("#wl-n"), em=form.querySelector("#wl-e"),
        consent=form.querySelector("#wl-t"), trap=form.querySelector("#wl-x"),
        hintc=document.getElementById("wl-mh"),
        ok=document.getElementById("wl-ok");
    if(!msg||!go||!num||!selc||!hintc){ return; }
     trap.setAttribute("name","wl_q9"); trap.setAttribute("autocomplete","off"); trap.value="";

    var P=null, loading=null;
    function loadLib(){
      if(P){ return Promise.resolve(P); }
      if(loading){ return loading; }
      loading=new Promise(function(res,rej){
        var s=document.createElement("script");
        s.src=LIB;
        s.async=true;
        s.onload=function(){
          P=window.SwaapoPhone||null;
          if(P){ res(P); } else { rej(new Error("no bundle")); }
        };
        s.onerror=function(){ rej(new Error("load failed")); };
        document.head.appendChild(s);
      });
      return loading;
    }
    function preload(){ loadLib().then(function(){ refresh(); },function(){}); }

    var dn=null;
    try{ dn=new Intl.DisplayNames(["en"],{type:"region"}); }catch(e){}
    function cname(c){ try{ return (dn&&dn.of(c))||c; }catch(e){ return c; } }
    function say(text,isErr){ msg.textContent=text; msg.className="msg show"+(isErr?" err":""); }
    function setHint(text,state){ hintc.textContent=text; hintc.className="phhint"+(state?" "+state:""); }
    function looksLikeEmail(v){ return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()); }
    function looksLikeMobile(v){
      v=v.trim();
      var digits=v.replace(/[^0-9]/g,"");
      return digits.length>=10 && digits.length<=13 && /^[0-9+()\s-]+$/.test(v);
    }

    function current(){
      if(!P){ return null; }
      var raw=num.value.trim();
      if(!raw){ return null; }
      if(raw.charAt(0)==="+"){
        var p0=P.parsePhoneNumberFromString(raw);
        if(p0&&p0.country){ selc.value=p0.country; }
      }
      return P.parsePhoneNumberFromString(raw,selc.value);
    }

    function refresh(){
      if(msg.className.indexOf("err")>-1){ msg.className="msg"; msg.textContent=""; }
      var raw=num.value.trim();
      if(!raw){ setHint("We will message this number when Swaapo opens.",""); return; }
      if(!P){ return; }
      var p=current();
      if(p&&p.isValid()){ setHint("Saves as "+p.formatInternational()+" ("+cname(p.country||selc.value)+")","good"); }
      else { setHint("Not a valid "+cname(selc.value)+" mobile number yet.","bad"); }
    }

    num.addEventListener("focus",preload);
    selc.addEventListener("focus",preload);
    num.addEventListener("pointerdown",preload);
    selc.addEventListener("pointerdown",preload);
    num.addEventListener("input",function(){ if(!P){ preload(); } else { refresh(); } });
    num.addEventListener("blur",refresh);
    selc.addEventListener("change",function(){
      num.placeholder = selc.value==="IN" ? "98765 43210" : "Mobile number";
      refresh();
    });

    function send(mobileValue){
      go.disabled=true; go.textContent="Sending...";
      fetch(WL_RPC,{
        method:"POST",
        headers:{"apikey":WL_KEY,"Authorization":"Bearer "+WL_KEY,"Content-Type":"application/json"},
        body:JSON.stringify({p_name:nm.value.trim(),p_mobile:mobileValue,p_email:em.value.trim()})
      }).then(function(res){
        if(!res.ok){ throw new Error("HTTP "+res.status); }
        return res.json();
      }).then(function(r){
        if(r==="invalid"){ throw new Error("invalid"); }
        ok.querySelector("h3").textContent = r==="created" ? "You are on the list." : "You are already on the list.";
        form.style.display="none"; ok.style.display="block";
        ok.scrollIntoView({block:"center",behavior:"smooth"});
      }).catch(function(){
        go.disabled=false; go.textContent="Join the waitlist";
        say("That did not go through. Please try again.",true);
      });
    }

    function checkAndSend(){
      var name=nm.value.trim(), email=em.value.trim();
       if(trap.value){ say("That did not go through. Please try again.",true); return; }
      if(trap.value){ return; }
      if(!name){ say("Please put your name.",true); nm.focus(); return; }
       if(name.length<2){ say("Please put your full name.",true); nm.focus(); return; }
      if(!num.value.trim()){ say("Add your mobile number.",true); num.focus(); return; }
      if(!email){ say("We need your email address to send you the welcome mail.",true); em.focus(); return; }
      if(!looksLikeEmail(email)){ say("Please check the email address.",true); em.focus(); return; }
      if(!consent.checked){ say("Please tick the box so we can message you.",true); return; }
      if(!P){
        if(!looksLikeMobile(num.value)){ say("Please check the mobile number.",true); num.focus(); return; }
        send(num.value.trim());
        return;
      }
      var p=current(), country=cname(selc.value);
      if(!p||!p.isValid()){
        say("That does not look like a valid "+country+" mobile number. Check the digits, or type the whole number with its country code.",true);
        num.focus(); return;
      }
      var type=p.getType();
      if(type&&type!=="MOBILE"&&type!=="FIXED_LINE_OR_MOBILE"){
        say("That looks like a landline number. We need a mobile number so we can message you.",true);
        num.focus(); return;
      }
      send(p.number);
    }

    form.addEventListener("submit",function(e){
      e.preventDefault();
      msg.className="msg";
      if(P){ checkAndSend(); return; }
      go.disabled=true; go.textContent="Checking...";
      loadLib().then(function(){ go.disabled=false; go.textContent="Join the waitlist"; checkAndSend(); },
                     function(){ go.disabled=false; go.textContent="Join the waitlist"; checkAndSend(); });
    });
  });
})();
