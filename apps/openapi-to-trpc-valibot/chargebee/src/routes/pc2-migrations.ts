import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { Pc2MigrationSchema } from '../components'

const t = initTRPC.create()

export const pc2MigrationsRouter = t.router({
  postPc2MigrationsPc2MigrationIdContactSupport: t.procedure
    .input(v.object({ 'pc2-migration-id': v.string() }))
    .output(
      v.pipe(
        v.object({
          pc2_migration: v.pipe(
            Pc2MigrationSchema,
            v.description('Resource object representing pc2_migration'),
          ),
        }),
        v.metadata({ examples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPc2MigrationsPc2MigrationId: t.procedure
    .input(v.object({ 'pc2-migration-id': v.string() }))
    .output(
      v.pipe(
        v.object({
          pc2_migration: v.pipe(
            Pc2MigrationSchema,
            v.description('Resource object representing pc2_migration'),
          ),
        }),
        v.metadata({ examples: [null] }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPc2Migrations: t.procedure
    .output(
      v.pipe(
        v.object({
          pc2_migration: v.pipe(
            Pc2MigrationSchema,
            v.description('Resource object representing pc2_migration'),
          ),
        }),
        v.metadata({ examples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPc2MigrationsPc2MigrationIdInitiate: t.procedure
    .input(v.object({ 'pc2-migration-id': v.string() }))
    .output(
      v.pipe(
        v.object({
          pc2_migration: v.pipe(
            Pc2MigrationSchema,
            v.description('Resource object representing pc2_migration'),
          ),
        }),
        v.metadata({ examples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
