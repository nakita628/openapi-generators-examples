import { os } from '@orpc/server'
import * as v from 'valibot'
import { GetSamplingRulesResultSchema } from '../components'

export const postGetSamplingRules = os
  .route({
    method: 'POST',
    path: '/GetSamplingRules',
    description: 'Retrieves all sampling rules.',
    successDescription: 'Success',
  })
  .input(v.object({ NextToken: v.optional(v.string()) }))
  .output(GetSamplingRulesResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
