import { os } from '@orpc/server'
import { type } from 'arktype'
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
  .input(type({ entry: type('string') }))
  .output(EntryInfoResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
