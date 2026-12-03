import { os } from '@orpc/server'
import * as v from 'valibot'
import { DbaasExternalIntegrationSchema, DbaasServiceNameSchema } from '../components'

export const getDbaasExternalIntegrationsServiceName = os
  .route({
    method: 'GET',
    path: '/dbaas-external-integrations/{service-name}',
    tags: ['dbaas'],
    description: '[BETA] List all DBaaS connections between services and external endpoints',
    successDescription: '200',
  })
  .input(v.object({ 'service-name': DbaasServiceNameSchema }))
  .output(v.partial(v.object({ 'external-integrations': v.array(DbaasExternalIntegrationSchema) })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
