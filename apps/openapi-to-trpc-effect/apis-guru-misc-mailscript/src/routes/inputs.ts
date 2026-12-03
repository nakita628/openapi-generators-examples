import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetAllInputsResponseSchema } from '../components'

const t = initTRPC.create()

export const inputsRouter = t.router({
  getInputs: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.optionalKey(Schema.String) })))
    .output(Schema.toStandardSchemaV1(GetAllInputsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
