import { os } from '@orpc/server'
import { type } from 'arktype'

export const getMenu = os
  .route({
    method: 'GET',
    path: '/menu/',
    tags: ['Menu'],
    description:
      'Get the menu data structure. Returns a forest like structure with the menu the user has access to',
    successDescription: 'Get menu data',
  })
  .output(
    type({
      'result?': type(
        type({
          'childs?': type(type({})).array(),
          'icon?': type('string').describe('Icon name to show for this menu item'),
          'label?': type('string').describe('Pretty name for the menu item'),
          'name?': type('string').describe('The internal menu item name, maps to permission_name'),
          'url?': type('string').describe('The URL for the menu item'),
        }),
      )
        .array()
        .describe('Menu items in a forest like data structure'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
