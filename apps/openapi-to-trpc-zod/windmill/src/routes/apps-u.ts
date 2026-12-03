import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { AppWithLastVersionSchema, EmbedTokenResponseSchema, GuestEntrySchema } from '../components'

const t = initTRPC.create()

export const appsURouter = t.router({
  getAppsUGuestEntryByCustomPathCustomPath: t.procedure
    .input(z.object({ custom_path: z.string() }))
    .output(GuestEntrySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsUPublicAppByCustomPathCustomPath: t.procedure
    .input(z.object({ custom_path: z.string() }))
    .output(
      z.intersection(
        AppWithLastVersionSchema,
        z.object({ workspace_id: z.string().exactOptional() }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsUEmbedTokenByCustomPathCustomPath: t.procedure
    .input(z.object({ custom_path: z.string(), sdk_consent: z.boolean().exactOptional() }))
    .output(EmbedTokenResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
