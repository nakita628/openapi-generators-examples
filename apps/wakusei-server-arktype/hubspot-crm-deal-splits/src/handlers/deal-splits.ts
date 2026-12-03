import { os } from '@orpc/server'
import {
  BatchInputPublicObjectIdSchema,
  BatchResponseDealToDealSplitsSchema,
  PublicDealSplitsBatchCreateRequestSchema,
} from '../components'

export const postDealSplits202609BatchRead = os
  .route({
    method: 'POST',
    path: '/deal-splits/2026-09/batch/read',
    tags: ['Batch'],
    summary: 'Read a batch of deal split objects by their associated deal object internal ID',
    description: 'Read a batch of deal split objects by their associated deal object internal ID',
    successDescription: 'successful operation',
  })
  .input(BatchInputPublicObjectIdSchema)
  .output(BatchResponseDealToDealSplitsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDealSplits202609BatchUpsert = os
  .route({
    method: 'POST',
    path: '/deal-splits/2026-09/batch/upsert',
    tags: ['Batch'],
    summary:
      'Create or replace deal splits for deals with the provided IDs. Deal split percentages for each deal must sum up to 1.0 (100%) and may have up to 8 decimal places',
    description:
      'Create or replace deal splits for deals with the provided IDs. Deal split percentages for each deal must sum up to 1.0 (100%) and may have up to 8 decimal places',
    successDescription: 'successful operation',
  })
  .input(PublicDealSplitsBatchCreateRequestSchema)
  .output(BatchResponseDealToDealSplitsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
