import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0, maximum: 1000 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
          v.maxValue(1000),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      q: v.optional(v.string()),
      sort: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      filter: v.optional(v.string()),
      expand: v.optional(v.string()),
    }),
  )
  .output(v.array(BankAccountSchema))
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
  .input(v.union([BankAccountCreateTokenSchema, BankAccountCreatePlainSchema]))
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
  .input(v.object({ id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)) }))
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
  .input(v.object({ id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)) }))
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
    v.object({
      id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)),
      accountType: v.optional(
        v.pipe(v.picklist(['checking', 'savings', 'other']), v.description("Bank's account type.")),
      ),
      bankName: v.optional(v.pipe(v.string(), v.description("Bank's name."))),
      billingAddress: v.optional(
        v.pipe(ContactObjectSchema, v.description('The billing address.')),
      ),
      customFields: v.optional(ResourceCustomFieldsSchema),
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
  .input(v.object({ id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)) }))
  .output(BankAccountSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
