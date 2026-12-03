import { os } from '@orpc/server'
import * as z from 'zod'
import { DbaasExternalIntegrationSchema } from '../components'

export const getDbaasExternalIntegrationIntegrationId = os
  .route({
    method: 'GET',
    path: '/dbaas-external-integration/{integration-id}',
    tags: ['dbaas'],
    description: '[BETA] Get a DBaaS external integration',
    successDescription: '200',
  })
  .input(z.object({ 'integration-id': z.uuid() }))
  .output(DbaasExternalIntegrationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
