import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteConnectionMessageSchema, DeleteConnectionResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonDMSv20160101DeleteConnectionRouter = t.router({
  postXAmzTargetAmazonDMSv20160101DeleteConnection: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteConnectionMessageSchema))
    .output(Schema.toStandardSchemaV1(DeleteConnectionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
