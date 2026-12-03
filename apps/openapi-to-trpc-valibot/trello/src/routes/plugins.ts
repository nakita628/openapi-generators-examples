import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { PluginListingSchema, PluginSchema, TrelloIDSchema } from '../components'

const t = initTRPC.create()

export const pluginsRouter = t.router({
  getPluginsId: t.procedure
    .input(v.object({ id: TrelloIDSchema }))
    .output(PluginSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putPluginsId: t.procedure
    .input(v.object({ id: TrelloIDSchema }))
    .output(PluginSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPluginsIdPluginListings: t.procedure
    .input(
      v.object({
        idPlugin: TrelloIDSchema,
        description: v.optional(
          v.pipe(v.string(), v.description('The description to show for the given locale')),
        ),
        locale: v.optional(
          v.pipe(
            v.string(),
            v.description('The locale that this listing should be displayed for.'),
          ),
        ),
        overview: v.optional(
          v.pipe(v.string(), v.description('The overview to show for the given locale.')),
        ),
        name: v.optional(
          v.pipe(v.string(), v.description('The name to use for the given locale.')),
        ),
      }),
    )
    .output(PluginListingSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPluginsIdComplianceMemberPrivacy: t.procedure
    .input(v.object({ id: TrelloIDSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putPluginsIdPluginListingsIdListing: t.procedure
    .input(
      v.object({
        idPlugin: TrelloIDSchema,
        idListing: TrelloIDSchema,
        description: v.optional(
          v.pipe(v.string(), v.description('The description to show for the given locale')),
        ),
        locale: v.optional(
          v.pipe(
            v.string(),
            v.description('The locale that this listing should be displayed for.'),
          ),
        ),
        overview: v.optional(
          v.pipe(v.string(), v.description('The overview to show for the given locale.')),
        ),
        name: v.optional(
          v.pipe(v.string(), v.description('The name to use for the given locale.')),
        ),
      }),
    )
    .output(PluginListingSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
