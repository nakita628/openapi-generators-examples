import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { FeatureSchema } from '../components'

const t = initTRPC.create()

export const clutterRouter = t.router({
  postClutterAdd: t.procedure
    .input(
      v.object({
        features: v.optional(v.array(FeatureSchema)),
        name: v.optional(v.string(), 'Clutter'),
        type: v.optional(v.string(), 'FeatureCollection'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
