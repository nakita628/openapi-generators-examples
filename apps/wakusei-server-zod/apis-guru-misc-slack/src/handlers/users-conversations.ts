import { os } from '@orpc/server'
import * as z from 'zod'
import { DefsOkTrueSchema, ObjsConversationSchema } from '../components'

export const getUsersConversations = os
  .route({
    method: 'GET',
    path: '/users.conversations',
    tags: ['users'],
    description: 'List conversations the calling user may access.',
    successDescription:
      'Typical success response with only public channels. Note how `num_members` and `is_member` are not returned like typical `conversations` objects.',
  })
  .input(
    z.object({
      token: z.string().exactOptional(),
      user: z.string().exactOptional(),
      types: z.string().exactOptional(),
      exclude_archived: z.stringbool().exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      cursor: z.string().exactOptional(),
    }),
  )
  .output(
    z
      .looseObject({
        channels: z.array(ObjsConversationSchema).refine((val) => new Set(val).size === val.length),
        ok: DefsOkTrueSchema,
        response_metadata: z.strictObject({ next_cursor: z.string() }).exactOptional(),
      })
      .meta({
        description:
          'Schema for successful response from users.conversations method. Returned conversation objects do not include `num_members` or `is_member`',
      }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
