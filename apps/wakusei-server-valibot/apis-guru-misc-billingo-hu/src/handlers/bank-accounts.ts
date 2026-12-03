import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      page: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
      ),
      per_page: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(100),
            ),
            '25',
          ),
          v.metadata({ default: 25 }),
        ),
      ),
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
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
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
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      account_number: v.string(),
      account_number_iban: v.optional(v.string()),
      currency: CurrencySchema,
      name: v.string(),
      need_qr: v.optional(v.optional(v.boolean(), false)),
      swift: v.optional(v.string()),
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
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
