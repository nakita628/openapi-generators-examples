import { initTRPC, TRPCError } from '@trpc/server'
import { CheckOplSyntaxResultSchema } from '../components'

const t = initTRPC.create()

export const oplRouter = t.router({
  postOplSyntaxCheck: t.procedure.output(CheckOplSyntaxResultSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
