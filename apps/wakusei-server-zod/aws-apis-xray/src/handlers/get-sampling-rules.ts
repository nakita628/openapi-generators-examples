import { os } from '@orpc/server'
import * as z from 'zod'
import { GetSamplingRulesResultSchema } from '../components'

export const postGetSamplingRules = os
  .route({
    method: 'POST',
    path: '/GetSamplingRules',
    description: 'Retrieves all sampling rules.',
    successDescription: 'Success',
  })
  .input(z.object({ NextToken: z.string().exactOptional() }))
  .output(GetSamplingRulesResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
