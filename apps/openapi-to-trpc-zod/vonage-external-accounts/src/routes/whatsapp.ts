import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { WAAccountResponseSchema } from '../components'

const t = initTRPC.create()

export const whatsappRouter = t.router({
  getWhatsappExternalId: t.procedure
    .input(z.object({ external_id: z.string() }))
    .output(WAAccountResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
