import { os } from '@orpc/server'
import { type } from 'arktype'
import { EnumExternalEndpointTypesSchema } from '../components'

export const getDbaasExternalEndpointTypes = os
  .route({
    method: 'GET',
    path: '/dbaas-external-endpoint-types',
    tags: ['dbaas'],
    description:
      '[BETA] List available external endpoint types and their schemas for DBaaS external integrations',
    successDescription: '200',
  })
  .output(
    type({
      'endpoint-types?': type(
        type({
          'type?': EnumExternalEndpointTypesSchema,
          'service-types?': 'string[]',
          'title?': 'string',
        }),
      ).array(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
