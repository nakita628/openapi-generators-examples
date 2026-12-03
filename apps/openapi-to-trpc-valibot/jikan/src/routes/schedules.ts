import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { SchedulesSchema } from '../components'

const t = initTRPC.create()

export const schedulesRouter = t.router({
  getSchedules: t.procedure
    .input(
      v.partial(
        v.object({
          filter: v.picklist([
            'monday',
            'tuesday',
            'wednesday',
            'thursday',
            'friday',
            'saturday',
            'sunday',
            'unknown',
            'other',
          ]),
          kids: v.picklist(['true', 'false']),
          sfw: v.picklist(['true', 'false']),
          unapproved: v.boolean(),
          page: v.pipe(v.number(), v.integer()),
          limit: v.pipe(v.number(), v.integer()),
        }),
      ),
    )
    .output(SchedulesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
