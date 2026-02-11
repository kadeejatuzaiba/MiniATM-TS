"use strict";
// import * as readline from 'readline-sync';
var __extends = (this && this.__extends) || (function () {
    var extendStatics = function (d, b) {
        extendStatics = Object.setPrototypeOf ||
            ({ __proto__: [] } instanceof Array && function (d, b) { d.__proto__ = b; }) ||
            function (d, b) { for (var p in b) if (Object.prototype.hasOwnProperty.call(b, p)) d[p] = b[p]; };
        return extendStatics(d, b);
    };
    return function (d, b) {
        if (typeof b !== "function" && b !== null)
            throw new TypeError("Class extends value " + String(b) + " is not a constructor or null");
        extendStatics(d, b);
        function __() { this.constructor = d; }
        d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
// abstract class Transactions {
//     constructor(public amount:number) {}
//     abstract process():void;
// }
// class Deposit extends Transactions{
//     process(): void {
//         console.log(`${this.amount} is deposited to your account.`)
//     }
// }
// class Withdrawal extends Transactions{
//     process(): void {
//         if(this.amount<balance){
//             console.log(`${this.amount} is debited from your account`)
//         }else{
//             console.log('withdrawal failed.Insufficient balnce')
//         }
//     }
// }
// class CheckBalance{
// }
// class TransactionManager{
//     makeTransactions(transaction:Transactions):void{
//         transaction.process()
//     }
// }
// function mainMenu(){
//     const manager=new TransactionManager()
//     let choice:number;
//     do{
//         console.log('\n--- Bank Transaction System ---')
//         console.log("1. Deposit");
//         console.log("2. Withdrawal");
//         console.log("3. Check balance");
//         console.log("4. Exit");
//         choice=Number(readline.question('Enter your choice : '))
//         if(choice>=1 && choice<=3){
//             const amount = Number(readline.question("Enter amount (Rs): "));
//             let transaction:Transactions;
//             switch (choice) {
//                 case 1:
//                     transaction = new Deposit(amount);
//                     break;
//                 case 2:
//                     transaction = new Withdrawal(amount);
//                     break;
//                 case 3:
//                     transaction = new CheckBalance(amount);
//                     break;
//             }
//             manager.makeTransactions(transaction!)
//         }else if (choice !== 4) {
//             console.log(" Invalid choice. Try again.");
//         }
//     }while (choice !== 4);
//      console.log(" Exiting Payment System. Thank you!");
// }
// mainMenu();
var readline = require("readline-sync");
/* ================= ACCOUNT ================= */
var Account = /** @class */ (function () {
    function Account() {
        this.balance = 0;
    }
    Account.prototype.deposit = function (amount) {
        this.balance += amount;
        console.log("\u20B9".concat(amount, " deposited successfully."));
    };
    Account.prototype.withdraw = function (amount) {
        if (amount <= this.balance) {
            this.balance -= amount;
            console.log("\u20B9".concat(amount, " withdrawn successfully."));
        }
        else {
            console.log("Withdrawal failed. Insufficient balance.");
        }
    };
    Account.prototype.getBalance = function () {
        console.log("Current Balance: \u20B9".concat(this.balance));
    };
    return Account;
}());
/* ================= TRANSACTION (ABSTRACT) ================= */
var Transaction = /** @class */ (function () {
    function Transaction(account, amount) {
        this.account = account;
        this.amount = amount;
    }
    return Transaction;
}());
/* ================= DEPOSIT ================= */
var Deposit = /** @class */ (function (_super) {
    __extends(Deposit, _super);
    function Deposit() {
        return _super !== null && _super.apply(this, arguments) || this;
    }
    Deposit.prototype.process = function () {
        this.account.deposit(this.amount);
    };
    return Deposit;
}(Transaction));
/* ================= WITHDRAW ================= */
var Withdrawal = /** @class */ (function (_super) {
    __extends(Withdrawal, _super);
    function Withdrawal() {
        return _super !== null && _super.apply(this, arguments) || this;
    }
    Withdrawal.prototype.process = function () {
        this.account.withdraw(this.amount);
    };
    return Withdrawal;
}(Transaction));
/* ================= CHECK BALANCE ================= */
var CheckBalance = /** @class */ (function (_super) {
    __extends(CheckBalance, _super);
    function CheckBalance(account) {
        return _super.call(this, account, 0) || this;
    }
    CheckBalance.prototype.process = function () {
        this.account.getBalance();
    };
    return CheckBalance;
}(Transaction));
/* ================= MANAGER ================= */
var TransactionManager = /** @class */ (function () {
    function TransactionManager() {
    }
    TransactionManager.prototype.execute = function (transaction) {
        transaction.process(); // polymorphism
    };
    return TransactionManager;
}());
/* ================= MAIN MENU ================= */
function mainMenu() {
    var account = new Account();
    var manager = new TransactionManager();
    var choice;
    do {
        console.log("\n--- Bank Transaction System ---");
        console.log("1. Deposit");
        console.log("2. Withdraw");
        console.log("3. Check Balance");
        console.log("4. Exit");
        choice = Number(readline.question("Enter your choice: "));
        switch (choice) {
            case 1: {
                var amount = Number(readline.question("Enter deposit amount: "));
                manager.execute(new Deposit(account, amount));
                break;
            }
            case 2: {
                var amount = Number(readline.question("Enter withdrawal amount: "));
                manager.execute(new Withdrawal(account, amount));
                break;
            }
            case 3:
                manager.execute(new CheckBalance(account));
                break;
            case 4:
                console.log("Thank you! Exiting...");
                break;
            default:
                console.log("Invalid choice.");
        }
    } while (choice !== 4);
}
mainMenu();
