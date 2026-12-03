import { os } from '@orpc/server'
import { type } from 'arktype'
import { DbaasExternalEndpointSchema } from '../components'

export const getDbaasExternalEndpoints = os
  .route({
    method: 'GET',
    path: '/dbaas-external-endpoints',
    tags: ['dbaas'],
    description: '[BETA] List available external endpoints for integrations',
    successDescription: '200',
  })
  .output(type({ 'dbaas-endpoints?': type(DbaasExternalEndpointSchema).array() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
