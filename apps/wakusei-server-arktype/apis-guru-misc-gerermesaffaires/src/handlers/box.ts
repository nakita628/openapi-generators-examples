import { os } from '@orpc/server'
import { type } from 'arktype'

export const getBoxMenus = os
  .route({
    method: 'GET',
    path: '/box/menus',
    description: 'Returns predefined folders and workbooks of the Box for all the spaces',
    successDescription: 'menus tree of the hub/box',
  })
  .output(
    type({
      'Menus?': type(type({ 'Class?': 'string', 'Id?': 'string', 'Name?': 'string' })).array(),
      'SpaceId?': 'string',
      'SpaceName?': 'string',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
