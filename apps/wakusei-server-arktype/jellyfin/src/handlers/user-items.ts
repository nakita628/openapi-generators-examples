import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  BaseItemDtoQueryResultSchema,
  BaseItemKindSchema,
  ImageTypeSchema,
  ItemFieldsSchema,
  MediaTypeSchema,
  UserItemDataDtoSchema,
} from '../components'

export const getUserItemsItemIdUserData = os
  .route({
    method: 'GET',
    path: '/UserItems/{itemId}/UserData',
    tags: ['UserData'],
    summary: 'Get Item User Data.',
    successDescription: 'return item user data.',
  })
  .input(type({ itemId: type('string.uuid'), 'userId?': type('string.uuid') }))
  .output(UserItemDataDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUserItemsItemIdUserData = os
  .route({
    method: 'POST',
    path: '/UserItems/{itemId}/UserData',
    tags: ['UserData'],
    summary: 'Update Item User Data.',
    successDescription: 'return updated user item data.',
  })
  .input(type({ itemId: type('string.uuid'), 'userId?': type('string.uuid') }))
  .output(UserItemDataDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserItemsResume = os
  .route({
    method: 'GET',
    path: '/UserItems/Resume',
    tags: ['Library'],
    summary: 'Gets items based on a query.',
    successDescription: 'Items returned.',
  })
  .input(
    type({
      'userId?': type('string.uuid'),
      'startIndex?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'searchTerm?': type('string'),
      'parentId?': type('string.uuid'),
      'fields?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(ItemFieldsSchema).array(),
      ),
      'mediaTypes?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(MediaTypeSchema).array(),
      ),
      'enableUserData?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'imageTypeLimit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'enableImageTypes?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(ImageTypeSchema).array(),
      ),
      'excludeItemTypes?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(BaseItemKindSchema).array(),
      ),
      'includeItemTypes?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(BaseItemKindSchema).array(),
      ),
      'enableTotalRecordCount?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'enableImages?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'excludeActiveSessions?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
    }),
  )
  .output(BaseItemDtoQueryResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUserItemsItemIdRating = os
  .route({
    method: 'POST',
    path: '/UserItems/{itemId}/Rating',
    tags: ['UserData'],
    summary: "Updates a user's rating for an item.",
    successDescription: 'Item rating updated.',
  })
  .input(
    type({
      itemId: type('string.uuid'),
      'userId?': type('string.uuid'),
      'likes?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(UserItemDataDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteUserItemsItemIdRating = os
  .route({
    method: 'DELETE',
    path: '/UserItems/{itemId}/Rating',
    tags: ['UserData'],
    summary: "Deletes a user's saved personal rating for an item.",
    successDescription: 'Personal rating removed.',
  })
  .input(type({ itemId: type('string.uuid'), 'userId?': type('string.uuid') }))
  .output(UserItemDataDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
