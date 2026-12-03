import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { EndpointEnumSchema, GetLastChanges200ResponseSchema } from '../components'

const t = initTRPC.create()

export const lastChangeRouter = t.router({
  getLastChangeEndpoint: t.procedure
    .input(
      z.object({
        endpoint: EndpointEnumSchema,
        start_date: z.string().exactOptional(),
        symbol: z.string().exactOptional(),
        exchange: z.string().exactOptional(),
        mic_code: z.string().exactOptional(),
        country: z.string().exactOptional(),
        page: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .default(1n)
          .exactOptional(),
        outputsize: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .default(30n)
          .exactOptional(),
      }),
    )
    .output(GetLastChanges200ResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
