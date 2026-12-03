import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
    .input(v.object({ itemId: v.pipe(v.number(), v.integer()) }))
    .output(AvatarReadSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
