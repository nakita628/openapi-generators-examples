import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { GroupSchema, PolicySchema } from '../components'

const t = initTRPC.create()

export const groupsCreateRouter = t.router({
  postGroupsCreate: t.procedure
    .input(
      v.object({
        name: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(255)),
          v.metadata({ examples: ['Designers'] }),
        ),
        description: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.maxCodePoints(2000))),
            v.description('A short description of the group.'),
          ),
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
