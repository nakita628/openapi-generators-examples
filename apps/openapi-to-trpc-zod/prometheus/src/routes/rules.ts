import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { RulesOutputBodySchema } from '../components'

const t = initTRPC.create()

export const rulesRouter = t.router({
  getRules: t.procedure
    .input(
      z.object({
        type: z.string().exactOptional(),
        'rule_name[]': z.array(z.string()).exactOptional(),
        'rule_group[]': z.array(z.string()).exactOptional(),
        'file[]': z.array(z.string()).exactOptional(),
        'match[]': z.array(z.string()).exactOptional(),
        exclude_alerts: z.string().exactOptional(),
        group_limit: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        group_next_token: z.string().exactOptional(),
      }),
    )
    .output(RulesOutputBodySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
