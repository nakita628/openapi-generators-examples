import { os } from '@orpc/server'
import * as v from 'valibot'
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
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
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
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      settings: v.pipe(v.object({}), v.description('Integration settings')),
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
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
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
    v.object({
      'integration-type': v.pipe(EnumIntegrationTypesSchema, v.description('Integration type')),
      'source-service': v.pipe(DbaasServiceNameSchema, v.description('A source service')),
      'dest-service': v.pipe(DbaasServiceNameSchema, v.description('A destination service')),
      settings: v.optional(v.pipe(v.object({}), v.description('Integration settings'))),
    }),
  )
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
