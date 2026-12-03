import { os } from '@orpc/server'
import * as z from 'zod'
import { DbaasExternalIntegrationSchema, DbaasServiceNameSchema } from '../components'

export const getDbaasExternalIntegrationsServiceName = os
  .route({
    method: 'GET',
    path: '/dbaas-external-integrations/{service-name}',
    tags: ['dbaas'],
    description: '[BETA] List all DBaaS connections between services and external endpoints',
    successDescription: '200',
  })
  .input(z.object({ 'service-name': DbaasServiceNameSchema }))
  .output(
    z.object({ 'external-integrations': z.array(DbaasExternalIntegrationSchema).exactOptional() }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
