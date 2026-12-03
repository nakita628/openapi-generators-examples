import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ResourceMigrationSchema } from '../components'

const t = initTRPC.create()

export const resourceMigrationsRouter = t.router({
  getResourceMigrationsRetrieveLatest: t.procedure
    .input(
      z.object({
        from_site: z
          .string()
          .min(4)
          .max(50)
          .meta({ examples: [null], deprecated: false }),
        entity_type: z.literal('customer').meta({ examples: [null], deprecated: false }),
        entity_id: z
          .string()
          .max(100)
          .meta({ examples: [null], deprecated: false }),
      }),
    )
    .output(
      z
        .object({
          resource_migration: ResourceMigrationSchema.meta({
            description: 'Resource object representing resource_migration\n',
          }),
        })
        .meta({ examples: [null] }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
