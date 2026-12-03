import { os } from '@orpc/server'
import * as z from 'zod'
import { CriticSchema } from '../components'

export const getCriticsResourceTypeJson = os
  .route({
    method: 'GET',
    path: '/critics/{resource-type}.json',
    successDescription: 'An array of Movie Critics',
  })
  .input(z.object({ 'resource-type': z.string() }))
  .output(
    z.object({
      copyright: z.string().exactOptional(),
      num_results: z.int().exactOptional(),
      results: z.array(CriticSchema).exactOptional(),
      status: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
