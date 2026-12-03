import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { AuthenticationOptionsSchema } from '../components'

const t = initTRPC.create()

export const authenticationOptionsRouter = t.router({
  getAuthenticationOptions: t.procedure.output(v.array(AuthenticationOptionsSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putAuthenticationOptions: t.procedure
    .input(AuthenticationOptionsSchema)
    .output(AuthenticationOptionsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
