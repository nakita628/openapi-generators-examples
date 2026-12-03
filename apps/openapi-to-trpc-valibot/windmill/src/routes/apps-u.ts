import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { AppWithLastVersionSchema, EmbedTokenResponseSchema, GuestEntrySchema } from '../components'

const t = initTRPC.create()

export const appsURouter = t.router({
  getAppsUGuestEntryByCustomPathCustomPath: t.procedure
    .input(v.object({ custom_path: v.string() }))
    .output(GuestEntrySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsUPublicAppByCustomPathCustomPath: t.procedure
    .input(v.object({ custom_path: v.string() }))
    .output(
      v.intersect([AppWithLastVersionSchema, v.partial(v.object({ workspace_id: v.string() }))]),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsUEmbedTokenByCustomPathCustomPath: t.procedure
    .input(v.object({ custom_path: v.string(), sdk_consent: v.optional(v.boolean()) }))
    .output(EmbedTokenResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
