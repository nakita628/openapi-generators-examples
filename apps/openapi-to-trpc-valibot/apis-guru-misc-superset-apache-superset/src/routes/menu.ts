import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const menuRouter = t.router({
  getMenu: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
