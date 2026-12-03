import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ShuttleMappingErrorsSchema } from '../components'

const t = initTRPC.create()

export const shuttleMappingErrorsRouter = t.router({
  getShuttleMappingErrors: t.procedure
    .input(
      z.object({
        job_id: z.string(),
        marker: z.string().exactOptional(),
        limit: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().max(1000n))
          .exactOptional(),
      }),
    )
    .output(ShuttleMappingErrorsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
