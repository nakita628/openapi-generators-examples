import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const catalogueRouter = t.router({
  getCatalogue: t.procedure.output(z.object({})).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getCatalogueCatalogueId: t.procedure
    .input(z.object({ catalogueId: z.string() }))
    .output(z.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCatalogueCatalogueIdAsset: t.procedure
    .input(
      z.object({
        catalogueId: z.string(),
        title: z.string().exactOptional(),
        start: z
          .string()
          .regex(/date-time/)
          .default('2015-05-05T00:00:00')
          .exactOptional(),
        end: z
          .string()
          .regex(/date-time/)
          .default('2015-05-06T00:00:00')
          .exactOptional(),
        updatedAfter: z
          .string()
          .regex(/date-time/)
          .default('2015-05-06T00:00:00')
          .exactOptional(),
        limit: z.number().default(500).exactOptional(),
        aliases: z.boolean().default(true).exactOptional(),
      }),
    )
    .output(z.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCatalogueCatalogueIdAssetAssetId: t.procedure
    .input(z.object({ catalogueId: z.string(), assetId: z.string() }))
    .output(z.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
