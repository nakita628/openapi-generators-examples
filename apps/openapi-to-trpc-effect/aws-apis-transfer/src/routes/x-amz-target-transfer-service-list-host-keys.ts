import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ListHostKeysRequestSchema, ListHostKeysResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetTransferServiceListHostKeysRouter = t.router({
  postXAmzTargetTransferServiceListHostKeys: t.procedure
    .input(Schema.toStandardSchemaV1(ListHostKeysRequestSchema))
    .output(Schema.toStandardSchemaV1(ListHostKeysResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
