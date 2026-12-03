import { os } from '@orpc/server'
import * as z from 'zod'
import { CardResumeSchema } from '../components'

export const getTrainerTypes = os
  .route({
    method: 'GET',
    path: '/trainer-types',
    tags: ['filters'],
    successDescription: 'Get the different trainer-types',
  })
  .output(z.array(z.string()))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTrainerTypesTrainerType = os
  .route({
    method: 'GET',
    path: '/trainer-types/{trainer-type}',
    tags: ['filters'],
    successDescription: 'Get the cards containing with the specified trainer-type',
  })
  .input(z.object({ 'trainer-type': z.string() }))
  .output(z.array(CardResumeSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
