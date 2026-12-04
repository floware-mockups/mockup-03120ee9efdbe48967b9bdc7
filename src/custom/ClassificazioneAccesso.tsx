// @ts-nocheck
import { customTicker, customTimers } from "../customGuard.ts";
const __mk = customTicker("ClassificazioneAccesso");
const { setTimeout, setInterval, clearTimeout, clearInterval } = customTimers("ClassificazioneAccesso");
import { useState } from "react";
import { Button, Card, Dialog, Select, TextArea, useTable } from "../floware";

function criteri(tipo) {__mk();
 if(tipo === "Documentale") return "L. 241/1990, artt. 22–25: verificare interesse diretto, concreto e attuale, situazione giuridicamente tutelata e collegamento con documenti individuabili e detenuti. Verificare art. 24 ed esigenze difensive; non basta il controllo generico sull’amministrazione.";
 if(tipo === "Civico semplice") return "D.lgs. 33/2013, art. 5, c. 1: identificare norma, contenuto soggetto a pubblicazione ed effettiva omissione. Non servono interesse qualificato o motivazione. Se già pubblicato indicare il collegamento puntuale; se omesso e dovuto, pubblicare e comunicare senza diffondere dati ulteriori.";
 if(tipo === "Generalizzato") return "D.lgs. 33/2013, artt. 5, c. 2 e 5-bis: non servono interesse qualificato o motivazione. Verificare dati e documenti detenuti, esclusioni assolute e pregiudizio concreto agli interessi protetti per i limiti relativi; motivare proporzionalità e attualità. Non presumere obblighi di creare documenti.";
 return "Elementi insufficienti o misti: non scegliere automaticamente un regime. Chiarire oggetto e valutare separatamente eventuali regimi concorrenti, senza richiedere interesse qualificato per gli accessi civici.";
}
export default function ClassificazioneAccesso({ pageId }) {__mk();
 const table = useTable(pageId);
 const [pratica,S] = useState("");
 const [aperto,A] = useState(false);
 const [testo,T] = useState("");
 const [elementi,E] = useState("");
 const [tipo,K] = useState("Da determinare");
 const [analisi,M] = useState("");
 const [parti,P] = useState("");
 const [esito,V] = useState("Istruttoria da completare");
 const [conferma,C] = useState(false);
 const [bozza,B] = useState("");
 if(!table) return null;
 const n = table.column("Numero pratica");
 const o = table.column("Oggetto");
 if(n < 0 || o < 0) return <p>Mancano Numero pratica o Oggetto.</p>;
 const opzioni = table.rows.map(r => (__mk(), r[n]));
 const attiva = opzioni.includes(pratica) ? pratica : (opzioni[0] || "");
 const invalida = () => {__mk(); C(false); B(""); };
 const apri = () => {__mk(); S(attiva); T(""); E(""); K("Da determinare"); M(""); P(""); V("Istruttoria da completare"); invalida(); A(true); };
 const analizza = () => {__mk();
 const t = (testo + " " + elementi).toLowerCase();
 const c = ["civico semplice","obbligo di pubblicazione","omessa pubblicazione"].some(p => (__mk(), t.includes(p)));
 const d = ["accesso documentale","241/1990","interesse diretto"].some(p => (__mk(), t.includes(p)));
 const g = ["generalizzato","foia"].some(p => (__mk(), t.includes(p)));
 const proposta = Number(c)+Number(d)+Number(g) === 1 ? (c ? "Civico semplice" : d ? "Documentale" : "Generalizzato") : "Da determinare";
 K(proposta);
 M("1. Indizi testuali: " + proposta + ". La presenza di parole non prova i presupposti.\n2. " + criteri(proposta) + "\n3. Verificare documenti, limiti e controinteressati; nessun limite è accertato dal solo testo.\n4. Ostensibilità non accertata: completare i riscontri e motivare le parti sotto indicate.");
 P("OSTENSIBILE: da individuare, con ragioni e modalità.\nINTEGRAZIONE: identificabilità dei documenti e presupposti pertinenti da verificare.\nDIFFERIMENTO: non accertato; indicare ragione temporanea e termine o evento finale.\nESCLUSIONE: non accertata; indicare norma, parti e motivazione concreta.\nCONTROINTERESSATI: da verificare secondo il regime applicabile.");
 invalida();
 };
 const prepara = () => (__mk(), B("BOZZA DA VERIFICARE DALL’OPERATORE — NON INVIARE\nOggetto: Riscontro all’istanza " + pratica + "\nTipologia: " + tipo + "\nEsito proposto: " + esito + "\n\nMotivazione istruttoria:\n" + analisi + "\n\nParti, integrazioni e indicazioni sull’accesso:\n" + parti + "\n\nPrima dell’invio completare modalità di consultazione o copia, eventuali costi consentiti, termini applicabili e pertinenti rimedi con autorità e termini. Verificare contraddittorio e coerenza dell’esito. I punti non risolti non costituiscono decisione; questa bozza non dispone rilascio o sospensioni."));
 return <Card title="Classificazione delle richieste"><div className="grid gap-3">
 <p>Controlli testuali indicativi, non analisi giuridica automatica. Usare solo testi inventati senza dati personali. Dati in memoria; la tabella non viene modificata.</p>
 <Select label="Pratica" value={attiva} options={opzioni} onChange={S} />
 {table.rows.filter(r => (__mk(), r[n] === attiva)).map(r => (__mk(), <p key={r[n]}>{r[o]}</p>))}
 <Button disabled={!attiva} onClick={apri}>Esamina richiesta</Button>
 </div>{aperto && <Dialog title={"Analisi — " + pratica} onClose={() => (__mk(), A(false))}><div className="grid gap-3">
 <TextArea label="Testo dell’istanza simulata" value={testo} rows={5} onChange={v => {__mk(); T(v); M(""); invalida(); }} />
 <TextArea label="Elementi rilevanti e riscontri disponibili" value={elementi} onChange={v => {__mk(); E(v); M(""); invalida(); }} />
 <Button disabled={!testo.trim()} onClick={analizza}>Avvia analisi guidata</Button>
 {analisi && <>
 <Select label="Tipologia correggibile" value={tipo} options={["Da determinare","Documentale","Civico semplice","Generalizzato"]} onChange={v => {__mk(); K(v); M("Classificazione corretta: " + v + ".\n" + criteri(v) + "\nRiformulare i riscontri e verificare le parti già indicate."); invalida(); }} />
 <p>{criteri(tipo)}</p>
 <p>Individuare i controinteressati e verificare comunicazioni e contraddittorio: l’opposizione non è un veto. Valutare oscuramenti e accesso parziale prima dell’esclusione; non presumere sospensioni dei termini.</p>
 <TextArea label="Passaggi e motivazione: aggiungere riscontri concreti" value={analisi} rows={7} onChange={v => {__mk(); M(v); invalida(); }} />
 <TextArea label="Parti e lacune: correggere ogni voce, motivare integrazioni e limiti" value={parti} rows={9} onChange={v => {__mk(); P(v); invalida(); }} />
 <Select label="Esito dell’operatore" value={esito} options={["Istruttoria da completare","Integrazione proposta","Accoglimento proposto","Accoglimento parziale proposto","Differimento proposto","Esclusione proposta"]} onChange={v => {__mk(); V(v); invalida(); }} />
 <p>Confermare dopo la verifica dei campi pertinenti. Lacune e segnaposto restano punti aperti, non conclusioni.</p>
 <Button onClick={() => (__mk(), C(true))}>Conferma valutazione</Button>
 {conferma && <Button onClick={prepara}>Prepara bozza di riscontro</Button>}
 </>}
 {bozza && <TextArea label="Bozza da verificare dall’operatore" value={bozza} rows={14} onChange={B} />}
 <Button variant="secondary" onClick={() => (__mk(), A(false))}>Chiudi</Button>
 </div></Dialog>}</Card>;
}
