import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DbaasServiceNameSchema, EnumMigrationMethodSchema, OperationSchema } from '../components'

const t = initTRPC.create()

export const dbaasTaskMigrationCheckRouter = t.router({
  postDbaasTaskMigrationCheckService: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          service: DbaasServiceNameSchema,
          'source-service-uri': Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 512, {
              expected: 'a string of at most 512 characters',
            }),
          ).annotate({
            description:
              'Service URI of the source MySQL or PostgreSQL database with admin credentials.',
          }),
          method: Schema.optionalKey(
            EnumMigrationMethodSchema.annotate({
              description:
                'The migration method to be used (currently supported only by MySQL service type)',
            }),
          ),
          'ignore-dbs': Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 2048, {
                expected: 'a string of at most 2048 characters',
              }),
            ).annotate({
              description:
                'Comma-separated list of databases, which should be ignored during migration (supported by MySQL only at the moment)',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OperationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
