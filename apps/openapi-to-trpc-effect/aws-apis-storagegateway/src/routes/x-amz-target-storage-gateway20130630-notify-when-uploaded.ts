import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { NotifyWhenUploadedInputSchema, NotifyWhenUploadedOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetStorageGateway20130630NotifyWhenUploadedRouter = t.router({
  postXAmzTargetStorageGateway20130630NotifyWhenUploaded: t.procedure
    .input(Schema.toStandardSchemaV1(NotifyWhenUploadedInputSchema))
    .output(Schema.toStandardSchemaV1(NotifyWhenUploadedOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
