import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { AllocationResponseSchema } from '../components'

const t = initTRPC.create()

export const allocationRouter = t.router({
  getAllocation: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          window: Schema.String,
          aggregate: Schema.optionalKey(Schema.String),
          step: Schema.optionalKey(Schema.String),
          accumulate: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AllocationResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
