import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const getareacodeRouter = t.router({
  getGetareacode: t.procedure
    .input(z.object({ license: z.string(), areacode: z.string() }))
    .output(
      z.object({
        Abbreviation: z.string().exactOptional(),
        AreaCode: z.string().exactOptional(),
        Code: z.string().exactOptional(),
        Credits: z.string().exactOptional(),
        Locale: z.string().exactOptional(),
        PrimaryCity: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
