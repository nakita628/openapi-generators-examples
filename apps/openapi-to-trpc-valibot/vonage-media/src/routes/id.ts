import { initTRPC, TRPCError } from '@trpc/server'
import { MediaSchema } from '../components'

const t = initTRPC.create()

export const idRouter = t.router({
  deleteId: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getIdInfo: t.procedure.output(MediaSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putIdInfo: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
