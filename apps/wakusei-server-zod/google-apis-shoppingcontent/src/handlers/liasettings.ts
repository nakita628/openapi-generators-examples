import { os } from '@orpc/server'
import * as z from 'zod'
import {
  LiasettingsCustomBatchRequestEntrySchema,
  LiasettingsCustomBatchResponseSchema,
  LiasettingsListPosDataProvidersResponseSchema,
} from '../components'

export const postLiasettingsBatch = os
  .route({
    method: 'POST',
    path: '/liasettings/batch',
    tags: ['liasettings'],
    description:
      'Retrieves and/or updates the LIA settings of multiple accounts in a single request.',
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
        .array(LiasettingsCustomBatchRequestEntrySchema)
        .meta({ description: 'The request entries to be processed in the batch.' })
        .exactOptional(),
    }),
  )
  .output(LiasettingsCustomBatchResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getLiasettingsPosdataproviders = os
  .route({
    method: 'GET',
    path: '/liasettings/posdataproviders',
    tags: ['liasettings'],
    description:
      'Retrieves the list of POS data providers that have active settings for the all eiligible countries.',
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
  .output(LiasettingsListPosDataProvidersResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
