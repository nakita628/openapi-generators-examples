import { os } from '@orpc/server'
import * as z from 'zod'
import { DefsOkTrueSchema, ObjsConversationSchema } from '../components'

export const getConversationsList = os
  .route({
    method: 'GET',
    path: '/conversations.list',
    tags: ['conversations'],
    description: 'Lists all channels in a Slack team.',
    successDescription: 'Typical success response with only public channels',
  })
  .input(
    z.object({
      token: z.string().exactOptional(),
      exclude_archived: z.stringbool().exactOptional(),
      types: z.string().exactOptional(),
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
      .strictObject({
        channels: z.array(ObjsConversationSchema).refine((val) => new Set(val).size === val.length),
        ok: DefsOkTrueSchema,
        response_metadata: z.strictObject({ next_cursor: z.string() }).exactOptional(),
      })
      .meta({ description: 'Schema for successful response from conversations.list method' }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
