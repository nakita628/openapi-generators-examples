import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { CheckContactRequestBodySchema, CheckContactSchema } from '../components'

const t = initTRPC.create()

export const whatsappContactsRouter = t.router({
  postWhatsappContacts: t.procedure
    .input(CheckContactRequestBodySchema)
    .output(v.partial(v.object({ data: v.array(CheckContactSchema) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
