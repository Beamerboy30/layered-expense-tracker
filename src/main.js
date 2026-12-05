import {localRepository} from './repositories/local.js';import {indexedRepository} from './repositories/indexed.js';import {expenseService} from './services/expenses.js';import {mount} from './ui/dashboard.js';
const engines={local:()=>localRepository(),indexed:()=>indexedRepository()};mount(name=>expenseService(engines[name]()));
