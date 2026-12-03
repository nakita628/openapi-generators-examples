import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const anythingRouter = t.router({
  postAnythingAllParamTypesIdId2: t.procedure
    .input(
      z.object({
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        id2: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        queryParam: z.string().exactOptional(),
        queryParam2: z.string().exactOptional(),
        name: z.string().exactOptional(),
        status: z
          .enum(['available', 'pending', 'sold'])
          .meta({ description: 'An enum with available options' })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
