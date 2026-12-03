import { initTRPC, TRPCError } from '@trpc/server'
import { MmeSchema } from '../components'

const t = initTRPC.create()

export const mmeRouter = t.router({
  postMmeDisease: t.procedure.input(MmeSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postMmeFly: t.procedure.input(MmeSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postMmeMouse: t.procedure.input(MmeSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postMmeNematode: t.procedure.input(MmeSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postMmeZebrafish: t.procedure.input(MmeSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
