import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { SystemSettingsResponseSchema, VarzResponseSchema } from '../components'

const t = initTRPC.create()

export const varzRouter = t.router({
  getVarz: t.procedure
    .input(
      v.object({
        show: v.optional(v.literal('conn')),
        conn_limit: v.optional(v.pipe(v.number(), v.integer()), 20),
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
    .output(VarzResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVarzSetting: t.procedure.output(SystemSettingsResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
