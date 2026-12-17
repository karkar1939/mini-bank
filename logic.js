/* Mini Bank rules. This file contains the domain logic only; page rendering stays in app.js. */
(function (root) {
  "use strict";
  const TRANSFER_FEE_RATE = 0.02;
  const money = (value) => Math.round(Number(value) * 100) / 100;
  const cleanAmount = (value) => { const amount = money(value); if (!Number.isFinite(amount) || amount <= 0) throw new Error("Enter an amount greater than $0.00."); return amount; };

  class Account {
    constructor({ id, name, type = "checking", balance = 0, createdAt = new Date().toISOString() }) {
      if (!name || !["checking", "savings"].includes(type)) throw new Error("Account name and type are required.");
      const opening = money(balance); if (!Number.isFinite(opening) || opening < 0) throw new Error("Opening balance cannot be negative.");
      this.id = id || crypto.randomUUID(); this.name = name.trim(); this.type = type; this.balance = opening; this.createdAt = createdAt;
    }
    deposit(value) { const amount = cleanAmount(value); this.balance = money(this.balance + amount); return { amount, balance: this.balance }; }
    withdraw(value) { const amount = cleanAmount(value); if (amount > this.balance) throw new Error("This withdrawal is larger than the available balance."); this.balance = money(this.balance - amount); return { amount, balance: this.balance }; }
    toJSON() { return { id: this.id, name: this.name, type: this.type, balance: this.balance, createdAt: this.createdAt }; }
  }

  class SavingsAccount extends Account {
    constructor(data) { super({ ...data, type: "savings" }); }
    applyInterest(rate = 0.01) { if (rate < 0) throw new Error("Interest rate cannot be negative."); const amount = money(this.balance * rate); this.balance = money(this.balance + amount); return { amount, balance: this.balance }; }
  }

  function calculateTransferFee(amount) { return money(cleanAmount(amount) * TRANSFER_FEE_RATE); }
  function transfer(from, to, value) {
    if (from.id === to.id) throw new Error("Choose two different accounts.");
    const amount = cleanAmount(value); const fee = calculateTransferFee(amount); const total = money(amount + fee);
    if (total > from.balance) throw new Error("The sender needs enough money for the transfer and its 2% fee.");
    from.balance = money(from.balance - total); to.balance = money(to.balance + amount);
    return { amount, fee, total, fromBalance: from.balance, toBalance: to.balance };
  }

  function selfTests() {
    const checking = new Account({ name: "Test checking" }); checking.deposit(100); checking.withdraw(25);
    const savings = new SavingsAccount({ name: "Test savings", balance: 100 }); const interest = savings.applyInterest(0.01);
    const sender = new Account({ name: "Sender", balance: 100 }); const receiver = new Account({ name: "Receiver" }); const moved = transfer(sender, receiver, 50);
    return [
      { name: "Deposit increases balance", pass: checking.balance === 75 },
      { name: "Withdrawal cannot create a negative balance", pass: (() => { try { checking.withdraw(100); return false; } catch (error) { return error instanceof Error; } })() },
      { name: "Savings account applies interest", pass: interest.amount === 1 && savings.balance === 101 },
      { name: "Transfer charges exactly 2%", pass: moved.fee === 1 && moved.total === 51 },
      { name: "Transfer updates both balances", pass: sender.balance === 49 && receiver.balance === 50 }
    ];
  }
  root.MiniBank = { Account, SavingsAccount, transfer, calculateTransferFee, TRANSFER_FEE_RATE, money, selfTests };
})(window);
