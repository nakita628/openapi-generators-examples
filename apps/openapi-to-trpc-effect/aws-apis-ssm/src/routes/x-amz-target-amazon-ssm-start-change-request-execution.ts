import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  StartChangeRequestExecutionRequestSchema,
  StartChangeRequestExecutionResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonSSMStartChangeRequestExecutionRouter = t.router({
  postXAmzTargetAmazonSSMStartChangeRequestExecution: t.procedure
    .input(Schema.toStandardSchemaV1(StartChangeRequestExecutionRequestSchema))
    .output(Schema.toStandardSchemaV1(StartChangeRequestExecutionResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
