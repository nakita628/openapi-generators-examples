import { initTRPC, TRPCError } from '@trpc/server'
import { AllRequestTypesExampleSchema } from '../components'

const t = initTRPC.create()

export const requestRouter = t.router({
  postRequest: t.procedure.input(AllRequestTypesExampleSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
