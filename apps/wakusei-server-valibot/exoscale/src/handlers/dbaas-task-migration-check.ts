import { os } from '@orpc/server'
import * as v from 'valibot'
import { DbaasServiceNameSchema, EnumMigrationMethodSchema, OperationSchema } from '../components'

export const postDbaasTaskMigrationCheckService = os
  .route({
    method: 'POST',
    path: '/dbaas-task-migration-check/{service}',
    tags: ['dbaas'],
    description: 'Create a DBaaS task to check migration',
    successDescription: '200',
  })
  .input(
    v.object({
      service: DbaasServiceNameSchema,
      'source-service-uri': v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(512)),
        v.description(
          'Service URI of the source MySQL or PostgreSQL database with admin credentials.',
        ),
      ),
      method: v.optional(EnumMigrationMethodSchema),
      'ignore-dbs': v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2048)),
          v.description(
            'Comma-separated list of databases, which should be ignored during migration (supported by MySQL only at the moment)',
          ),
        ),
      ),
    }),
  )
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
