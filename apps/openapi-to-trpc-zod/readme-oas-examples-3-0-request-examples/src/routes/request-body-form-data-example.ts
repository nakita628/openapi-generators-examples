import { initTRPC, TRPCError } from '@trpc/server'
import { TokenSchema } from '../components'

const t = initTRPC.create()

export const requestBodyFormDataExampleRouter = t.router({
  postRequestBodyFormDataExample: t.procedure.output(TokenSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
