import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const getglobalnumberinfoRouter = t.router({
  getGetglobalnumberinfo: t.procedure
    .input(z.object({ license: z.string(), intlnumber: z.string() }))
    .output(
      z.object({
        Code: z.string().exactOptional(),
        Country: z.string().exactOptional(),
        Credits: z.string().exactOptional(),
        Language2: z.string().exactOptional(),
        Language3: z.string().exactOptional(),
        Mobile: z.string().exactOptional(),
        PrimaryCity: z.string().exactOptional(),
        PrimaryLanguage: z.string().exactOptional(),
        Region: z.string().exactOptional(),
        Wealth: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
