import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { DisplayPreferencesDtoSchema } from '../components'

const t = initTRPC.create()

export const DisplayPreferencesRouter = t.router({
  getDisplayPreferencesDisplayPreferencesId: t.procedure
    .input(
      z.object({
        displayPreferencesId: z.string(),
        userId: z.uuid().exactOptional(),
        client: z.string(),
      }),
    )
    .output(DisplayPreferencesDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDisplayPreferencesDisplayPreferencesId: t.procedure
    .input(
      z.object({
        displayPreferencesId: z.string(),
        userId: z.uuid().exactOptional(),
        client: z.string(),
        body: DisplayPreferencesDtoSchema.meta({
          description:
            'Defines the display preferences for any item that supports them (usually Folders).',
        }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
