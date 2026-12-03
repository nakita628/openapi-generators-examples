import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ResourceMigrationSchema } from '../components'

const t = initTRPC.create()

export const resourceMigrationsRouter = t.router({
  getResourceMigrationsRetrieveLatest: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          from_site: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 4, {
              expected: 'a string of at least 4 characters',
            }),
            Schema.makeFilter((input) => [...input].length <= 50, {
              expected: 'a string of at most 50 characters',
            }),
          ).annotate({ jsonSchemaExamples: [null], jsonSchemaDeprecated: false }),
          entity_type: Schema.Literal('customer').annotate({
            jsonSchemaExamples: [null],
            jsonSchemaDeprecated: false,
          }),
          entity_id: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 100, {
              expected: 'a string of at most 100 characters',
            }),
          ).annotate({ jsonSchemaExamples: [null], jsonSchemaDeprecated: false }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          resource_migration: ResourceMigrationSchema.annotate({
            description: 'Resource object representing resource_migration\n',
          }),
        }).annotate({ jsonSchemaExamples: [null] }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
