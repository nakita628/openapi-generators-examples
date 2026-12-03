import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  RequestUploadCredentialsInputSchema,
  RequestUploadCredentialsOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetGameLiftRequestUploadCredentialsRouter = t.router({
  postXAmzTargetGameLiftRequestUploadCredentials: t.procedure
    .input(Schema.toStandardSchemaV1(RequestUploadCredentialsInputSchema))
    .output(Schema.toStandardSchemaV1(RequestUploadCredentialsOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
