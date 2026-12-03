import { os } from '@orpc/server'
import * as v from 'valibot'
import { CardResumeSchema } from '../components'

export const getTrainerTypes = os
  .route({
    method: 'GET',
    path: '/trainer-types',
    tags: ['filters'],
    successDescription: 'Get the different trainer-types',
  })
  .output(v.array(v.string()))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTrainerTypesTrainerType = os
  .route({
    method: 'GET',
    path: '/trainer-types/{trainer-type}',
    tags: ['filters'],
    successDescription: 'Get the cards containing with the specified trainer-type',
  })
  .input(v.object({ 'trainer-type': v.string() }))
  .output(v.array(CardResumeSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
