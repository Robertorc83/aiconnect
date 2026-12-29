// The line under the rows once the visitor followed one to AI Wallet: a browser on a computer starts a new extension on
// the pages opened after it, so the page offers its reload. Safari and the phones get the line of their own route
// (walletStep.ts), and a browser that blocks the site from the TensorPass app the way to allow it.

import { useEffect, useRef } from 'react';
import { useAiConnect } from '../AiConnectProvider.tsx';
import { walletStep } from '../walletStep.ts';
import type { WalletStep } from '../walletStep.ts';

export function AfterPick({ step }: { step: WalletStep }) {
  const { client, webMessages } = useAiConnect();
  const copy = webMessages.connect;
  const installs = client.walletRoute.kind === 'install';
  const blocked = step.links.length === 0 && !step.handOver;
  const lines = [...(installs ? [copy.afterInstall] : []), ...(blocked ? [step.title, step.text] : []),
    ...(step.aside ? [step.aside] : [])];
  if (!lines.length) {
    return null;
  }
  return (
    <div className="aic-choice-after" role="status">
      {lines.map((line) => <p key={line}>{line}</p>)}
      {installs ? (
        <button type="button" className="aic-text-button" onClick={() => client.reloadForWallet()}>
          {copy.reload}
        </button>
      ) : null}
    </div>
  );
}

// The free invitation can be taller than the chat. Reserve the translated instructions before Chrome asks,
// so that blocking access never puts another sign-in under the visitor's finger.
export function AndroidHelp({ step }: { step: WalletStep }) {
  const { client, messages } = useAiConnect();
  const box = useRef<HTMLDivElement>(null);
  useEffect(() => {
    // Let the chat finish following its last answer. Move only the log, once, never on a permission change.
    const frame = requestAnimationFrame(() => {
      const help = box.current;
      const log = help?.closest('.aic-log');
      if (help && log) {
        const top = help.getBoundingClientRect().top - log.getBoundingClientRect().top;
        if (top < 12) {
          log.scrollTop += top - 12;
        }
      }
    });
    return () => cancelAnimationFrame(frame);
  }, []);
  const blocked = walletStep(client.walletRoute, messages, 'denied');
  return (
    <div className="aic-android-help" ref={box}>
      {step.aside ? <div aria-hidden="true"><AfterPick step={blocked} /></div> : null}
      <AfterPick step={step} />
    </div>
  );
}
