import { os } from '@orpc/server'
import * as v from 'valibot'
import { DbaasExternalEndpointSchema } from '../components'

export const getDbaasExternalEndpoints = os
  .route({
    method: 'GET',
    path: '/dbaas-external-endpoints',
    tags: ['dbaas'],
    description: '[BETA] List available external endpoints for integrations',
    successDescription: '200',
  })
  .output(v.partial(v.object({ 'dbaas-endpoints': v.array(DbaasExternalEndpointSchema) })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
