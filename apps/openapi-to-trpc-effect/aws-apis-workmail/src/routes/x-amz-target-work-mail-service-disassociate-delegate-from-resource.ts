import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DisassociateDelegateFromResourceRequestSchema,
  DisassociateDelegateFromResourceResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetWorkMailServiceDisassociateDelegateFromResourceRouter = t.router({
  postXAmzTargetWorkMailServiceDisassociateDelegateFromResource: t.procedure
    .input(Schema.toStandardSchemaV1(DisassociateDelegateFromResourceRequestSchema))
    .output(Schema.toStandardSchemaV1(DisassociateDelegateFromResourceResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
