import { os } from '@orpc/server'
import { type } from 'arktype'
import { DbaasExternalIntegrationSchema, DbaasServiceNameSchema } from '../components'

export const getDbaasExternalIntegrationsServiceName = os
  .route({
    method: 'GET',
    path: '/dbaas-external-integrations/{service-name}',
    tags: ['dbaas'],
    description: '[BETA] List all DBaaS connections between services and external endpoints',
    successDescription: '200',
  })
  .input(type({ 'service-name': DbaasServiceNameSchema }))
  .output(type({ 'external-integrations?': type(DbaasExternalIntegrationSchema).array() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
