import { os } from '@orpc/server'
import * as v from 'valibot'
import { FacilitiesIdsResponseSchema } from '../components'

export const getIds = os
  .route({
    method: 'GET',
    path: '/ids',
    tags: ['facilities'],
    summary: 'Bulk download of all facility IDs',
    description: 'Retrieves all available facility IDs only',
    successDescription: 'Success',
  })
  .input(
    v.object({ type: v.optional(v.picklist(['health', 'cemetery', 'benefits', 'vet_center'])) }),
  )
  .output(FacilitiesIdsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
