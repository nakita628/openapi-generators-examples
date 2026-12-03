import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { PluginListingSchema, PluginSchema, TrelloIDSchema } from '../components'

const t = initTRPC.create()

export const pluginsRouter = t.router({
  getPluginsId: t.procedure
    .input(z.object({ id: TrelloIDSchema }))
    .output(PluginSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putPluginsId: t.procedure
    .input(z.object({ id: TrelloIDSchema }))
    .output(PluginSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPluginsIdPluginListings: t.procedure
    .input(
      z.object({
        idPlugin: TrelloIDSchema,
        description: z
          .string()
          .meta({ description: 'The description to show for the given locale' })
          .exactOptional(),
        locale: z
          .string()
          .meta({ description: 'The locale that this listing should be displayed for.' })
          .exactOptional(),
        overview: z
          .string()
          .meta({ description: 'The overview to show for the given locale.' })
          .exactOptional(),
        name: z
          .string()
          .meta({ description: 'The name to use for the given locale.' })
          .exactOptional(),
      }),
    )
    .output(PluginListingSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPluginsIdComplianceMemberPrivacy: t.procedure
    .input(z.object({ id: TrelloIDSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putPluginsIdPluginListingsIdListing: t.procedure
    .input(
      z.object({
        idPlugin: TrelloIDSchema,
        idListing: TrelloIDSchema,
        description: z
          .string()
          .meta({ description: 'The description to show for the given locale' })
          .exactOptional(),
        locale: z
          .string()
          .meta({ description: 'The locale that this listing should be displayed for.' })
          .exactOptional(),
        overview: z
          .string()
          .meta({ description: 'The overview to show for the given locale.' })
          .exactOptional(),
        name: z
          .string()
          .meta({ description: 'The name to use for the given locale.' })
          .exactOptional(),
      }),
    )
    .output(PluginListingSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
