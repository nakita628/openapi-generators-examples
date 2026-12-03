import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DisplayPreferencesDtoSchema, ScrollDirectionSchema, SortOrderSchema } from '../components'

const t = initTRPC.create()

export const DisplayPreferencesRouter = t.router({
  getDisplayPreferencesDisplayPreferencesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          displayPreferencesId: Schema.String.annotate({ description: 'Display preferences id.' }),
          userId: Schema.String.check(Schema.isUUID()).annotate({ description: 'User id.' }),
          client: Schema.String.annotate({ description: 'Client.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DisplayPreferencesDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDisplayPreferencesDisplayPreferencesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          displayPreferencesId: Schema.String.annotate({ description: 'Display preferences id.' }),
          userId: Schema.String.check(Schema.isUUID()).annotate({ description: 'User Id.' }),
          client: Schema.String.annotate({ description: 'Client.' }),
          Client: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the client.' }),
          ),
          CustomPrefs: Schema.optionalKey(
            Schema.NullOr(Schema.Record(Schema.String, Schema.String)).annotate({
              description: 'Gets or sets the custom prefs.',
            }),
          ),
          Id: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the user id.' }),
          ),
          IndexBy: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the index by.' }),
          ),
          PrimaryImageHeight: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()).annotate({
              description: 'Gets or sets the height of the primary image.',
            }),
          ),
          PrimaryImageWidth: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()).annotate({
              description: 'Gets or sets the width of the primary image.',
            }),
          ),
          RememberIndexing: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Gets or sets a value indicating whether [remember indexing].',
            }),
          ),
          RememberSorting: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Gets or sets a value indicating whether [remember sorting].',
            }),
          ),
          ScrollDirection: Schema.optionalKey(ScrollDirectionSchema),
          ShowBackdrop: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Gets or sets a value indicating whether to show backdrops on this item.',
            }),
          ),
          ShowSidebar: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Gets or sets a value indicating whether [show sidebar].',
            }),
          ),
          SortBy: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ description: 'Gets or sets the sort by.' }),
          ),
          SortOrder: Schema.optionalKey(SortOrderSchema),
          ViewType: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Gets or sets the type of the view.',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
