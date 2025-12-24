// index.js
import { SavingsAccount } from './SavingsAccount.js';

const accounts = [
    new SavingsAccount(123456, 1000.50, true, 0.03), 
    new SavingsAccount(789012, 5000.75, false, 0.05) 
];

console.log("--- Вызов show() для всех счетов ---");
accounts.forEach(account => account.show());

console.log("\n--- Проверка Геттеров/Сеттеров ---");
console.log(`Баланс первого счета: ${accounts[0].balance}`);
accounts[0].interestRate = 0.04; 

console.log("\n--- Проверка copy() (ссылка) ---");
const account1Copy = accounts[0].copy();
console.log(`accounts[0] === account1Copy: ${accounts[0] === account1Copy}`); 

console.log("\n--- Проверка clone() (новый объект) ---");
const account1Clone = SavingsAccount.clone(accounts[0]);
console.log(`accounts[0] === account1Clone: ${accounts[0] === account1Clone}`); 

console.log("\n--- Использование условно-приватного метода (пополнение) ---");
accounts[0].publicDeposit(500); 

console.log("\n--- Использование delete() ---");
accounts[1].delete();