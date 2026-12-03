import { os } from '@orpc/server'
import { type } from 'arktype'
import { DbaasServiceNameSchema, DbaasTaskSchema } from '../components'

export const getDbaasTaskServiceId = os
  .route({
    method: 'GET',
    path: '/dbaas-task/{service}/{id}',
    tags: ['dbaas'],
    summary: 'Get a DBaaS task',
    description: 'Get a DBaaS task',
    successDescription: '200',
  })
  .input(type({ service: DbaasServiceNameSchema, id: type('string.uuid') }))
  .output(DbaasTaskSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
