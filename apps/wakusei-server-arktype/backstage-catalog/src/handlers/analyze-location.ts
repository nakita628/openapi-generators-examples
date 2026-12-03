import { os } from '@orpc/server'
import { type } from 'arktype'
import { AnalyzeLocationResponseSchema, LocationInputSchema } from '../components'

export const postAnalyzeLocation = os
  .route({
    method: 'POST',
    path: '/analyze-location',
    tags: ['Locations'],
    description: 'Validate a given location.',
    successDescription: 'Ok',
  })
  .input(type({ 'catalogFileName?': 'string', location: LocationInputSchema }))
  .output(AnalyzeLocationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
