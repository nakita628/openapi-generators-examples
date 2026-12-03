import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ApiCoreResponsesEntitiesResponseApiCoreDtoClickStreamHitSchema } from '../components'

const t = initTRPC.create()

export const clickstreamRouter = t.router({
  getClickstream: t.procedure
    .input(
      z.object({
        group: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        datapoint: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        conversion: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        pageSize: z.int32().default(50).exactOptional(),
        filter: z.enum(['', 'spiders', 'uniques', 'nonuniques', 'conversions']).exactOptional(),
      }),
    )
    .output(ApiCoreResponsesEntitiesResponseApiCoreDtoClickStreamHitSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
