import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { BatchGetItemOutputSchema, ReturnConsumedCapacitySchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetDynamoDB20120810BatchGetItemRouter = t.router({
  postXAmzTargetDynamoDB20120810BatchGetItem: t.procedure
    .input(
      v.partial(
        v.object({
          RequestItems: v.string(),
          ReturnConsumedCapacity: ReturnConsumedCapacitySchema,
        }),
      ),
    )
    .output(BatchGetItemOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
