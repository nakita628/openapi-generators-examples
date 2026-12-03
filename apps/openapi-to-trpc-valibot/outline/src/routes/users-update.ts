import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { PolicySchema, UserSchema } from '../components'

const t = initTRPC.create()

export const usersUpdateRouter = t.router({
  postUsersUpdate: t.procedure
    .input(
      v.partial(
        v.object({
          name: v.pipe(v.string(), v.maxCodePoints(255)),
          language: v.string(),
          avatarUrl: v.pipe(v.string(), v.url()),
          preferences: v.pipe(
            v.partial(
              v.object({
                sidebarSectionOrder: v.pipe(
                  v.array(v.picklist(['starred', 'shared', 'collections'])),
                  v.description(
                    'The order in which the top-level sections appear in the sidebar of the app UI.',
                  ),
                ),
              }),
            ),
            v.description(
              'User-level preference flags. Only the fields supplied are updated; existing values for other preferences are preserved.',
            ),
          ),
        }),
      ),
    )
    .output(v.partial(v.object({ data: UserSchema, policies: v.array(PolicySchema) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
