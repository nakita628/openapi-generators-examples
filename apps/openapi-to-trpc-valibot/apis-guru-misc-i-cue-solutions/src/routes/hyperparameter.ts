import { initTRPC, TRPCError } from '@trpc/server'
import { HyperparameterModelSchema } from '../components'

const t = initTRPC.create()

export const hyperparameterRouter = t.router({
  getHyperparameter: t.procedure.output(HyperparameterModelSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postHyperparameter: t.procedure.input(HyperparameterModelSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
