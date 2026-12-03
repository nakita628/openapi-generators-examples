import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ItemTypeSchema } from '../components'

const t = initTRPC.create()

export const itemTypesRouter = t.router({
  getItemTypes: t.procedure
    .input(
      z.object({
        group_id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(0n))
          .default(0n)
          .exactOptional(),
      }),
    )
    .output(z.array(ItemTypeSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
