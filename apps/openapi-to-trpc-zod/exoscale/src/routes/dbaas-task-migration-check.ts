import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { DbaasServiceNameSchema, EnumMigrationMethodSchema, OperationSchema } from '../components'

const t = initTRPC.create()

export const dbaasTaskMigrationCheckRouter = t.router({
  postDbaasTaskMigrationCheckService: t.procedure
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
        method: EnumMigrationMethodSchema.meta({
          description:
            'The migration method to be used (currently supported only by MySQL service type)',
        }).exactOptional(),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
