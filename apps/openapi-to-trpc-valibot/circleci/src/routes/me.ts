import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const meRouter = t.router({
  getMe: t.procedure
    .output(
      v.object({
        avatar_url: v.pipe(v.string(), v.description("URL to the user's avatar on the VCS")),
        id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('The unique ID of the user.'),
        ),
        login: v.pipe(v.string(), v.description('The login information for the user on the VCS.')),
        name: v.pipe(v.string(), v.description('The name of the user.')),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMeCollaborations: t.procedure
    .output(
      v.array(
        v.object({
          id: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description('The UUID of the organization'),
          ),
          'vcs-type': v.pipe(v.string(), v.description('The VCS provider')),
          name: v.pipe(v.string(), v.description('The name of the organization')),
          avatar_url: v.pipe(v.string(), v.description("URL to the user's avatar on the VCS")),
          slug: v.pipe(v.string(), v.description('The slug of the organization')),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
