import { os } from '@orpc/server'
import { type } from 'arktype'
import { BankAccountListSchema, BankAccountSchema, CurrencySchema } from '../components'

export const getBankAccounts = os
  .route({
    method: 'GET',
    path: '/bank-accounts',
    tags: ['BankAccount'],
    summary: 'List all bank account',
    description:
      'Returns a list of your bank accounts. The bank accounts are returned sorted by creation date, with the most recent bank account appearing first.',
    successDescription: 'Success response',
  })
  .input(
    type({
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
    }),
  )
  .output(BankAccountListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postBankAccounts = os
  .route({
    method: 'POST',
    path: '/bank-accounts',
    tags: ['BankAccount'],
    summary: 'Create a bank account',
    description:
      'Create a new bank account. Returns a bank account object if the create is succeded.',
    successStatus: 201,
    successDescription: 'BankAccount created successfully.',
  })
  .input(BankAccountSchema)
  .output(BankAccountSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBankAccountsId = os
  .route({
    method: 'GET',
    path: '/bank-accounts/{id}',
    tags: ['BankAccount'],
    summary: 'Retrieve a bank account',
    description: 'Retrieves the details of an existing bank account.',
    successDescription: 'Success response',
  })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(BankAccountSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putBankAccountsId = os
  .route({
    method: 'PUT',
    path: '/bank-accounts/{id}',
    tags: ['BankAccount'],
    summary: 'Update a bank account',
    description:
      'Update an existing bank accounts. Returns a bank account object if the update is succeded.',
    successDescription: 'Bank account updated successfully.',
  })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      account_number: type('string'),
      'account_number_iban?': type('string'),
      currency: CurrencySchema,
      name: type('string'),
      'need_qr?': type('boolean'),
      'swift?': type('string'),
    }),
  )
  .output(BankAccountSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteBankAccountsId = os
  .route({
    method: 'DELETE',
    path: '/bank-accounts/{id}',
    tags: ['BankAccount'],
    summary: 'Delete a bank account',
    description: 'Delete an existing bank account.',
    successStatus: 204,
    successDescription: 'Bank account deleted successfully.',
  })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
