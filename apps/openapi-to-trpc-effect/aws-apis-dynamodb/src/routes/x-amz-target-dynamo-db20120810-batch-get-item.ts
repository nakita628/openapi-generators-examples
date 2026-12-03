import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { BatchGetItemOutputSchema, ReturnConsumedCapacitySchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetDynamoDB20120810BatchGetItemRouter = t.router({
  postXAmzTargetDynamoDB20120810BatchGetItem: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          RequestItems: Schema.optionalKey(Schema.String),
          ReturnConsumedCapacity: Schema.optionalKey(ReturnConsumedCapacitySchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BatchGetItemOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
