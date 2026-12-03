import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ListCustomRoutingAcceleratorsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetGlobalAcceleratorV20180706ListCustomRoutingAcceleratorsRouter = t.router({
  postXAmzTargetGlobalAcceleratorV20180706ListCustomRoutingAccelerators: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          MaxResults: Schema.optionalKey(Schema.String),
          NextToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListCustomRoutingAcceleratorsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
