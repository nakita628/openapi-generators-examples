import { os } from '@orpc/server'
import * as v from 'valibot'
import { AccountDetailsSchema, AccountDetailsUpdateSchema, MetaSchema } from '../components'

export const getAccount = os
  .route({
    method: 'GET',
    path: '/account',
    tags: ['Account'],
    summary: 'Get account',
    description: "Returns the business identity of the account that you're authenticated as.",
    successDescription: 'The request has succeeded.',
  })
  .output(v.object({ data: AccountDetailsSchema, meta: MetaSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchAccount = os
  .route({
    method: 'PATCH',
    path: '/account',
    tags: ['Account'],
    summary: 'Update account',
    description:
      "Updates the business identity of the account that you're authenticated as.\n\nSend only the fields that you want to change. Fields that you omit keep their current value.\n\n`email` is the only field that you can change. `legal_name`, `display_name`, and `website` appear\non legal and compliance documents, so only Paddle can change them. To change them, contact Paddle support.\n\nReturns an `account_email_conflict` error if the email address is already in use by another account.\n\nIf successful, your response includes a copy of the updated account entity.",
    successDescription: 'The request has succeeded.',
  })
  .input(AccountDetailsUpdateSchema)
  .output(v.object({ data: AccountDetailsSchema, meta: MetaSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
