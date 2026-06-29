import * as anchor from "@coral-xyz/anchor";
import { PublicKey } from "@solana/web3.js";

async function main() {
  // usa provider do Anchor CLI (CORRETO)
  const provider = anchor.AnchorProvider.env();
  anchor.setProvider(provider);

  const program = anchor.workspace.CounterProgram;

  const [counterPda] = PublicKey.findProgramAddressSync(
    [Buffer.from("counter")],
    program.programId
  );

  console.log("Counter PDA:", counterPda.toBase58());

  // 🔥 CHECK SE EXISTE ANTES
  try {
    await program.account.counter.fetch(counterPda);
    console.log("Counter already initialized");
  } catch {
    console.log("Initializing counter...");

    const tx1 = await program.methods
      .initialize()
      .accounts({
        payer: provider.wallet.publicKey,
        counter: counterPda,
        systemProgram: anchor.web3.SystemProgram.programId,
      })
      .rpc();

    console.log("INIT TX:", tx1);
  }

  // 🔥 increment SEMPRE após fetch válido
  const tx2 = await program.methods
    .increment()
    .accounts({
      counter: counterPda,
      authority: provider.wallet.publicKey,
    })
    .rpc();

  console.log("INCREMENT TX:", tx2);

  console.log(
    "Explorer:",
    `https://explorer.solana.com/tx/${tx2}?cluster=devnet`
  );
}

main().catch(console.error);
