import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  AssociateDelegateToResourceRequestSchema,
  AssociateDelegateToResourceResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetWorkMailServiceAssociateDelegateToResourceRouter = t.router({
  postXAmzTargetWorkMailServiceAssociateDelegateToResource: t.procedure
    .input(Schema.toStandardSchemaV1(AssociateDelegateToResourceRequestSchema))
    .output(Schema.toStandardSchemaV1(AssociateDelegateToResourceResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
