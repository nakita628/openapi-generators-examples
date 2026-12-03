import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { AuthSchema } from '../components'

const t = initTRPC.create()

export const authInfoRouter = t.router({
  postAuthInfo: t.procedure.output(v.partial(v.object({ data: AuthSchema }))).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
