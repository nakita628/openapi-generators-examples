import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ConnzResponseSchema } from '../components'

const t = initTRPC.create()

export const connzRouter = t.router({
  getConnz: t.procedure
    .input(
      v.object({
        sort: v.optional(v.picklist(['in_msgs', 'out_msgs', 'in_bytes', 'out_bytes']), 'in_msgs'),
        offset: v.optional(v.pipe(v.number(), v.integer()), 0),
        limit: v.optional(v.pipe(v.number(), v.integer()), 20),
        uid: v.optional(v.string()),
        node_id: v.optional(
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
        ),
      }),
    )
    .output(ConnzResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
