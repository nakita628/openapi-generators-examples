import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const invitesJsonRouter = t.router({
  postInvitesJson: t.procedure
    .input(
      z.strictObject({
        email: z
          .string()
          .meta({
            description: 'required for email invites only',
            examples: ['not-a-user-yet@example.com'],
          })
          .exactOptional(),
        skip_email: z.boolean().default(false).exactOptional(),
        custom_message: z
          .string()
          .meta({ description: 'optional, for email invites' })
          .exactOptional(),
        max_redemptions_allowed: z
          .int()
          .default(1)
          .meta({ description: 'optional, for link invites', examples: [5] })
          .exactOptional(),
        topic_id: z.int().exactOptional(),
        group_ids: z
          .string()
          .meta({
            description:
              'Optional, either this or `group_names`. Comma separated\nlist for multiple ids.',
            examples: ['42,43'],
          })
          .exactOptional(),
        group_names: z
          .string()
          .meta({
            description:
              'Optional, either this or `group_ids`. Comma separated\nlist for multiple names.',
            examples: ['foo,bar'],
          })
          .exactOptional(),
        expires_at: z
          .string()
          .meta({
            description: 'optional, if not supplied, the invite_expiry_days site\nsetting is used',
          })
          .exactOptional(),
      }),
    )
    .output(
      z.strictObject({
        id: z.int().meta({ examples: [42] }),
        invite_key: z.string(),
        link: z
          .string()
          .meta({ examples: ['http://example.com/invites/9045fd767efe201ca60c6658bcf14158'] }),
        description: z.string().nullable(),
        email: z.string().meta({ examples: ['not-a-user-yet@example.com'] }),
        domain: z.string().nullable(),
        emailed: z.boolean().meta({ examples: [false] }),
        can_delete_invite: z.boolean(),
        custom_message: z
          .string()
          .nullable()
          .meta({ examples: ['Hello world!'] }),
        created_at: z.string().meta({ examples: ['2021-01-01T12:00:00.000Z'] }),
        updated_at: z.string().meta({ examples: ['2021-01-01T12:00:00.000Z'] }),
        expires_at: z.string().meta({ examples: ['2021-02-01T12:00:00.000Z'] }),
        expired: z.boolean().meta({ examples: [false] }),
        grants_admin: z.boolean().meta({ examples: [false] }),
        grants_moderator: z.boolean().meta({ examples: [false] }),
        topics: z.array(z.object({})).meta({ examples: [[]] }),
        groups: z.array(z.object({})).meta({ examples: [[]] }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
