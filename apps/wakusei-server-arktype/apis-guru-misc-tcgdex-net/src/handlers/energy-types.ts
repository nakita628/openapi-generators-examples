import { os } from '@orpc/server'
import { type } from 'arktype'
import { CardResumeSchema } from '../components'

export const getEnergyTypes = os
  .route({
    method: 'GET',
    path: '/energy-types',
    tags: ['filters'],
    successDescription: 'list the different Energy types an Energy card can have',
  })
  .output(type('string[]'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEnergyTypesEnergyType = os
  .route({
    method: 'GET',
    path: '/energy-types/{energy-type}',
    tags: ['filters'],
    successDescription: 'Get the Energy cards containing the specified energy-type',
  })
  .input(type({ 'energy-type': type('string') }))
  .output(type(CardResumeSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })
