import { os } from '@orpc/server'
import * as z from 'zod'
import { As2IncomingMessageEntitySchema } from '../components'

export const getAs2IncomingMessages = os
  .route({
    method: 'GET',
    path: '/as2_incoming_messages',
    tags: ['as2_incoming_messages'],
    summary: 'List As2 Incoming Messages',
    description: 'List As2 Incoming Messages',
    successDescription: 'A list of As2IncomingMessages objects.',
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
  .output(z.array(As2IncomingMessageEntitySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
