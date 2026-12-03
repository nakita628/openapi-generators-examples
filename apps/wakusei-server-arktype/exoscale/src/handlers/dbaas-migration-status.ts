import { os } from '@orpc/server'
import { type } from 'arktype'
import { DbaasMigrationStatusSchema, DbaasServiceNameSchema } from '../components'

export const getDbaasMigrationStatusName = os
  .route({
    method: 'GET',
    path: '/dbaas-migration-status/{name}',
    tags: ['dbaas'],
    summary: 'Get a DBaaS migration status',
    description: 'Get a DBaaS migration status',
    successDescription: '200',
  })
  .input(type({ name: DbaasServiceNameSchema }))
  .output(DbaasMigrationStatusSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
