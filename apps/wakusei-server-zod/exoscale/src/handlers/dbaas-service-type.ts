import { os } from '@orpc/server'
import * as z from 'zod'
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
  .output(z.object({ 'dbaas-service-types': z.array(DbaasServiceTypeSchema).exactOptional() }))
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
  .input(z.object({ 'service-type-name': z.string() }))
  .output(DbaasServiceTypeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
