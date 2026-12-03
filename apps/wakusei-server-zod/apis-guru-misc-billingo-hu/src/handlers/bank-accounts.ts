import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(1)
        .exactOptional(),
      per_page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(100),
        )
        .default(25)
        .exactOptional(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      account_number: z.string(),
      account_number_iban: z.string().exactOptional(),
      currency: CurrencySchema,
      name: z.string(),
      need_qr: z.boolean().default(false).exactOptional(),
      swift: z.string().exactOptional(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
