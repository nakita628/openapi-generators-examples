import { os } from '@orpc/server'
import * as v from 'valibot'
import { CardResumeSchema } from '../components'

export const getEnergyTypes = os
  .route({
    method: 'GET',
    path: '/energy-types',
    tags: ['filters'],
    successDescription: 'list the different Energy types an Energy card can have',
  })
  .output(v.array(v.string()))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEnergyTypesEnergyType = os
  .route({
    method: 'GET',
    path: '/energy-types/{energy-type}',
    tags: ['filters'],
    successDescription: 'Get the Energy cards containing the specified energy-type',
  })
  .input(v.object({ 'energy-type': v.string() }))
  .output(v.array(CardResumeSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
