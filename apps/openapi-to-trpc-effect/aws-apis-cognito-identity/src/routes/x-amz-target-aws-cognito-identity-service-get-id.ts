import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetIdInputSchema, GetIdResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSCognitoIdentityServiceGetIdRouter = t.router({
  postXAmzTargetAWSCognitoIdentityServiceGetId: t.procedure
    .input(Schema.toStandardSchemaV1(GetIdInputSchema))
    .output(Schema.toStandardSchemaV1(GetIdResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
