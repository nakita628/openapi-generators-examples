import { os } from '@orpc/server'
import * as v from 'valibot'
import { CardSchema, SetResumeSchema, SetSchema } from '../components'

export const getSets = os
  .route({
    method: 'GET',
    path: '/sets',
    tags: ['filters'],
    successDescription: 'Successful request',
  })
  .output(v.array(SetResumeSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSetsSet = os
  .route({ method: 'GET', path: '/sets/{set}', tags: ['filters'], successDescription: 'Success' })
  .input(v.object({ set: v.string() }))
  .output(SetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSetsSetCardLocalId = os
  .route({
    method: 'GET',
    path: '/sets/{set}/{cardLocalId}',
    tags: ['cards'],
    successDescription: 'Success',
  })
  .input(v.object({ set: v.string(), cardLocalId: v.string() }))
  .output(CardSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
