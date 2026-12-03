import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.partial(
      v.object({
        'endpoint-types': v.array(
          v.partial(
            v.object({
              type: EnumExternalEndpointTypesSchema,
              'service-types': v.array(v.string()),
              title: v.string(),
            }),
          ),
        ),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
