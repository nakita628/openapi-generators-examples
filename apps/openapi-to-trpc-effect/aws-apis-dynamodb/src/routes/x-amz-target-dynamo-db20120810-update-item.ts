import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { UpdateItemInputSchema, UpdateItemOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetDynamoDB20120810UpdateItemRouter = t.router({
  postXAmzTargetDynamoDB20120810UpdateItem: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateItemInputSchema))
    .output(Schema.toStandardSchemaV1(UpdateItemOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
