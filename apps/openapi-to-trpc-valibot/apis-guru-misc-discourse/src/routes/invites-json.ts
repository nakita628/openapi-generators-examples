import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const invitesJsonRouter = t.router({
  postInvitesJson: t.procedure
    .input(
      v.object({
        custom_message: v.optional(
          v.pipe(v.string(), v.description('optional, for email invites')),
        ),
        email: v.optional(
          v.pipe(
            v.string(),
            v.description('required for email invites only'),
            v.metadata({ examples: ['not-a-user-yet@example.com'] }),
          ),
        ),
        expires_at: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'optional, if not supplied, the invite_expiry_days site\nsetting is used',
            ),
          ),
        ),
        group_id: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('optional, either this or `group_names`'),
          ),
        ),
        group_names: v.optional(
          v.pipe(v.string(), v.description('optional, either this or `group_id`')),
        ),
        max_redemptions_allowed: v.pipe(
          v.optional(v.pipe(v.number(), v.integer()), 1),
          v.description('optional, for link invites'),
          v.metadata({ examples: [5] }),
        ),
        skip_email: v.optional(v.boolean(), false),
        topic_id: v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .output(
      v.partial(
        v.object({
          created_at: v.pipe(v.string(), v.metadata({ examples: ['2021-01-01T12:00:00.000Z'] })),
          custom_message: v.pipe(
            v.nullable(v.string()),
            v.metadata({ examples: ['Hello world!'] }),
          ),
          email: v.pipe(v.string(), v.metadata({ examples: ['not-a-user-yet@example.com'] })),
          emailed: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
          expired: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
          expires_at: v.pipe(v.string(), v.metadata({ examples: ['2021-02-01T12:00:00.000Z'] })),
          groups: v.pipe(v.array(v.any()), v.metadata({ examples: [[]] })),
          id: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [42] })),
          link: v.pipe(
            v.string(),
            v.metadata({
              examples: ['http://example.com/invites/9045fd767efe201ca60c6658bcf14158'],
            }),
          ),
          topics: v.pipe(v.array(v.any()), v.metadata({ examples: [[]] })),
          updated_at: v.pipe(v.string(), v.metadata({ examples: ['2021-01-01T12:00:00.000Z'] })),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
