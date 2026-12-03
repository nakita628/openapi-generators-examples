import { os } from '@orpc/server'
import * as v from 'valibot'
import { DbaasServiceCommonSchema, OperationSchema } from '../components'

export const getDbaasService = os
  .route({
    method: 'GET',
    path: '/dbaas-service',
    tags: ['dbaas'],
    summary: 'List DBaaS services',
    description: 'List DBaaS services',
    successDescription: '200',
  })
  .output(v.partial(v.object({ 'dbaas-services': v.array(DbaasServiceCommonSchema) })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDbaasServiceName = os
  .route({
    method: 'DELETE',
    path: '/dbaas-service/{name}',
    tags: ['dbaas'],
    summary: 'Delete a DBaaS service',
    description: 'Delete a DBaaS service',
    successDescription: '200',
  })
  .input(v.object({ name: v.string() }))
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
