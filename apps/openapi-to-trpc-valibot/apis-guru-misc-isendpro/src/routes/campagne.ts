import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const campagneRouter = t.router({
  getCampagne: t.procedure
    .input(
      v.object({
        keyid: v.string(),
        rapportCampagne: v.literal('1'),
        date_deb: v.string(),
        date_fin: v.string(),
      }),
    )
    .output(v.file())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
