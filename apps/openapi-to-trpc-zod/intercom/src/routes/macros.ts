import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { MacroListSchema, MacroSchema } from '../components'

const t = initTRPC.create()

export const macrosRouter = t.router({
  getMacrosId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(MacroSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMacros: t.procedure
    .input(
      z.object({
        per_page: z.int().min(1).max(150).default(50).exactOptional(),
        starting_after: z.string().exactOptional(),
        updated_since: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
      }),
    )
    .output(MacroListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
