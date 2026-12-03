import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ShuttleDiscoveredSubjectsSchema } from '../components'

const t = initTRPC.create()

export const shuttleDiscoveredSubjectsRouter = t.router({
  getShuttleDiscoveredSubjects: t.procedure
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
    .output(ShuttleDiscoveredSubjectsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
