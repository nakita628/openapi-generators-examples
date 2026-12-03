import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  BankAccountCreatePlainSchema,
  BankAccountCreateTokenSchema,
  BankAccountSchema,
  ContactObjectSchema,
  ResourceCustomFieldsSchema,
} from '../components'

export const getBankAccounts = os
  .route({
    method: 'GET',
    path: '/bank-accounts',
    tags: ['Bank Accounts'],
    summary: 'Retrieve a list of bank accounts',
    description: 'Retrieve a list of Bank Accounts.\n',
    successDescription: 'A list of Bank Accounts was retrieved successfully.',
  })
  .input(
    type({
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0 & number.integer <= 1000'),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'q?': type('string'),
      'sort?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'filter?': type('string'),
      'expand?': type('string'),
    }),
  )
  .output(type(BankAccountSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postBankAccounts = os
  .route({
    method: 'POST',
    path: '/bank-accounts',
    tags: ['Bank Accounts'],
    summary: 'Create a Bank Account',
    description: 'Create a Bank Account.\n',
    successStatus: 201,
    successDescription: 'Bank Account was created.',
  })
  .input(type(BankAccountCreateTokenSchema).or(BankAccountCreatePlainSchema))
  .output(BankAccountSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBankAccountsId = os
  .route({
    method: 'GET',
    path: '/bank-accounts/{id}',
    tags: ['Bank Accounts'],
    summary: 'Retrieve a Bank Account',
    description: 'Retrieve a Bank Account with specified identifier string.\n',
    successDescription: 'Bank Account was retrieved successfully.',
  })
  .input(
    type({
      id: type('string')
        .and(/^[@~\-\.\w]+$/)
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
    }),
  )
  .output(BankAccountSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putBankAccountsId = os
  .route({
    method: 'PUT',
    path: '/bank-accounts/{id}',
    tags: ['Bank Accounts'],
    summary: 'Create a Bank Account with predefined ID',
    description: 'Create or update a BankAccount with predefined identifier string.\n',
    successDescription: 'BankAccount was updated.',
  })
  .input(
    type({
      id: type('string')
        .and(/^[@~\-\.\w]+$/)
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
    }),
  )
  .output(BankAccountSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchBankAccountsId = os
  .route({
    method: 'PATCH',
    path: '/bank-accounts/{id}',
    tags: ['Bank Accounts'],
    summary: "Update a bank account's values",
    description:
      "Update bank account's values except for the account number and routing. number.\n",
    successDescription: 'Bank Account was updated.',
  })
  .input(
    type({
      id: type('string')
        .and(/^[@~\-\.\w]+$/)
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
      'accountType?': type("'checking' | 'savings' | 'other'").describe("Bank's account type."),
      'bankName?': type('string').describe("Bank's name."),
      'billingAddress?': ContactObjectSchema.describe('The billing address.'),
      'customFields?': ResourceCustomFieldsSchema,
    }),
  )
  .output(BankAccountSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postBankAccountsIdDeactivation = os
  .route({
    method: 'POST',
    path: '/bank-accounts/{id}/deactivation',
    tags: ['Bank Accounts'],
    summary: 'Deactivate a Bank Account',
    description: 'Deactivate a Bank Account.\n',
    successStatus: 201,
    successDescription: 'Bank Account was deactivated.',
  })
  .input(
    type({
      id: type('string')
        .and(/^[@~\-\.\w]+$/)
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
    }),
  )
  .output(BankAccountSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
