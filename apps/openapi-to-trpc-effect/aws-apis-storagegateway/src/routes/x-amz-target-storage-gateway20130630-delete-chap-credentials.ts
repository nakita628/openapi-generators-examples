import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteChapCredentialsInputSchema, DeleteChapCredentialsOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetStorageGateway20130630DeleteChapCredentialsRouter = t.router({
  postXAmzTargetStorageGateway20130630DeleteChapCredentials: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteChapCredentialsInputSchema))
    .output(Schema.toStandardSchemaV1(DeleteChapCredentialsOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
