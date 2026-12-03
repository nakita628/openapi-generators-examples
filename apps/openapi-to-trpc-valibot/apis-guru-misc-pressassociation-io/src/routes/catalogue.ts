import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const catalogueRouter = t.router({
  getCatalogue: t.procedure.output(v.object({})).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getCatalogueCatalogueId: t.procedure
    .input(v.object({ catalogueId: v.string() }))
    .output(v.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCatalogueCatalogueIdAsset: t.procedure
    .input(
      v.object({
        catalogueId: v.string(),
        title: v.optional(v.string()),
        start: v.optional(v.pipe(v.string(), v.regex(/date-time/)), '2015-05-05T00:00:00'),
        end: v.optional(v.pipe(v.string(), v.regex(/date-time/)), '2015-05-06T00:00:00'),
        updatedAfter: v.optional(v.pipe(v.string(), v.regex(/date-time/)), '2015-05-06T00:00:00'),
        limit: v.optional(v.number(), 500),
        aliases: v.optional(v.boolean(), true),
      }),
    )
    .output(v.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCatalogueCatalogueIdAssetAssetId: t.procedure
    .input(v.object({ catalogueId: v.string(), assetId: v.string() }))
    .output(v.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
