import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ListNamedShadowsForThingResponseSchema } from '../components'

const t = initTRPC.create()

export const apiRouter = t.router({
  getApiThingsShadowListNamedShadowsForThingThingName: t.procedure
    .input(
      v.object({
        thingName: v.pipe(
          v.string(),
          v.regex(/[a-zA-Z0-9:_-]+/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
        nextToken: v.optional(v.string()),
        pageSize: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100))),
      }),
    )
    .output(ListNamedShadowsForThingResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
