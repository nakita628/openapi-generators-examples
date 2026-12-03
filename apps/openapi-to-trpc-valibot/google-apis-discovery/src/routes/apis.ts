import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { DirectoryListSchema, RestDescriptionSchema } from '../components'

const t = initTRPC.create()

export const apisRouter = t.router({
  getApis: t.procedure
    .input(
      v.partial(
        v.object({
          alt: v.literal('json'),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.boolean(),
          quotaUser: v.string(),
          userIp: v.string(),
          name: v.string(),
          preferred: v.boolean(),
        }),
      ),
    )
    .output(DirectoryListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApisApiVersionRest: t.procedure
    .input(
      v.object({
        alt: v.optional(v.literal('json')),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        userIp: v.optional(v.string()),
        api: v.string(),
        version: v.string(),
      }),
    )
    .output(RestDescriptionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
