import { os } from '@orpc/server'
import { type } from 'arktype'
import { CardSchema, SetResumeSchema, SetSchema } from '../components'

export const getSets = os
  .route({
    method: 'GET',
    path: '/sets',
    tags: ['filters'],
    successDescription: 'Successful request',
  })
  .output(type(SetResumeSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSetsSet = os
  .route({ method: 'GET', path: '/sets/{set}', tags: ['filters'], successDescription: 'Success' })
  .input(type({ set: type('string') }))
  .output(SetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSetsSetCardLocalId = os
  .route({
    method: 'GET',
    path: '/sets/{set}/{cardLocalId}',
    tags: ['cards'],
    successDescription: 'Success',
  })
  .input(type({ set: type('string'), cardLocalId: type('string') }))
  .output(CardSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
