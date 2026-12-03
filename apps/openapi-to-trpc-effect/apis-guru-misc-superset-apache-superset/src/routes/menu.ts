import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const menuRouter = t.router({
  getMenu: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          result: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                childs: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
                icon: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Icon name to show for this menu item' }),
                ),
                label: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Pretty name for the menu item' }),
                ),
                name: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'The internal menu item name, maps to permission_name',
                  }),
                ),
                url: Schema.optionalKey(
                  Schema.String.annotate({ description: 'The URL for the menu item' }),
                ),
              }),
            ).annotate({ description: 'Menu items in a forest like data structure' }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
