import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const deleteRouter = t.router({
  postDelete: t.procedure
    .input(
      v.object({
        org: v.optional(
          v.pipe(v.string(), v.description('Only points from this organization are deleted.')),
        ),
        bucket: v.optional(
          v.pipe(v.string(), v.description('Only points from this bucket are deleted.')),
        ),
        orgID: v.optional(v.string()),
        bucketID: v.optional(
          v.pipe(v.string(), v.description('Only points from this bucket ID are deleted.')),
        ),
        predicate: v.optional(
          v.pipe(
            v.string(),
            v.description('InfluxQL-like delete statement'),
            v.metadata({ examples: ['tag1="value1" and (tag2="value2" and tag3!="value3")'] }),
          ),
        ),
        start: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('RFC3339Nano'),
        ),
        stop: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('RFC3339Nano'),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
