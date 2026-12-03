import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { UpdateChapCredentialsInputSchema, UpdateChapCredentialsOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetStorageGateway20130630UpdateChapCredentialsRouter = t.router({
  postXAmzTargetStorageGateway20130630UpdateChapCredentials: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateChapCredentialsInputSchema))
    .output(Schema.toStandardSchemaV1(UpdateChapCredentialsOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
