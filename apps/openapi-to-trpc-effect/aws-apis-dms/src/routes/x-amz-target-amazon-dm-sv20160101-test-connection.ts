import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { TestConnectionMessageSchema, TestConnectionResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonDMSv20160101TestConnectionRouter = t.router({
  postXAmzTargetAmazonDMSv20160101TestConnection: t.procedure
    .input(Schema.toStandardSchemaV1(TestConnectionMessageSchema))
    .output(Schema.toStandardSchemaV1(TestConnectionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
