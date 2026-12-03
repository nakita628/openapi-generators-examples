import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetLogGroupFieldsRequestSchema, GetLogGroupFieldsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetLogs20140328GetLogGroupFieldsRouter = t.router({
  postXAmzTargetLogs20140328GetLogGroupFields: t.procedure
    .input(Schema.toStandardSchemaV1(GetLogGroupFieldsRequestSchema))
    .output(Schema.toStandardSchemaV1(GetLogGroupFieldsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
