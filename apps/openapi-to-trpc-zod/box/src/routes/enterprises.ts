import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { DevicePinnersSchema } from '../components'

const t = initTRPC.create()

export const enterprisesRouter = t.router({
  getEnterprisesEnterpriseIdDevicePinners: t.procedure
    .input(
      z.object({
        enterprise_id: z.string(),
        marker: z.string().exactOptional(),
        limit: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().max(1000n))
          .exactOptional(),
        direction: z.enum(['ASC', 'DESC']).exactOptional(),
      }),
    )
    .output(DevicePinnersSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
