import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { Pc2MigrationSchema } from '../components'

const t = initTRPC.create()

export const pc2MigrationsRouter = t.router({
  postPc2MigrationsPc2MigrationIdContactSupport: t.procedure
    .input(z.object({ 'pc2-migration-id': z.string() }))
    .output(
      z
        .object({
          pc2_migration: Pc2MigrationSchema.meta({
            description: 'Resource object representing pc2_migration',
          }),
        })
        .meta({ examples: [null] }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPc2MigrationsPc2MigrationId: t.procedure
    .input(z.object({ 'pc2-migration-id': z.string() }))
    .output(
      z
        .object({
          pc2_migration: Pc2MigrationSchema.meta({
            description: 'Resource object representing pc2_migration',
          }),
        })
        .meta({ examples: [null] }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPc2Migrations: t.procedure
    .output(
      z
        .object({
          pc2_migration: Pc2MigrationSchema.meta({
            description: 'Resource object representing pc2_migration',
          }),
        })
        .meta({ examples: [null] }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPc2MigrationsPc2MigrationIdInitiate: t.procedure
    .input(z.object({ 'pc2-migration-id': z.string() }))
    .output(
      z
        .object({
          pc2_migration: Pc2MigrationSchema.meta({
            description: 'Resource object representing pc2_migration',
          }),
        })
        .meta({ examples: [null] }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
