import { os } from '@orpc/server'
import * as z from 'zod'

export const getTaskEvents = os
  .route({
    method: 'GET',
    path: '/task_events/',
    tags: ['task_events'],
    description:
      'Mixin which allows the override of the filename being\npassed back to the user when the spreadsheet is downloaded.',
  })
  .input(
    z.object({
      assignee: z.string().exactOptional(),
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
      event: z
        .enum([
          'create',
          'assign',
          'unassign',
          'reject',
          'accept',
          'unaccept',
          'transit',
          'activate',
          'complete',
          'fail',
          'cancel',
          'assignee_near',
          'assignee_away',
          'updated',
        ])
        .exactOptional(),
      event__in: z.string().exactOptional(),
      field: z.enum(['', 'state', 'assignee_proximity']).exactOptional(),
      format: z.enum(['json', 'xlsx']).exactOptional(),
      from_state: z
        .enum([
          'unassigned',
          'assigned',
          'accepted',
          'transit',
          'active',
          'completed',
          'failed',
          'cancelled',
          'away',
          'near',
        ])
        .exactOptional(),
      from_state__in: z.string().exactOptional(),
      ordering: z.string().exactOptional(),
      page_size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      task: z.string().exactOptional(),
      task__account: z.string().exactOptional(),
      to_state: z
        .enum([
          'unassigned',
          'assigned',
          'accepted',
          'transit',
          'active',
          'completed',
          'failed',
          'cancelled',
          'away',
          'near',
        ])
        .exactOptional(),
      to_state__in: z.string().exactOptional(),
      updated_at__date: z.iso.date().exactOptional(),
      updated_at__date_or_isnull: z.iso.date().exactOptional(),
      updated_at__gt: z.string().exactOptional(),
      updated_at__gt_or_isnull: z.string().exactOptional(),
      updated_at__gte: z.string().exactOptional(),
      updated_at__gte_or_isnull: z.string().exactOptional(),
      updated_at__lt: z.string().exactOptional(),
      updated_at__lt_or_isnull: z.string().exactOptional(),
      updated_at__lte: z.string().exactOptional(),
      updated_at__lte_or_isnull: z.string().exactOptional(),
      user: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTaskEventsId = os
  .route({
    method: 'GET',
    path: '/task_events/{id}/',
    tags: ['task_events'],
    description:
      'Mixin which allows the override of the filename being\npassed back to the user when the spreadsheet is downloaded.',
  })
  .input(z.object({ id: z.uuid(), format: z.enum(['json', 'xlsx']).exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
