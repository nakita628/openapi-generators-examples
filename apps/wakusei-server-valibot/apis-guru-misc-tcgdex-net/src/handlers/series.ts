import { os } from '@orpc/server'
import * as v from 'valibot'
import { SerieResumeSchema, SerieSchema } from '../components'

export const getSeries = os
  .route({
    method: 'GET',
    path: '/series',
    tags: ['filters'],
    successDescription: 'Successful request',
  })
  .output(v.array(SerieResumeSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSeriesSerie = os
  .route({
    method: 'GET',
    path: '/series/{serie}',
    tags: ['filters'],
    successDescription: 'Success',
  })
  .input(v.object({ serie: v.string() }))
  .output(SerieSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
