import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      itemId: type('string.uuid'),
      'userId?': type('string.uuid'),
      'datePlayed?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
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
  .input(type({ itemId: type('string.uuid'), 'userId?': type('string.uuid') }))
  .output(UserItemDataDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
