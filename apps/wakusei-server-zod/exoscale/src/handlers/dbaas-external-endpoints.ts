import { os } from '@orpc/server'
import * as z from 'zod'
import { DbaasExternalEndpointSchema } from '../components'

export const getDbaasExternalEndpoints = os
  .route({
    method: 'GET',
    path: '/dbaas-external-endpoints',
    tags: ['dbaas'],
    description: '[BETA] List available external endpoints for integrations',
    successDescription: '200',
  })
  .output(z.object({ 'dbaas-endpoints': z.array(DbaasExternalEndpointSchema).exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
