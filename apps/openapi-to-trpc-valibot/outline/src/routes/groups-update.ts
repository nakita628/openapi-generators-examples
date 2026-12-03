import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { GroupSchema, PolicySchema } from '../components'

const t = initTRPC.create()

export const groupsUpdateRouter = t.router({
  postGroupsUpdate: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        name: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(255)),
          v.metadata({ examples: ['Designers'] }),
        ),
        icon: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('An icon or emoji to use as the group icon.'),
          ),
        ),
        color: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.regex(/^#[0-9A-Fa-f]{6}$/))),
            v.description('The color of the group icon in hex format.'),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ data: GroupSchema, policies: v.array(PolicySchema) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
