import { os } from '@orpc/server'
import * as v from 'valibot'
import { DbaasIntegrationTypeSchema } from '../components'

export const getDbaasIntegrationTypes = os
  .route({
    method: 'GET',
    path: '/dbaas-integration-types',
    tags: ['dbaas'],
    description: '[BETA] Get DBaaS integration types',
    successDescription: '200',
  })
  .output(v.partial(v.object({ 'dbaas-integration-types': v.array(DbaasIntegrationTypeSchema) })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
