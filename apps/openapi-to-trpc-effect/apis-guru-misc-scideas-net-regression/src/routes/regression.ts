import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { InlineResponse200Schema, RegressionApiBodySchema } from '../components'

const t = initTRPC.create()

export const regressionRouter = t.router({
  postRegressionApi: t.procedure
    .input(Schema.toStandardSchemaV1(RegressionApiBodySchema))
    .output(Schema.toStandardSchemaV1(InlineResponse200Schema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
