import { initTRPC, TRPCError } from '@trpc/server'
import {
  MergeDeveloperIdentitiesInputSchema,
  MergeDeveloperIdentitiesResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSCognitoIdentityServiceMergeDeveloperIdentitiesRouter = t.router({
  postXAmzTargetAWSCognitoIdentityServiceMergeDeveloperIdentities: t.procedure
    .input(MergeDeveloperIdentitiesInputSchema)
    .output(MergeDeveloperIdentitiesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
