import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { FeatureSchema } from '../components'

const t = initTRPC.create()

export const clutterRouter = t.router({
  postClutterAdd: t.procedure
    .input(
      z.object({
        features: z.array(FeatureSchema).exactOptional(),
        name: z.string().default('Clutter').exactOptional(),
        type: z.string().default('FeatureCollection').exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
