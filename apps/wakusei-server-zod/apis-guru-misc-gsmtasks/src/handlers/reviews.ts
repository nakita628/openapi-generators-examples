import { os } from '@orpc/server'
import * as z from 'zod'

export const getReviews = os
  .route({ method: 'GET', path: '/reviews/', tags: ['reviews'] })
  .input(
    z.object({
      created_at__date: z.iso.date().exactOptional(),
      created_at__date_or_isnull: z.iso.date().exactOptional(),
      created_at__gt: z.string().exactOptional(),
      created_at__gt_or_isnull: z.string().exactOptional(),
      created_at__gte: z.string().exactOptional(),
      created_at__gte_or_isnull: z.string().exactOptional(),
      created_at__lt: z.string().exactOptional(),
      created_at__lt_or_isnull: z.string().exactOptional(),
      created_at__lte: z.string().exactOptional(),
      created_at__lte_or_isnull: z.string().exactOptional(),
      cursor: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      format: z.enum(['json', 'xlsx']).exactOptional(),
      ordering: z.string().exactOptional(),
      page_size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      tracker: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postReviews = os
  .route({ method: 'POST', path: '/reviews/', tags: ['reviews'], successStatus: 201 })
  .input(
    z.object({
      format: z.enum(['json', 'xlsx']).exactOptional(),
      comment: z.string().exactOptional(),
      created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
      id: z.uuid().meta({ readOnly: true }),
      last_assignee: z.url().meta({ readOnly: true }),
      last_task: z.url().meta({ readOnly: true }),
      rating: z.int().min(1).max(5),
      tracker: z.url(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getReviewsId = os
  .route({ method: 'GET', path: '/reviews/{id}/', tags: ['reviews'] })
  .input(z.object({ id: z.uuid(), format: z.enum(['json', 'xlsx']).exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
