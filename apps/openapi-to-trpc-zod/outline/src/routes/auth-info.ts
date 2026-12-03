import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { AuthSchema } from '../components'

const t = initTRPC.create()

export const authInfoRouter = t.router({
  postAuthInfo: t.procedure.output(z.object({ data: AuthSchema.exactOptional() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
