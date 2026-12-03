import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ListIdentitiesInputSchema, ListIdentitiesResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSCognitoIdentityServiceListIdentitiesRouter = t.router({
  postXAmzTargetAWSCognitoIdentityServiceListIdentities: t.procedure
    .input(Schema.toStandardSchemaV1(ListIdentitiesInputSchema))
    .output(Schema.toStandardSchemaV1(ListIdentitiesResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
