import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { SchedulesSchema } from '../components'

const t = initTRPC.create()

export const schedulesRouter = t.router({
  getSchedules: t.procedure
    .input(
      z.object({
        filter: z
          .enum([
            'monday',
            'tuesday',
            'wednesday',
            'thursday',
            'friday',
            'saturday',
            'sunday',
            'unknown',
            'other',
          ])
          .exactOptional(),
        kids: z.enum(['true', 'false']).exactOptional(),
        sfw: z.enum(['true', 'false']).exactOptional(),
        unapproved: z.boolean().exactOptional(),
        page: z.int().exactOptional(),
        limit: z.int().exactOptional(),
      }),
    )
    .output(SchedulesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
