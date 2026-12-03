import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { PromoteResourceShareCreatedFromPolicyResponseSchema } from '../components'

const t = initTRPC.create()

export const promoteresourcesharecreatedfrompolicyResourceShareArnRouter = t.router({
  postPromoteresourcesharecreatedfrompolicyResourceShareArn: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ resourceShareArn: Schema.String })))
    .output(Schema.toStandardSchemaV1(PromoteResourceShareCreatedFromPolicyResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
