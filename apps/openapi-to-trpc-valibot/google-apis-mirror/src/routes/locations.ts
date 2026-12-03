import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const locationsRouter = t.router({
  getLocations: t.procedure
    .input(
      v.object({
        alt: v.optional(v.literal('json'), 'json'),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean(), true),
        quotaUser: v.optional(v.string()),
        userIp: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLocationsId: t.procedure
    .input(
      v.object({
        alt: v.optional(v.literal('json'), 'json'),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean(), true),
        quotaUser: v.optional(v.string()),
        userIp: v.optional(v.string()),
        id: v.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
