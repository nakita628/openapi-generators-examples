import { os } from '@orpc/server'
import { type } from 'arktype'

export const getMenus = os
  .route({
    method: 'GET',
    path: '/menus',
    description: 'Returns predefined entries',
    successDescription: 'menu tree of the hub/box',
  })
  .output(
    type({
      'Label?': 'string',
      'MenuId?': 'string',
      'Pictogram?': 'string',
      'SubMenus?': type(
        type({ 'Label?': 'string', 'MenuId?': 'string', 'Pictogram?': 'string' }),
      ).array(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMenusMenuIdDocuments = os
  .route({
    method: 'POST',
    path: '/menus/{menuId}/documents',
    description: 'add a document to the target menuId',
    successStatus: 201,
    successDescription: 'Report of upload',
  })
  .input(
    type({
      menuId: type('string'),
      'Author?': type('string'),
      'Comment?': type('string'),
      'Date?': type('string'),
      File: type({ 'Content64Encoded?': 'string', 'Name?': 'string' }),
      Title: type('string'),
    }),
  )
  .output(type({ 'Report?': type({}) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
