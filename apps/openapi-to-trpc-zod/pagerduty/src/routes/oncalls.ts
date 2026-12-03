import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { OncallSchema, PaginationSchema } from '../components'

const t = initTRPC.create()

export const oncallsRouter = t.router({
  getOncalls: t.procedure
    .input(
      z.object({
        time_zone: z.string().exactOptional(),
        limit: z.int().exactOptional(),
        offset: z.int().exactOptional(),
        total: z.boolean().default(false).exactOptional(),
        'include[]': z.enum(['escalation_policies', 'users', 'schedules']).exactOptional(),
        'user_ids[]': z
          .array(z.string())
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        'escalation_policy_ids[]': z
          .array(z.string())
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        'schedule_ids[]': z
          .array(z.string())
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        since: z.iso.datetime({ offset: true }).exactOptional(),
        until: z.iso.datetime({ offset: true }).exactOptional(),
        earliest: z.boolean().exactOptional(),
      }),
    )
    .output(z.intersection(PaginationSchema, z.object({ oncalls: z.array(OncallSchema) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
