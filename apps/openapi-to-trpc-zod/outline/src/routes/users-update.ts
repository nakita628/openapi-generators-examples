import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { PolicySchema, UserSchema } from '../components'

const t = initTRPC.create()

export const usersUpdateRouter = t.router({
  postUsersUpdate: t.procedure
    .input(
      z.object({
        name: z.string().max(255).exactOptional(),
        language: z.string().exactOptional(),
        avatarUrl: z.url().exactOptional(),
        preferences: z
          .object({
            sidebarSectionOrder: z
              .array(z.enum(['starred', 'shared', 'collections']))
              .meta({
                description:
                  'The order in which the top-level sections appear in the sidebar of the app UI.',
              })
              .exactOptional(),
          })
          .meta({
            description:
              'User-level preference flags. Only the fields supplied are updated; existing values for other preferences are preserved.',
          })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        data: UserSchema.exactOptional(),
        policies: z.array(PolicySchema).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
