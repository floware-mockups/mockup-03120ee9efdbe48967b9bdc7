// @ts-nocheck
import { customTicker, customTimers } from "../customGuard.ts";
const __mk = customTicker("ClassificazioneAccesso");
const { setTimeout, setInterval, clearTimeout, clearInterval } = customTimers("ClassificazioneAccesso");
import { useState } from "react";
import { Button, Card, Dialog, Select, TextArea, Badge, useTable, usePrototype } from "../floware";

function nonSpecificato(valore) {__mk();
  const testo = String(valore || "").trim().toLowerCase();
  return ["", "non specificato", "non specificata", "da definire", "da classificare", "non indicato", "non indicata", "n/d", "-"].includes(testo);
}

function proponi(testo) {__mk();
  const t = testo.toLowerCase();
  const civico = ["pubblicazione obbligatoria", "obbligo di pubblicazione", "omessa pubblicazione", "mancata pubblicazione", "accesso civico semplice"].some((parola) => (__mk(), t.includes(parola)));
  const documentale = ["interesse diretto", "interesse concreto", "interesse attuale", "difesa in giudizio", "tutelare un diritto", "legge 241", "l. 241", "accesso documentale"].some((parola) => (__mk(), t.includes(parola)));
  const generale = ["accesso generalizzato", "accesso civico generalizzato", "foia", "controllo diffuso"].some((parola) => (__mk(), t.includes(parola)));
  const n = Number(civico) + Number(documentale) + Number(generale);
  if (n > 1) return { tipo: "Generalizzato", motivo: "Sono presenti indizi di più tipologie. Generalizzato è solo una proposta provvisoria: verificare finalità e presupposti prima di confermare.", debole: true };
  if (civico) return { tipo: "Civico", motivo: "Il testo richiama un obbligo di pubblicazione o una pubblicazione omessa: possibile accesso civico semplice.", debole: false };
  if (documentale) return { tipo: "Documentale", motivo: "Il testo richiama un interesse qualificato, la tutela di un diritto o la disciplina dell’accesso documentale. Verificare il collegamento con i documenti richiesti.", debole: false };
  if (generale) return { tipo: "Generalizzato", motivo: "Il testo richiama espressamente l’accesso generalizzato o il controllo diffuso sull’attività amministrativa.", debole: false };
  return { tipo: "Generalizzato", motivo: "Non emergono elementi sufficienti per distinguere le tipologie. Generalizzato è una proposta a bassa affidabilità, non una conclusione: integrare il testo e verificare obblighi di pubblicazione ed eventuale interesse qualificato.", debole: true };
}

export default function ClassificazioneAccesso({ pageId }) {__mk();
  const table = useTable(pageId);
  const { notify } = usePrototype();
  const [selezione, setSelezione] = useState("");
  const [aperto, setAperto] = useState(false);
  const [indice, setIndice] = useState(-1);
  const [numero, setNumero] = useState("");
  const [oggetto, setOggetto] = useState("");
  const [testo, setTesto] = useState("");
  const [esito, setEsito] = useState(null);
  const [scelta, setScelta] = useState("Generalizzato");
  if (!table) return null;
  const iTipo = table.column("Tipo di accesso");
  const iOggetto = table.column("Oggetto");
  const iNumero = table.column("Numero pratica");
  if (iTipo < 0 || iOggetto < 0 || iNumero < 0) return <Card title="Classificazione delle richieste"><p>Mancano le colonne necessarie per proporre la tipologia.</p></Card>;
  const candidati = table.rows.map((r, i) => ((__mk(), { r, i }))).filter((elemento) => (__mk(), nonSpecificato(elemento.r[iTipo])));
  const opzioni = candidati.map((elemento) => (__mk(), String(elemento.i)));
  const attiva = opzioni.includes(selezione) ? selezione : (opzioni[0] || "");
  const apri = () => {__mk();
    const i = Number(attiva);
    const riga = table.rows[i];
    if (!riga || !nonSpecificato(riga[iTipo])) return;
    setIndice(i);
    setNumero(riga[iNumero]);
    setOggetto(riga[iOggetto]);
    setTesto(riga[iOggetto]);
    setEsito(null);
    setAperto(true);
  };
  const analizza = () => {__mk();
    const risultato = proponi(testo);
    setEsito(risultato);
    setScelta(risultato.tipo);
  };
  const salva = () => {__mk();
    const riga = table.rows[indice];
    if (!riga || riga[iNumero] !== numero || riga[iOggetto] !== oggetto || !nonSpecificato(riga[iTipo])) {
      notify("La pratica è cambiata o ha già una tipologia. Nessun dato modificato.");
      setAperto(false);
      return;
    }
    table.setCell(indice, iTipo, scelta);
    notify("Tipologia confermata: " + scelta + ".");
    setAperto(false);
  };
  return <Card title="Classificazione delle richieste">
    <div className="grid gap-3">
      <p className="text-sm text-(--mk-muted)">Proposte indicative basate su regole testuali, non su un esame giuridico automatico. Le tipologie già indicate restano invariate.</p>
      {candidati.length === 0 ? <p>Tutte le richieste hanno già una tipologia. Nessun dato da classificare.</p> : <>
        <p>Richieste da classificare: {candidati.length}</p>
        <Select label="Pratica da esaminare" value={attiva} options={opzioni} onChange={setSelezione} />
        <p className="text-sm">{candidati.filter((elemento) => (__mk(), String(elemento.i) === attiva)).map((elemento) => (__mk(), <span key={elemento.i}>{elemento.r[iNumero]} — {elemento.r[iOggetto]}</span>))}</p>
        <Button onClick={apri}>Esamina richiesta</Button>
      </>}
    </div>
    {aperto && <Dialog title={"Classifica richiesta " + numero} onClose={() => (__mk(), setAperto(false))} footer={<><Button variant="secondary" onClick={() => (__mk(), setAperto(false))}>Annulla</Button>{esito && <Button onClick={salva}>Conferma tipologia</Button>}</>}>
      <div className="grid gap-3">
        <p>Il testo iniziale proviene dall’oggetto. Puoi completarlo con il contenuto della richiesta, senza dati personali. Il testo integrativo resta solo in questo pannello e non viene salvato nella pratica.</p>
        <TextArea label="Testo da esaminare" value={testo} rows={5} onChange={(valore) => {__mk(); setTesto(valore); setEsito(null); }} />
        <Button onClick={analizza} disabled={!testo.trim()}>Proponi classificazione</Button>
        {esito && <>
          <Badge tone={esito.debole ? "neutral" : "primary"}>{esito.debole ? "Da approfondire" : "Proposta da verificare"}</Badge>
          <p><strong>Proposta: {esito.tipo}</strong></p>
          <p>{esito.motivo}</p>
          <Select label="Tipologia da confermare o correggere" value={scelta} options={["Civico", "Generalizzato", "Documentale"]} onChange={setScelta} />
          <p className="text-sm text-(--mk-muted)">Solo la conferma aggiorna il campo Tipo di accesso. Le modifiche restano in memoria.</p>
        </>}
      </div>
    </Dialog>}
  </Card>;
}
