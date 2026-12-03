import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ListNamedShadowsForThingResponseSchema } from '../components'

const t = initTRPC.create()

export const apiRouter = t.router({
  getApiThingsShadowListNamedShadowsForThingThingName: t.procedure
    .input(
      z.object({
        thingName: z
          .string()
          .regex(/[a-zA-Z0-9:_-]+/)
          .min(1)
          .max(128),
        nextToken: z.string().exactOptional(),
        pageSize: z.int().min(1).max(100).exactOptional(),
      }),
    )
    .output(ListNamedShadowsForThingResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
