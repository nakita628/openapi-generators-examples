import { os } from '@orpc/server'
import * as z from 'zod'
import { DbaasIntegrationTypeSchema } from '../components'

export const getDbaasIntegrationTypes = os
  .route({
    method: 'GET',
    path: '/dbaas-integration-types',
    tags: ['dbaas'],
    description: '[BETA] Get DBaaS integration types',
    successDescription: '200',
  })
  .output(
    z.object({ 'dbaas-integration-types': z.array(DbaasIntegrationTypeSchema).exactOptional() }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
