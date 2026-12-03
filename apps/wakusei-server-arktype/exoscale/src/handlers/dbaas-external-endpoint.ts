import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'source-service-name': DbaasServiceNameSchema,
      'dest-endpoint-id': type('string.uuid').describe('External endpoint id'),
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
    type({
      'source-service-name': DbaasServiceNameSchema,
      'integration-id': type('string.uuid').describe('External Integration ID'),
    }),
  )
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
