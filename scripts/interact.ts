import * as anchor from "@coral-xyz/anchor";
import { PublicKey } from "@solana/web3.js";

async function main() {
  const provider = anchor.AnchorProvider.env();
  anchor.setProvider(provider);

  const program = anchor.workspace.CounterProgram;

  // MESMO SEED DO SEU PROGRAMA
  const [counterPda] = PublicKey.findProgramAddressSync(
    [Buffer.from("counter")],
    program.programId
  );

  console.log("Counter PDA:", counterPda.toBase58());

  // -------------------------
  // INITIALIZE
  // -------------------------
  const tx1 = await program.methods
    .initialize()
    .accounts({
      payer: provider.wallet.publicKey,
      counter: counterPda,
      systemProgram: anchor.web3.SystemProgram.programId,
    })
    .rpc();

  console.log("Initialize TX:", tx1);

  // -------------------------
  // INCREMENT
  // -------------------------
  const tx2 = await program.methods
    .increment()
    .accounts({
      counter: counterPda,
      authority: provider.wallet.publicKey,
    })
    .rpc();

  console.log("Increment TX:", tx2);
}

main().catch((err) => {
  console.error(err);
});
