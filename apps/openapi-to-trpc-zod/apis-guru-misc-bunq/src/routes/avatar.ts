import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { AvatarCreateSchema, AvatarReadSchema, AvatarSchema } from '../components'

const t = initTRPC.create()

export const avatarRouter = t.router({
  postAvatar: t.procedure
    .input(AvatarSchema)
    .output(AvatarCreateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAvatarItemId: t.procedure
    .input(z.object({ itemId: z.int() }))
    .output(AvatarReadSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
