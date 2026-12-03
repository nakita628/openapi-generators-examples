import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  CollectionResponseHydratedCriticalActionForwardPagingSchema,
  CollectionResponsePublicApiUserActionEventForwardPagingSchema,
  CollectionResponsePublicLoginAuditForwardPagingSchema,
} from '../components'

const t = initTRPC.create()

export const accountInfoRouter = t.router({
  getAccountInfo202609ActivityAuditLogs: t.procedure
    .input(
      v.partial(
        v.object({
          actingUserId: v.pipe(
            v.array(
              v.pipe(
                v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
                v.metadata({ examples: [null] }),
              ),
            ),
            v.metadata({ examples: [null] }),
          ),
          after: v.pipe(v.string(), v.metadata({ examples: [null] })),
          fillFinalTimestamp: v.pipe(v.boolean(), v.metadata({ examples: [null] })),
          limit: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.metadata({ examples: [null] }),
          ),
          occurredAfter: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.metadata({ examples: [null] }),
          ),
          occurredBefore: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.metadata({ examples: [null] }),
          ),
          sort: v.pipe(
            v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
            v.metadata({ examples: [null] }),
          ),
        }),
      ),
    )
    .output(CollectionResponsePublicApiUserActionEventForwardPagingSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountInfo202609ActivityLogin: t.procedure
    .input(
      v.partial(
        v.object({
          after: v.pipe(v.string(), v.metadata({ examples: [null] })),
          limit: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.metadata({ examples: [null] }),
          ),
          userId: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.metadata({ examples: [null] }),
          ),
        }),
      ),
    )
    .output(CollectionResponsePublicLoginAuditForwardPagingSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountInfo202609ActivitySecurity: t.procedure
    .input(
      v.partial(
        v.object({
          after: v.pipe(v.string(), v.metadata({ examples: [null] })),
          fromTimestamp: v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.metadata({ examples: [null] }),
          ),
          limit: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.metadata({ examples: [null] }),
          ),
          toTimestamp: v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.metadata({ examples: [null] }),
          ),
          userId: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.metadata({ examples: [null] }),
          ),
        }),
      ),
    )
    .output(CollectionResponseHydratedCriticalActionForwardPagingSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
