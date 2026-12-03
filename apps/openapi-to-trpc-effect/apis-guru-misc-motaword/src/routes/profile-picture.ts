import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { OperationStatusSchema, ProfilePictureUploadSchema } from '../components'

const t = initTRPC.create()

export const profilePictureRouter = t.router({
  postProfilePicture: t.procedure
    .input(Schema.toStandardSchemaV1(ProfilePictureUploadSchema))
    .output(Schema.toStandardSchemaV1(OperationStatusSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
