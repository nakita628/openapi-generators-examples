import { os } from '@orpc/server'
import * as v from 'valibot'
import { DbaasExternalIntegrationSchema } from '../components'

export const getDbaasExternalIntegrationIntegrationId = os
  .route({
    method: 'GET',
    path: '/dbaas-external-integration/{integration-id}',
    tags: ['dbaas'],
    description: '[BETA] Get a DBaaS external integration',
    successDescription: '200',
  })
  .input(
    v.object({
      'integration-id': v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(DbaasExternalIntegrationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
