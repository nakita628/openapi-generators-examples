import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { PutItemInputSchema, PutItemOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetDynamoDB20120810PutItemRouter = t.router({
  postXAmzTargetDynamoDB20120810PutItem: t.procedure
    .input(Schema.toStandardSchemaV1(PutItemInputSchema))
    .output(Schema.toStandardSchemaV1(PutItemOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
