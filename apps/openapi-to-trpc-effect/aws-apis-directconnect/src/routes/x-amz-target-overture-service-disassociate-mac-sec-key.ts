import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DisassociateMacSecKeyRequestSchema,
  DisassociateMacSecKeyResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetOvertureServiceDisassociateMacSecKeyRouter = t.router({
  postXAmzTargetOvertureServiceDisassociateMacSecKey: t.procedure
    .input(Schema.toStandardSchemaV1(DisassociateMacSecKeyRequestSchema))
    .output(Schema.toStandardSchemaV1(DisassociateMacSecKeyResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
