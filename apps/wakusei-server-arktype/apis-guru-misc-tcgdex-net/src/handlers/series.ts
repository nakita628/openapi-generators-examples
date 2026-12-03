import { os } from '@orpc/server'
import { type } from 'arktype'
import { SerieResumeSchema, SerieSchema } from '../components'

export const getSeries = os
  .route({
    method: 'GET',
    path: '/series',
    tags: ['filters'],
    successDescription: 'Successful request',
  })
  .output(type(SerieResumeSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSeriesSerie = os
  .route({
    method: 'GET',
    path: '/series/{serie}',
    tags: ['filters'],
    successDescription: 'Success',
  })
  .input(type({ serie: type('string') }))
  .output(SerieSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
