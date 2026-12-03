import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { StartQueryRequestSchema, StartQueryResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetLogs20140328StartQueryRouter = t.router({
  postXAmzTargetLogs20140328StartQuery: t.procedure
    .input(Schema.toStandardSchemaV1(StartQueryRequestSchema))
    .output(Schema.toStandardSchemaV1(StartQueryResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
