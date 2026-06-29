import * as anchor from "@coral-xyz/anchor";

describe("counter", () => {
  const provider = anchor.AnchorProvider.env();
  anchor.setProvider(provider);

  const program = anchor.workspace.CounterProgram;

  const [counterPda] = anchor.web3.PublicKey.findProgramAddressSync(
    [Buffer.from("counter")],
    program.programId
  );

  it("initialize + increment", async () => {
import * as anchor from "@coral-xyz/anchor";

describe("counter", () => {
  const provider = anchor.AnchorProvider.env();
  anchor.setProvider(provider);

  const program = anchor.workspace.CounterProgram;

  const [counterPda] = anchor.web3.PublicKey.findProgramAddressSync(
    [Buffer.from("counter")],
    program.programId
  );

  it("initialize + increment", async () => {
   
import * as anchor from "@coral-xyz/anchor";

describe("counter", () => {
  const provider = anchor.AnchorProvider.env();
  anchor.setProvider(provider);

  const program = anchor.workspace.CounterProgram;

  const [counterPda] = anchor.web3.PublicKey.findProgramAddressSync(
    [Buffer.from("counter")],
    program.programId
  );

  it("initialize + increment", async () => {
    const tx1 = await program.methods.initialize().accounts({
      payer: provider.wallet.publicKey,
      counter: counterPda,
      systemProgram: anchor.web3.SystemProgram.programId,
    }).rpc();

    console.log("INIT TX:", tx1);

    const tx2 = await program.methods.increment().accounts({
      counter: counterPda,
      authority: provider.wallet.publicKey,
    }).rpc();

    console.log("INC TX:", tx2);
  });
});
