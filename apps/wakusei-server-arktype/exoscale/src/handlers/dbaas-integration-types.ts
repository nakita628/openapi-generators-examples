import { os } from '@orpc/server'
import { type } from 'arktype'
import { DbaasIntegrationTypeSchema } from '../components'

export const getDbaasIntegrationTypes = os
  .route({
    method: 'GET',
    path: '/dbaas-integration-types',
    tags: ['dbaas'],
    description: '[BETA] Get DBaaS integration types',
    successDescription: '200',
  })
  .output(type({ 'dbaas-integration-types?': type(DbaasIntegrationTypeSchema).array() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
