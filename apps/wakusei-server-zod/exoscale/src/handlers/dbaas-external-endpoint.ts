import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      'source-service-name': DbaasServiceNameSchema,
      'dest-endpoint-id': z.uuid().meta({ description: 'External endpoint id' }),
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
    z.object({
      'source-service-name': DbaasServiceNameSchema,
      'integration-id': z.uuid().meta({ description: 'External Integration ID' }),
    }),
  )
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
