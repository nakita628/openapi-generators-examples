import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { Pc2MigrationSchema } from '../components'

const t = initTRPC.create()

export const pc2MigrationsRouter = t.router({
  postPc2MigrationsPc2MigrationIdContactSupport: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'pc2-migration-id': Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pc2_migration: Pc2MigrationSchema.annotate({
            description: 'Resource object representing pc2_migration',
          }),
        }).annotate({ jsonSchemaExamples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPc2MigrationsPc2MigrationId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'pc2-migration-id': Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pc2_migration: Pc2MigrationSchema.annotate({
            description: 'Resource object representing pc2_migration',
          }),
        }).annotate({ jsonSchemaExamples: [null] }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPc2Migrations: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pc2_migration: Pc2MigrationSchema.annotate({
            description: 'Resource object representing pc2_migration',
          }),
        }).annotate({ jsonSchemaExamples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPc2MigrationsPc2MigrationIdInitiate: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'pc2-migration-id': Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pc2_migration: Pc2MigrationSchema.annotate({
            description: 'Resource object representing pc2_migration',
          }),
        }).annotate({ jsonSchemaExamples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
