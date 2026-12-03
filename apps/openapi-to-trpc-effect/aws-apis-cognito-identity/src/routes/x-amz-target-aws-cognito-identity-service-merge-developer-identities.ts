import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  MergeDeveloperIdentitiesInputSchema,
  MergeDeveloperIdentitiesResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSCognitoIdentityServiceMergeDeveloperIdentitiesRouter = t.router({
  postXAmzTargetAWSCognitoIdentityServiceMergeDeveloperIdentities: t.procedure
    .input(Schema.toStandardSchemaV1(MergeDeveloperIdentitiesInputSchema))
    .output(Schema.toStandardSchemaV1(MergeDeveloperIdentitiesResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
