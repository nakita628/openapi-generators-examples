import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ListWorkerBlocksResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetMTurkRequesterServiceV20170117ListWorkerBlocksRouter = t.router({
  postXAmzTargetMTurkRequesterServiceV20170117ListWorkerBlocks: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          MaxResults: Schema.optionalKey(Schema.String),
          NextToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListWorkerBlocksResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
