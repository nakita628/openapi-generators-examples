import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { SavedAdStyleSchema, SavedAdStylesSchema } from '../components'

const t = initTRPC.create()

export const savedadstylesRouter = t.router({
  getSavedadstyles: t.procedure
    .input(
      v.partial(
        v.object({
          alt: v.picklist(['csv', 'json']),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.boolean(),
          quotaUser: v.string(),
          userIp: v.string(),
          maxResults: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(10000)),
          pageToken: v.string(),
        }),
      ),
    )
    .output(SavedAdStylesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSavedadstylesSavedAdStyleId: t.procedure
    .input(
      v.object({
        alt: v.optional(v.picklist(['csv', 'json'])),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        userIp: v.optional(v.string()),
        savedAdStyleId: v.string(),
      }),
    )
    .output(SavedAdStyleSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
