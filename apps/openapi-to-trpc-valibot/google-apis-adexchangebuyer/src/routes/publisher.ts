import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { GetPublisherProfilesByAccountIdResponseSchema } from '../components'

const t = initTRPC.create()

export const publisherRouter = t.router({
  getPublisherAccountIdProfiles: t.procedure
    .input(
      v.object({
        alt: v.optional(v.literal('json')),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        userIp: v.optional(v.string()),
        accountId: v.pipe(v.number(), v.integer()),
      }),
    )
    .output(GetPublisherProfilesByAccountIdResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
