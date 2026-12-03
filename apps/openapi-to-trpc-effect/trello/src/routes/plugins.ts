import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { PluginListingSchema, PluginSchema, TrelloIDSchema } from '../components'

const t = initTRPC.create()

export const pluginsRouter = t.router({
  getPluginsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema })))
    .output(Schema.toStandardSchemaV1(PluginSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putPluginsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema })))
    .output(Schema.toStandardSchemaV1(PluginSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPluginsIdPluginListings: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          idPlugin: TrelloIDSchema,
          description: Schema.optionalKey(
            Schema.String.annotate({ description: 'The description to show for the given locale' }),
          ),
          locale: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The locale that this listing should be displayed for.',
            }),
          ),
          overview: Schema.optionalKey(
            Schema.String.annotate({ description: 'The overview to show for the given locale.' }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({ description: 'The name to use for the given locale.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PluginListingSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPluginsIdComplianceMemberPrivacy: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putPluginsIdPluginListingsIdListing: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          idPlugin: TrelloIDSchema,
          idListing: TrelloIDSchema,
          description: Schema.optionalKey(
            Schema.String.annotate({ description: 'The description to show for the given locale' }),
          ),
          locale: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The locale that this listing should be displayed for.',
            }),
          ),
          overview: Schema.optionalKey(
            Schema.String.annotate({ description: 'The overview to show for the given locale.' }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({ description: 'The name to use for the given locale.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PluginListingSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
