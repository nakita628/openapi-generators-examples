import { os } from '@orpc/server'
import * as v from 'valibot'
import { AnalyzeLocationResponseSchema, LocationInputSchema } from '../components'

export const postAnalyzeLocation = os
  .route({
    method: 'POST',
    path: '/analyze-location',
    tags: ['Locations'],
    description: 'Validate a given location.',
    successDescription: 'Ok',
  })
  .input(v.object({ catalogFileName: v.optional(v.string()), location: LocationInputSchema }))
  .output(AnalyzeLocationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
