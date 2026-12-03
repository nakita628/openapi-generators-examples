import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ListDashboardsResponseSchema } from '../components'

const t = initTRPC.create()

export const dashboardsProjectIdRouter = t.router({
  getDashboardsProjectId: t.procedure
    .input(
      v.object({
        projectId: v.pipe(
          v.string(),
          v.regex(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/),
          v.codePoints(36),
        ),
        nextToken: v.optional(
          v.pipe(
            v.string(),
            v.regex(/[A-Za-z0-9+\/=]+/),
            v.minCodePoints(1),
            v.maxCodePoints(4096),
          ),
        ),
        maxResults: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(250))),
      }),
    )
    .output(ListDashboardsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
