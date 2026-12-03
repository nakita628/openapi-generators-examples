import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      service: DbaasServiceNameSchema,
      'source-service-uri': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters'))
        .describe('Service URI of the source MySQL or PostgreSQL database with admin credentials.'),
      'method?': EnumMigrationMethodSchema,
      'ignore-dbs?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
        .describe(
          'Comma-separated list of databases, which should be ignored during migration (supported by MySQL only at the moment)',
        ),
    }),
  )
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
