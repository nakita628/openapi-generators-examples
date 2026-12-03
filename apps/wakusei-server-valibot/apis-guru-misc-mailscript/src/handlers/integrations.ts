import { os } from '@orpc/server'
import * as v from 'valibot'
import { GetAllIntegrationsResponseSchema } from '../components'

export const getIntegrations = os
  .route({
    method: 'GET',
    path: '/integrations',
    tags: ['integrations'],
    summary: 'Get all integrations for the user',
    successDescription: 'Successful operation',
  })
  .output(GetAllIntegrationsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteIntegrationsIntegration = os
  .route({
    method: 'DELETE',
    path: '/integrations/{integration}',
    tags: ['integrations'],
    summary: 'Delete an integration',
    successStatus: 204,
    successDescription: 'Successful delete operation',
  })
  .input(v.object({ integration: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
