import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CheckSQSRequestSchema, CheckSQSResponseSchema } from '../components'

const t = initTRPC.create()

export const checkSqsRouter = t.router({
  postCheckSqs: t.procedure
    .input(Schema.toStandardSchemaV1(CheckSQSRequestSchema))
    .output(Schema.toStandardSchemaV1(CheckSQSResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
