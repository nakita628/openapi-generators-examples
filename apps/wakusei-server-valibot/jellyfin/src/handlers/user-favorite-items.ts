import { os } from '@orpc/server'
import * as v from 'valibot'
import { UserItemDataDtoSchema } from '../components'

export const postUserFavoriteItemsItemId = os
  .route({
    method: 'POST',
    path: '/UserFavoriteItems/{itemId}',
    tags: ['UserData'],
    summary: 'Marks an item as a favorite.',
    successDescription: 'Item marked as favorite.',
  })
  .input(
    v.object({
      itemId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      userId: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
    }),
  )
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
  .input(
    v.object({
      itemId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      userId: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
    }),
  )
  .output(UserItemDataDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
