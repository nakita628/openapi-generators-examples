import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { UserItemDataDtoSchema } from '../components'

const t = initTRPC.create()

export const UserPlayedItemsRouter = t.router({
  postUserPlayedItemsItemId: t.procedure
    .input(
      z.object({
        userId: z.uuid().exactOptional(),
        itemId: z.uuid(),
        datePlayed: z.iso.datetime({ offset: true }).exactOptional(),
      }),
    )
    .output(UserItemDataDtoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUserPlayedItemsItemId: t.procedure
    .input(z.object({ userId: z.uuid().exactOptional(), itemId: z.uuid() }))
    .output(UserItemDataDtoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
