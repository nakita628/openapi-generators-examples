import { os } from '@orpc/server'
import { type } from 'arktype'
import { DbaasExternalIntegrationSchema } from '../components'

export const getDbaasExternalIntegrationIntegrationId = os
  .route({
    method: 'GET',
    path: '/dbaas-external-integration/{integration-id}',
    tags: ['dbaas'],
    description: '[BETA] Get a DBaaS external integration',
    successDescription: '200',
  })
  .input(type({ 'integration-id': type('string.uuid') }))
  .output(DbaasExternalIntegrationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
