import { initTRPC, TRPCError } from '@trpc/server'
import { OperationStatusSchema, ProfilePictureUploadSchema } from '../components'

const t = initTRPC.create()

export const profilePictureRouter = t.router({
  postProfilePicture: t.procedure
    .input(ProfilePictureUploadSchema)
    .output(OperationStatusSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
