import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  StartAssociationsOnceRequestSchema,
  StartAssociationsOnceResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonSSMStartAssociationsOnceRouter = t.router({
  postXAmzTargetAmazonSSMStartAssociationsOnce: t.procedure
    .input(Schema.toStandardSchemaV1(StartAssociationsOnceRequestSchema))
    .output(Schema.toStandardSchemaV1(StartAssociationsOnceResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
