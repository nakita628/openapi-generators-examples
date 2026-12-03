import { os } from '@orpc/server'
import * as z from 'zod'
import { As2OutgoingMessageEntitySchema } from '../components'

export const getAs2OutgoingMessages = os
  .route({
    method: 'GET',
    path: '/as2_outgoing_messages',
    tags: ['as2_outgoing_messages'],
    summary: 'List As2 Outgoing Messages',
    description: 'List As2 Outgoing Messages',
    successDescription: 'A list of As2OutgoingMessages objects.',
  })
  .input(
    z.object({
      cursor: z.string().exactOptional(),
      per_page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      sort_by: z.object({}).exactOptional(),
      filter: z.object({}).exactOptional(),
      filter_gt: z.object({}).exactOptional(),
      filter_gteq: z.object({}).exactOptional(),
      filter_like: z.object({}).exactOptional(),
      filter_lt: z.object({}).exactOptional(),
      filter_lteq: z.object({}).exactOptional(),
      as2_partner_id: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
    }),
  )
  .output(z.array(As2OutgoingMessageEntitySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
