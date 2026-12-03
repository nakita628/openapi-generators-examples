import { os } from '@orpc/server'
import * as v from 'valibot'
import { EnvironmentSchema, ServiceSchema } from '../components'

export const getLines = os
  .route({
    method: 'GET',
    path: '/lines',
    tags: ['environments'],
    summary: 'Get all environments',
    description: 'Get all environments provided by the current Otoroshi instance',
    successDescription: 'Successful operation',
  })
  .output(EnvironmentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getLinesLineServices = os
  .route({
    method: 'GET',
    path: '/lines/{line}/services',
    tags: ['environments'],
    summary: 'Get all services for an environment',
    description: 'Get all services for an environment provided by the current Otoroshi instance',
    successDescription: 'Successful operation',
  })
  .input(v.object({ line: v.string() }))
  .output(v.array(ServiceSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
