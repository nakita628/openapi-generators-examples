import { os } from '@orpc/server'
import * as v from 'valibot'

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
    v.partial(
      v.object({
        result: v.pipe(
          v.array(
            v.partial(
              v.object({
                childs: v.array(v.object({})),
                icon: v.pipe(v.string(), v.description('Icon name to show for this menu item')),
                label: v.pipe(v.string(), v.description('Pretty name for the menu item')),
                name: v.pipe(
                  v.string(),
                  v.description('The internal menu item name, maps to permission_name'),
                ),
                url: v.pipe(v.string(), v.description('The URL for the menu item')),
              }),
            ),
          ),
          v.description('Menu items in a forest like data structure'),
        ),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
