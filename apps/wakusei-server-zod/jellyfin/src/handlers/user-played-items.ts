import { os } from '@orpc/server'
import * as z from 'zod'
import { UserItemDataDtoSchema } from '../components'

export const postUserPlayedItemsItemId = os
  .route({
    method: 'POST',
    path: '/UserPlayedItems/{itemId}',
    tags: ['UserData'],
    summary: 'Marks an item as played for user.',
    successDescription: 'Item marked as played.',
  })
  .input(
    z.object({
      itemId: z.uuid(),
      userId: z.uuid().exactOptional(),
      datePlayed: z.iso.datetime({ offset: true }).exactOptional(),
    }),
  )
  .output(UserItemDataDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteUserPlayedItemsItemId = os
  .route({
    method: 'DELETE',
    path: '/UserPlayedItems/{itemId}',
    tags: ['UserData'],
    summary: 'Marks an item as unplayed for user.',
    successDescription: 'Item marked as unplayed.',
  })
  .input(z.object({ itemId: z.uuid(), userId: z.uuid().exactOptional() }))
  .output(UserItemDataDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
