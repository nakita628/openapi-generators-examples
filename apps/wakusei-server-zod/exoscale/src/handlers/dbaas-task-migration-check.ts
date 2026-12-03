import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      service: DbaasServiceNameSchema,
      'source-service-uri': z
        .string()
        .min(1)
        .max(512)
        .meta({
          description:
            'Service URI of the source MySQL or PostgreSQL database with admin credentials.',
        }),
      method: EnumMigrationMethodSchema.exactOptional(),
      'ignore-dbs': z
        .string()
        .min(1)
        .max(2048)
        .meta({
          description:
            'Comma-separated list of databases, which should be ignored during migration (supported by MySQL only at the moment)',
        })
        .exactOptional(),
    }),
  )
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
