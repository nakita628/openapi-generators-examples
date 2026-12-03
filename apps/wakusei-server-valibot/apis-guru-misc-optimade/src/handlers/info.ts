import { os } from '@orpc/server'
import * as v from 'valibot'
import { EntryInfoResponseSchema, InfoResponseSchema } from '../components'

export const getInfo = os
  .route({
    method: 'GET',
    path: '/info',
    tags: ['Info'],
    summary: 'Get Info',
    successDescription: 'Successful Response',
  })
  .output(InfoResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getInfoEntry = os
  .route({
    method: 'GET',
    path: '/info/{entry}',
    tags: ['Info'],
    summary: 'Get Entry Info',
    successDescription: 'Successful Response',
  })
  .input(v.object({ entry: v.string() }))
  .output(EntryInfoResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
