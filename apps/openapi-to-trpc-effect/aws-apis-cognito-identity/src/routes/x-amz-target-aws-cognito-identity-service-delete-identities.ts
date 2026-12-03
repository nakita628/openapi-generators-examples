import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteIdentitiesInputSchema, DeleteIdentitiesResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSCognitoIdentityServiceDeleteIdentitiesRouter = t.router({
  postXAmzTargetAWSCognitoIdentityServiceDeleteIdentities: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteIdentitiesInputSchema))
    .output(Schema.toStandardSchemaV1(DeleteIdentitiesResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
