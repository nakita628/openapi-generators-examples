import { os } from '@orpc/server'
import { type } from 'arktype'
import { UserItemDataDtoSchema } from '../components'

export const postUserFavoriteItemsItemId = os
  .route({
    method: 'POST',
    path: '/UserFavoriteItems/{itemId}',
    tags: ['UserData'],
    summary: 'Marks an item as a favorite.',
    successDescription: 'Item marked as favorite.',
  })
  .input(type({ itemId: type('string.uuid'), 'userId?': type('string.uuid') }))
  .output(UserItemDataDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteUserFavoriteItemsItemId = os
  .route({
    method: 'DELETE',
    path: '/UserFavoriteItems/{itemId}',
    tags: ['UserData'],
    summary: 'Unmarks item as a favorite.',
    successDescription: 'Item unmarked as favorite.',
  })
  .input(type({ itemId: type('string.uuid'), 'userId?': type('string.uuid') }))
  .output(UserItemDataDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
