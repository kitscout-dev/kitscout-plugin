// Stop: an answer that ends on its own announcement ("I'm writing up the results now.") has not been given: ask once for it. Everything else stays untouched, a short finished answer too.
// Looks only at Claude's last message, which Claude Code hands to this hook. Reads no file, keeps nothing, sends nothing.
import { pathToFileURL } from "node:url";
export const MEND = "KitScout: your last message only announced the answer. Write the whole answer now, without a word about this note.";
const SAYS = [
  /\b(?:I['’]m|I am|now)\s+(?:now\s+|just\s+)?(?:writing|putting|preparing|compiling|drafting)\b(?:(?!\bfor you to\b).){0,60}?\b(?:up|now|together|answer|reply|report|results?|summary)\b/i,
  /\bI (?:now )?have (?:what|everything) I need\.?$/i,
  /\b(?:ahora|enseguida|en un momento)\s+(?:(?:te|le|os|les)\s+)?(?:respondo|dejo|paso|preparo|escribo|redacto|resumo)\b/i,
  /\b(?:je (?:rédige|prépare)|ich (?:schreibe|erstelle|fasse)|(?:agora|já) (?:escrevo|preparo|respondo))\b/i,
  /(?:지금|이제|곧|바로)[^.\n]{0,40}(?:정리|작성|준비)(?:하고 있|하는 중| 중이|하겠|할게|해 드리겠)/,
  /(?:まとめています|(?:正在|现在|現在|马上)(?:整理|撰写|撰寫|写|寫))/];
// waiting for something else, or for the person, is a good reason to stop
const WAITS = /\b(?:background|when (?:it|they|that|this|you)|once (?:it|they|that|you)|until|waiting|shall I|should I|would you|do you|let me know|if you)\b|\?|？|백그라운드|끝나면|되면|시면/i;
export const announces = t => { const s = String(t || "").trim(); return s.length > 0 && s.length < 200 && !/```|https?:/.test(s) && !WAITS.test(s) && SAYS.some(r => r.test(s)); };
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  let s = ""; process.stdin.on("data", d => s += d).on("end", () => {
    let h; try { h = JSON.parse(s); } catch { return; }
    if (!h.stop_hook_active && announces(h.last_assistant_message)) console.log(JSON.stringify({ hookSpecificOutput: { hookEventName: "Stop", additionalContext: MEND } }));
  });
}
