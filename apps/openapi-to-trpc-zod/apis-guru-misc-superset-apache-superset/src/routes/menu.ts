import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const menuRouter = t.router({
  getMenu: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
