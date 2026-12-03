import { os } from '@orpc/server'
import * as z from 'zod'
import { AnalyzeLocationResponseSchema, LocationInputSchema } from '../components'

export const postAnalyzeLocation = os
  .route({
    method: 'POST',
    path: '/analyze-location',
    tags: ['Locations'],
    description: 'Validate a given location.',
    successDescription: 'Ok',
  })
  .input(z.object({ catalogFileName: z.string().exactOptional(), location: LocationInputSchema }))
  .output(AnalyzeLocationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
