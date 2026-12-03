import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DescribeBatchLoadTaskRequestSchema,
  DescribeBatchLoadTaskResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetTimestream20181101DescribeBatchLoadTaskRouter = t.router({
  postXAmzTargetTimestream20181101DescribeBatchLoadTask: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeBatchLoadTaskRequestSchema))
    .output(Schema.toStandardSchemaV1(DescribeBatchLoadTaskResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
