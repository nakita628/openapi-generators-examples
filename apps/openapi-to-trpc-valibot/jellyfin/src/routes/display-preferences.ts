import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { DisplayPreferencesDtoSchema } from '../components'

const t = initTRPC.create()

export const DisplayPreferencesRouter = t.router({
  getDisplayPreferencesDisplayPreferencesId: t.procedure
    .input(
      v.object({
        displayPreferencesId: v.string(),
        userId: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        client: v.string(),
      }),
    )
    .output(DisplayPreferencesDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDisplayPreferencesDisplayPreferencesId: t.procedure
    .input(
      v.object({
        displayPreferencesId: v.string(),
        userId: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        client: v.string(),
        body: v.pipe(
          DisplayPreferencesDtoSchema,
          v.description(
            'Defines the display preferences for any item that supports them (usually Folders).',
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
