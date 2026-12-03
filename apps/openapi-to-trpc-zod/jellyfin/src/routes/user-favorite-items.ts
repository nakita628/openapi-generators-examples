import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { UserItemDataDtoSchema } from '../components'

const t = initTRPC.create()

export const UserFavoriteItemsRouter = t.router({
  postUserFavoriteItemsItemId: t.procedure
    .input(z.object({ userId: z.uuid().exactOptional(), itemId: z.uuid() }))
    .output(UserItemDataDtoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUserFavoriteItemsItemId: t.procedure
    .input(z.object({ userId: z.uuid().exactOptional(), itemId: z.uuid() }))
    .output(UserItemDataDtoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
