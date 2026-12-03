import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { CoachSchema } from '../components'

const t = initTRPC.create()

export const coachesRouter = t.router({
  getCoaches: t.procedure
    .input(
      v.partial(
        v.object({
          firstName: v.string(),
          lastName: v.string(),
          team: v.string(),
          year: v.pipe(v.number(), v.integer(), v.minValue(1869)),
          minYear: v.pipe(v.number(), v.integer(), v.minValue(1869)),
          maxYear: v.pipe(v.number(), v.integer(), v.minValue(1869)),
        }),
      ),
    )
    .output(v.array(CoachSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
