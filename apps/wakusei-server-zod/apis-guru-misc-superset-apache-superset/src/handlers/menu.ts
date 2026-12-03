import { os } from '@orpc/server'
import * as z from 'zod'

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
    z.object({
      result: z
        .array(
          z.object({
            childs: z.array(z.object({})).exactOptional(),
            icon: z
              .string()
              .meta({ description: 'Icon name to show for this menu item' })
              .exactOptional(),
            label: z
              .string()
              .meta({ description: 'Pretty name for the menu item' })
              .exactOptional(),
            name: z
              .string()
              .meta({ description: 'The internal menu item name, maps to permission_name' })
              .exactOptional(),
            url: z.string().meta({ description: 'The URL for the menu item' }).exactOptional(),
          }),
        )
        .meta({ description: 'Menu items in a forest like data structure' })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
