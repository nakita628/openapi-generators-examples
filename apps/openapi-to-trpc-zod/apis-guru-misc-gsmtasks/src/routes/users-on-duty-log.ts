import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  ModeEnumSchema,
  PaginatedWorkingStateListSchema,
  StatusEnumSchema,
  WorkingStateSchema,
} from '../components'

const t = initTRPC.create()

export const usersOnDutyLogRouter = t.router({
  getUsersOnDutyLog: t.procedure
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
        cursor: z.int().exactOptional(),
        format: z.enum(['json', 'xlsx']).exactOptional(),
        mode: z.enum(['online', 'offline']).exactOptional(),
        ordering: z.string().exactOptional(),
        page_size: z.int().exactOptional(),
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
    .output(PaginatedWorkingStateListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersOnDutyLog: t.procedure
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
    .output(WorkingStateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersOnDutyLogId: t.procedure
    .input(z.object({ format: z.enum(['json', 'xlsx']).exactOptional(), id: z.uuid() }))
    .output(WorkingStateSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
