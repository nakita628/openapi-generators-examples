import { os } from '@orpc/server'
import * as z from 'zod'
import {
  DbaasIntegrationSchema,
  DbaasServiceNameSchema,
  EnumIntegrationTypesSchema,
  OperationSchema,
} from '../components'

export const getDbaasIntegrationId = os
  .route({
    method: 'GET',
    path: '/dbaas-integration/{id}',
    tags: ['dbaas'],
    description: '[BETA] Get a DBaaS Integration',
    successDescription: '200',
  })
  .input(z.object({ id: z.uuid() }))
  .output(DbaasIntegrationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putDbaasIntegrationId = os
  .route({
    method: 'PUT',
    path: '/dbaas-integration/{id}',
    tags: ['dbaas'],
    description: '[BETA] Update a existing DBaaS integration',
    successDescription: '200',
  })
  .input(
    z.object({
      id: z.uuid(),
      settings: z.object({}).meta({ description: 'Integration settings' }),
    }),
  )
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDbaasIntegrationId = os
  .route({
    method: 'DELETE',
    path: '/dbaas-integration/{id}',
    tags: ['dbaas'],
    description: '[BETA] Delete a DBaaS Integration',
    successDescription: '200',
  })
  .input(z.object({ id: z.uuid() }))
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDbaasIntegration = os
  .route({
    method: 'POST',
    path: '/dbaas-integration',
    tags: ['dbaas'],
    description: '[BETA] Create a new DBaaS integration between two services',
    successDescription: '200',
  })
  .input(
    z.object({
      'integration-type': EnumIntegrationTypesSchema.meta({ description: 'Integration type' }),
      'source-service': DbaasServiceNameSchema.meta({ description: 'A source service' }),
      'dest-service': DbaasServiceNameSchema.meta({ description: 'A destination service' }),
      settings: z.object({}).meta({ description: 'Integration settings' }).exactOptional(),
    }),
  )
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
