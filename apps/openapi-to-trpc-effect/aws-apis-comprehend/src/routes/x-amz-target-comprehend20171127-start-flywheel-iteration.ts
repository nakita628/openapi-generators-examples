import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  StartFlywheelIterationRequestSchema,
  StartFlywheelIterationResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetComprehend20171127StartFlywheelIterationRouter = t.router({
  postXAmzTargetComprehend20171127StartFlywheelIteration: t.procedure
    .input(Schema.toStandardSchemaV1(StartFlywheelIterationRequestSchema))
    .output(Schema.toStandardSchemaV1(StartFlywheelIterationResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
