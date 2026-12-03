import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { WAAccountResponseSchema } from '../components'

const t = initTRPC.create()

export const whatsappRouter = t.router({
  getWhatsappExternalId: t.procedure
    .input(v.object({ external_id: v.string() }))
    .output(WAAccountResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
