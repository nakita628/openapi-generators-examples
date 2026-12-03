import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { SystemSettingsResponseSchema, VarzResponseSchema } from '../components'

const t = initTRPC.create()

export const varzRouter = t.router({
  getVarz: t.procedure
    .input(
      z.object({
        show: z.literal('conn').exactOptional(),
        conn_limit: z.int().default(20).exactOptional(),
        node_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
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
