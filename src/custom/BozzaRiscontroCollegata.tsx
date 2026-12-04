// @ts-nocheck
import { customTicker, customTimers } from "../customGuard.ts";
const __mk = customTicker("BozzaRiscontroCollegata");
const { setTimeout, setInterval, clearTimeout, clearInterval } = customTimers("BozzaRiscontroCollegata");
import { useState } from "react";
import { Button, Card, Select, TextArea, useTable, usePrototype } from "../floware";

export default function BozzaRiscontroCollegata(props) {__mk();
 const table = useTable("richieste");
 const { notify } = usePrototype();
 const [scelta, setScelta] = useState("");
 const [origine, setOrigine] = useState("");
 const [testo, setTesto] = useState("");
 const [archivio, setArchivio] = useState([]);
 const [voce, setVoce] = useState("");
 if (!table) return <p>La pagina Richieste di accesso non è disponibile.</p>;
 const iNumero = table.column("Numero pratica");
 if (iNumero < 0) return <p>Manca la colonna Numero pratica.</p>;
 const opzioni = table.rows.map(r => (__mk(), r[iNumero])).filter(Boolean);
 const attiva = opzioni.includes(scelta) ? scelta : (opzioni[0] || "");
 const riga = table.rows.find(r => (__mk(), r[iNumero] === attiva));
 const leggi = (nome) => {__mk();
  const indice = table.column(nome);
  return riga && indice >= 0 ? (riga[indice] || "Non indicato") : "Non disponibile";
 };
 const genera = () => {__mk();
  if (!riga) return;
  setOrigine(attiva);
  setTesto("BOZZA DI RISCONTRO — DA COMPLETARE E VERIFICARE\n\nOggetto: Riscontro alla richiesta " + attiva + " — " + leggi("Oggetto") + "\n\nCon riferimento alla richiesta in oggetto, pervenuta il " + leggi("Data di arrivo") + ", si riportano i dati disponibili per la predisposizione del riscontro.\n\nTipo di accesso registrato: " + leggi("Tipo di accesso") + "\nUfficio: " + leggi("Ufficio") + "\nResponsabile indicato: " + leggi("Responsabile") + "\nStato registrato: " + leggi("Stato") + "\nScadenza registrata: " + leggi("Scadenza") + "\n\nEsito e motivazione: [completare sulla base dell’istruttoria].\nDocumenti e parti interessate: [specificare quanto comunicabile ed eventuali oscuramenti motivati].\nModalità del riscontro: [completare modalità di consultazione o rilascio e gli eventuali costi consentiti].\nEventuali limiti, integrazioni o differimenti: [indicare presupposti, motivazione e termini pertinenti, se applicabili].\nRimedi: [completare autorità e termini pertinenti al regime e all’esito].\n\n[Data e sottoscrizione da completare]");
 };
 const archivia = () => {__mk();
  if (!testo.trim() || archivio.length >= 20) return;
  const id = String(archivio.length + 1);
  setArchivio(archivio.concat([{ id, pratica: origine, testo, etichetta: "Bozza " + id + " — " + origine }]));
  setVoce("Bozza " + id + " — " + origine);
  notify("Versione archiviata in memoria, senza modificare la pratica.");
 };
 const etichette = archivio.map(v => (__mk(), v.etichetta));
 const selezionata = etichette.includes(voce) ? voce : (etichette[0] || "");
 const carica = () => {__mk();
  const salvata = archivio.find(v => (__mk(), v.etichetta === selezionata));
  if (!salvata) return;
  setOrigine(salvata.pratica);
  setTesto(salvata.testo);
 };
 return <Card title="Prepara un riscontro dalla pratica"><div className="grid gap-3">
  <p>Solo dati inventati. La bozza utilizza i dati registrati, non determina l’esito e non modifica lo stato della richiesta.</p>
  <Select label="Pratica da Richieste di accesso" value={attiva} options={opzioni} onChange={setScelta} />
  {riga && <p>{leggi("Oggetto")}</p>}
  <p className="text-sm text-(--mk-muted)">Generare o riaprire una bozza sostituisce il testo nell’editor qui sotto. Archiviare prima le modifiche da conservare.</p>
  <Button disabled={!riga} onClick={genera}>Genera bozza dai dati disponibili</Button>
  {origine && <p>Pratica della bozza corrente: {origine}</p>}
  <TextArea label="Testo del riscontro modificabile" value={testo} onChange={setTesto} rows={18} />
  <p>Per copiare: selezionare il testo nel campo e usare il comando Copia del dispositivo. Verificare e completare tutti i segnaposto prima dell’uso.</p>
  <Button disabled={!testo.trim() || archivio.length >= 20} onClick={archivia}>Archivia una versione in memoria</Button>
  <p className="text-sm text-(--mk-muted)">Archivio temporaneo: {archivio.length}/20 versioni. Il ricaricamento della pagina cancella bozze e archivio.</p>
  {archivio.length > 0 && <><Select label="Versioni archiviate" value={selezionata} options={etichette} onChange={setVoce} /><Button variant="secondary" onClick={carica}>Riapri versione nel testo modificabile</Button></>}
 </div></Card>;
}
