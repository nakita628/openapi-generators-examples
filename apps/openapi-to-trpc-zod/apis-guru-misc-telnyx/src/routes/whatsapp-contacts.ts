import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { CheckContactRequestBodySchema, CheckContactSchema } from '../components'

const t = initTRPC.create()

export const whatsappContactsRouter = t.router({
  postWhatsappContacts: t.procedure
    .input(CheckContactRequestBodySchema)
    .output(z.object({ data: z.array(CheckContactSchema).exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
