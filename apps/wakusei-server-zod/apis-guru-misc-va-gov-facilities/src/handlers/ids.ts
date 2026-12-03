import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({ type: z.enum(['health', 'cemetery', 'benefits', 'vet_center']).exactOptional() }),
  )
  .output(FacilitiesIdsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
