import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { RulesOutputBodySchema } from '../components'

const t = initTRPC.create()

export const rulesRouter = t.router({
  getRules: t.procedure
    .input(
      v.partial(
        v.object({
          type: v.string(),
          'rule_name[]': v.array(v.string()),
          'rule_group[]': v.array(v.string()),
          'file[]': v.array(v.string()),
          'match[]': v.array(v.string()),
          exclude_alerts: v.string(),
          group_limit: v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          group_next_token: v.string(),
        }),
      ),
    )
    .output(RulesOutputBodySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
