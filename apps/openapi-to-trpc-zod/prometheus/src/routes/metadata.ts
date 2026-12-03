import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { MetadataOutputBodySchema } from '../components'

const t = initTRPC.create()

export const metadataRouter = t.router({
  getMetadata: t.procedure
    .input(
      z.object({
        limit: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        limit_per_metric: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        metric: z.string().exactOptional(),
      }),
    )
    .output(MetadataOutputBodySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
