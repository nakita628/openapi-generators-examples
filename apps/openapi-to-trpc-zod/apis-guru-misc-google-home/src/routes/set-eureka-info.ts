import { initTRPC, TRPCError } from '@trpc/server'
import { SetEurekaInfoRequestSchema } from '../components'

const t = initTRPC.create()

export const setEurekaInfoRouter = t.router({
  postSetEurekaInfo: t.procedure.input(SetEurekaInfoRequestSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
