import { os } from '@orpc/server'
import { type } from 'arktype'
import { DbaasServiceTypeSchema } from '../components'

export const getDbaasServiceType = os
  .route({
    method: 'GET',
    path: '/dbaas-service-type',
    tags: ['dbaas'],
    summary: 'DBaaS Service Types',
    description: 'List available service types for DBaaS',
    successDescription: '200',
  })
  .output(type({ 'dbaas-service-types?': type(DbaasServiceTypeSchema).array() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDbaasServiceTypeServiceTypeName = os
  .route({
    method: 'GET',
    path: '/dbaas-service-type/{service-type-name}',
    tags: ['dbaas'],
    summary: 'Get a DBaaS service type',
    description: 'Get a DBaaS service type',
    successDescription: '200',
  })
  .input(type({ 'service-type-name': type('string') }))
  .output(DbaasServiceTypeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
