import { os } from '@orpc/server'
import * as z from 'zod'
import { SerieResumeSchema, SerieSchema } from '../components'

export const getSeries = os
  .route({
    method: 'GET',
    path: '/series',
    tags: ['filters'],
    successDescription: 'Successful request',
  })
  .output(z.array(SerieResumeSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSeriesSerie = os
  .route({
    method: 'GET',
    path: '/series/{serie}',
    tags: ['filters'],
    successDescription: 'Success',
  })
  .input(z.object({ serie: z.string() }))
  .output(SerieSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
