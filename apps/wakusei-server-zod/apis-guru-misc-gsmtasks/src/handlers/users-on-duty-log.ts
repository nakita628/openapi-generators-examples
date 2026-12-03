import { os } from '@orpc/server'
import * as z from 'zod'
import { ModeEnumSchema, StatusEnumSchema } from '../components'

export const getUsersOnDutyLog = os
  .route({ method: 'GET', path: '/users_on_duty_log/', tags: ['users_on_duty_log'] })
  .input(
    z.object({
      account: z.string().exactOptional(),
      account_role: z.string().exactOptional(),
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
      mode: z.enum(['online', 'offline']).exactOptional(),
      ordering: z.string().exactOptional(),
      page_size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      status: z.enum(['on_duty', 'off_duty']).exactOptional(),
      timestamp__date: z.iso.date().exactOptional(),
      timestamp__date_or_isnull: z.iso.date().exactOptional(),
      timestamp__gt: z.string().exactOptional(),
      timestamp__gt_or_isnull: z.string().exactOptional(),
      timestamp__gte: z.string().exactOptional(),
      timestamp__gte_or_isnull: z.string().exactOptional(),
      timestamp__lt: z.string().exactOptional(),
      timestamp__lt_or_isnull: z.string().exactOptional(),
      timestamp__lte: z.string().exactOptional(),
      timestamp__lte_or_isnull: z.string().exactOptional(),
      user: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUsersOnDutyLog = os
  .route({
    method: 'POST',
    path: '/users_on_duty_log/',
    tags: ['users_on_duty_log'],
    successStatus: 201,
  })
  .input(
    z.object({
      format: z.enum(['json', 'xlsx']).exactOptional(),
      account: z.url().exactOptional(),
      account_role: z.url().exactOptional(),
      created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
      mode: ModeEnumSchema.exactOptional(),
      status: StatusEnumSchema,
      timestamp: z.iso.datetime({ offset: true }).exactOptional(),
      user: z.url().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersOnDutyLogId = os
  .route({ method: 'GET', path: '/users_on_duty_log/{id}/', tags: ['users_on_duty_log'] })
  .input(z.object({ id: z.uuid(), format: z.enum(['json', 'xlsx']).exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
