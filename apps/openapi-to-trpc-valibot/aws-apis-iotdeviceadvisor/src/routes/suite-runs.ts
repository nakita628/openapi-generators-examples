import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ListSuiteRunsResponseSchema } from '../components'

const t = initTRPC.create()

export const suiteRunsRouter = t.router({
  getSuiteRuns: t.procedure
    .input(
      v.partial(
        v.object({
          suiteDefinitionId: v.pipe(v.string(), v.minCodePoints(12), v.maxCodePoints(36)),
          suiteDefinitionVersion: v.pipe(v.string(), v.minCodePoints(2), v.maxCodePoints(255)),
          maxResults: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(50)),
          nextToken: v.pipe(v.string(), v.maxCodePoints(2000)),
        }),
      ),
    )
    .output(ListSuiteRunsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
