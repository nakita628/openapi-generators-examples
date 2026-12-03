import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0).max(1000),
        )
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        )
        .exactOptional(),
      q: z.string().exactOptional(),
      sort: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          ),
        )
        .exactOptional(),
      filter: z.string().exactOptional(),
      expand: z.string().exactOptional(),
    }),
  )
  .output(z.array(BankAccountSchema))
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
  .input(z.xor([BankAccountCreateTokenSchema, BankAccountCreatePlainSchema]))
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
    z.object({
      id: z
        .string()
        .regex(/^[@~\-\.\w]+$/)
        .max(50),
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
    z.object({
      id: z
        .string()
        .regex(/^[@~\-\.\w]+$/)
        .max(50),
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
    z.object({
      id: z
        .string()
        .regex(/^[@~\-\.\w]+$/)
        .max(50),
      accountType: z
        .enum(['checking', 'savings', 'other'])
        .meta({ description: "Bank's account type." })
        .exactOptional(),
      bankName: z.string().meta({ description: "Bank's name." }).exactOptional(),
      billingAddress: ContactObjectSchema.meta({
        description: 'The billing address.',
      }).exactOptional(),
      customFields: ResourceCustomFieldsSchema.exactOptional(),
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
    z.object({
      id: z
        .string()
        .regex(/^[@~\-\.\w]+$/)
        .max(50),
    }),
  )
  .output(BankAccountSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
