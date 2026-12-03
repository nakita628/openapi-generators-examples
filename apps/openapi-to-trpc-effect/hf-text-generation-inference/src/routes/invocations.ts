import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { SagemakerRequestSchema, SagemakerResponseSchema } from '../components'

const t = initTRPC.create()

export const invocationsRouter = t.router({
  postInvocations: t.procedure
    .input(Schema.toStandardSchemaV1(SagemakerRequestSchema))
    .output(Schema.toStandardSchemaV1(SagemakerResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
