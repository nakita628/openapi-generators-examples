import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  DbaasServiceNameSchema,
  EnumExternalEndpointTypesSchema,
  OperationSchema,
} from '../components'

export const putDbaasExternalEndpointSourceServiceNameAttach = os
  .route({
    method: 'PUT',
    path: '/dbaas-external-endpoint/{source-service-name}/attach',
    tags: ['dbaas'],
    description:
      '[BETA] Create a new DBaaS connection between a DBaaS service and an external service',
    successDescription: '200',
  })
  .input(
    v.object({
      'source-service-name': DbaasServiceNameSchema,
      'dest-endpoint-id': v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('External endpoint id'),
      ),
      type: EnumExternalEndpointTypesSchema,
    }),
  )
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putDbaasExternalEndpointSourceServiceNameDetach = os
  .route({
    method: 'PUT',
    path: '/dbaas-external-endpoint/{source-service-name}/detach',
    tags: ['dbaas'],
    description: '[BETA] Detach a DBaaS external integration from a service',
    successDescription: '200',
  })
  .input(
    v.object({
      'source-service-name': DbaasServiceNameSchema,
      'integration-id': v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('External Integration ID'),
      ),
    }),
  )
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
