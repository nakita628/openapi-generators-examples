import { os } from '@orpc/server'
import * as z from 'zod'
import { CardSchema, SetResumeSchema, SetSchema } from '../components'

export const getSets = os
  .route({
    method: 'GET',
    path: '/sets',
    tags: ['filters'],
    successDescription: 'Successful request',
  })
  .output(z.array(SetResumeSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSetsSet = os
  .route({ method: 'GET', path: '/sets/{set}', tags: ['filters'], successDescription: 'Success' })
  .input(z.object({ set: z.string() }))
  .output(SetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSetsSetCardLocalId = os
  .route({
    method: 'GET',
    path: '/sets/{set}/{cardLocalId}',
    tags: ['cards'],
    successDescription: 'Success',
  })
  .input(z.object({ set: z.string(), cardLocalId: z.string() }))
  .output(CardSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
