import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { HyperparameterModelSchema } from '../components'

const t = initTRPC.create()

export const hyperparameterRouter = t.router({
  getHyperparameter: t.procedure
    .output(Schema.toStandardSchemaV1(HyperparameterModelSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postHyperparameter: t.procedure
    .input(Schema.toStandardSchemaV1(HyperparameterModelSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
