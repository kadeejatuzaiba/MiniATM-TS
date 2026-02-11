import * as readline from "readline-sync";

class Account {
    private balance: number = 0;

    deposit(amount: number): void {
        this.balance += amount;
        console.log(`₹${amount} deposited successfully.`);
    }

    withdraw(amount: number): void {
        if (amount <= this.balance) {
            this.balance -= amount;
            console.log(`₹${amount} withdrawn successfully.`);
        } else {
            console.log("Withdrawal failed. Insufficient balance.");
        }
    }

    getBalance(): void {
        console.log(`Current Balance: ₹${this.balance}`);
    }
}

abstract class Transaction {
    constructor(
        protected account: Account,
        protected amount: number
    ) {}

    abstract process(): void;
}

class Deposit extends Transaction {
    process(): void {
        this.account.deposit(this.amount);
    }
}

class Withdrawal extends Transaction {
    process(): void {
        this.account.withdraw(this.amount);
    }
}

class CheckBalance extends Transaction {
    constructor(account: Account) {
        super(account, 0);
    }

    process(): void {
        this.account.getBalance();
    }
}

class TransactionManager {
    execute(transaction: Transaction): void {
        transaction.process();
    }
}

function mainMenu() {
    const account = new Account();
    const manager = new TransactionManager();
    let choice: number;

    do {
        console.log("\n--- Bank Transaction System ---");
        console.log("1. Deposit");
        console.log("2. Withdraw");
        console.log("3. Check Balance");
        console.log("4. Exit");

        choice = Number(readline.question("Enter your choice: "));

        let transaction: Transaction;

        switch (choice) {
            case 1: {
                const amount = Number(readline.question("Enter deposit amount: "));
                transaction = new Deposit(account, amount);
                break;
            }
            case 2: {
                const amount = Number(readline.question("Enter withdrawal amount: "));
                transaction = new Withdrawal(account, amount);
                break;
            }
            case 3:
                transaction = new CheckBalance(account);
                break;
            case 4:
                console.log("Thank you! Exiting...");
                continue;
            default:
                console.log("Invalid choice.");
                continue;
        }

        manager.execute(transaction!);

    } while (choice !== 4);
}

mainMenu();

