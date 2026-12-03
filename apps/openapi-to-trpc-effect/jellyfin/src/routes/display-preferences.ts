import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DisplayPreferencesDtoSchema } from '../components'

const t = initTRPC.create()

export const DisplayPreferencesRouter = t.router({
  getDisplayPreferencesDisplayPreferencesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          displayPreferencesId: Schema.String,
          userId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          client: Schema.String,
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
          displayPreferencesId: Schema.String,
          userId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          client: Schema.String,
          body: DisplayPreferencesDtoSchema.annotate({
            description:
              'Defines the display preferences for any item that supports them (usually Folders).',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
