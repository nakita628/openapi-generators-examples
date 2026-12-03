import { os } from '@orpc/server'
import * as z from 'zod'
import {
  CardDisputeListSchema,
  CardDisputeSchema,
  CreateACardDisputeParametersSchema,
} from '../components'

export const getCardDisputes = os
  .route({
    method: 'GET',
    path: '/card_disputes',
    summary: 'List Card Disputes',
    successDescription: 'Card Dispute List',
  })
  .input(
    z.object({
      cursor: z
        .string()
        .meta({ description: 'Return the page of entries after this one.' })
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        )
        .meta({
          description:
            'Limit the size of the list that is returned. The default (and maximum) is 100 objects.',
        })
        .exactOptional(),
      'created_at.after': z.iso
        .datetime({ offset: true })
        .meta({
          description:
            'Return results after this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
        })
        .exactOptional(),
      'created_at.before': z.iso
        .datetime({ offset: true })
        .meta({
          description:
            'Return results before this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
        })
        .exactOptional(),
      'created_at.on_or_after': z.iso
        .datetime({ offset: true })
        .meta({
          description:
            'Return results on or after this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
        })
        .exactOptional(),
      'created_at.on_or_before': z.iso
        .datetime({ offset: true })
        .meta({
          description:
            'Return results on or before this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
        })
        .exactOptional(),
      'status.in': z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.enum(['pending_reviewing', 'accepted', 'rejected'])),
        )
        .meta({
          description:
            'Return results whose value is in the provided list. For GET requests, this should be encoded as a comma-delimited string, such as `?in=one,two,three`.',
        })
        .exactOptional(),
    }),
  )
  .output(CardDisputeListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCardDisputes = os
  .route({
    method: 'POST',
    path: '/card_disputes',
    summary: 'Create a Card Dispute',
    successDescription: 'Card Dispute',
  })
  .input(CreateACardDisputeParametersSchema)
  .output(CardDisputeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCardDisputesCardDisputeId = os
  .route({
    method: 'GET',
    path: '/card_disputes/{card_dispute_id}',
    summary: 'Retrieve a Card Dispute',
    successDescription: 'Card Dispute',
  })
  .input(
    z.object({
      card_dispute_id: z.string().meta({ description: 'The identifier of the Card Dispute.' }),
    }),
  )
  .output(CardDisputeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
