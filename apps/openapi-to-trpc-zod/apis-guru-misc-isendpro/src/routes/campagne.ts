import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const campagneRouter = t.router({
  getCampagne: t.procedure
    .input(
      z.object({
        keyid: z.string(),
        rapportCampagne: z.literal('1'),
        date_deb: z.string(),
        date_fin: z.string(),
      }),
    )
    .output(z.file())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
