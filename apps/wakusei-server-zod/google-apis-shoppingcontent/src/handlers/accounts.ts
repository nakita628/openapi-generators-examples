import { os } from '@orpc/server'
import * as z from 'zod'
import {
  AccountsAuthInfoResponseSchema,
  AccountsCustomBatchRequestEntrySchema,
  AccountsCustomBatchResponseSchema,
} from '../components'

export const getAccountsAuthinfo = os
  .route({
    method: 'GET',
    path: '/accounts/authinfo',
    tags: ['accounts'],
    description: 'Returns information about the authenticated user.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
    }),
  )
  .output(AccountsAuthInfoResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAccountsBatch = os
  .route({
    method: 'POST',
    path: '/accounts/batch',
    tags: ['accounts'],
    description:
      'Retrieves, inserts, updates, and deletes multiple Merchant Center (sub-)accounts in a single request.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
      dryRun: z.stringbool().exactOptional(),
      entries: z
        .array(AccountsCustomBatchRequestEntrySchema)
        .meta({ description: 'The request entries to be processed in the batch.' })
        .exactOptional(),
    }),
  )
  .output(AccountsCustomBatchResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
