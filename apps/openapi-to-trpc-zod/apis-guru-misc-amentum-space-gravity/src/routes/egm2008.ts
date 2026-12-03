import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { AnomalySchema, HeightSchema } from '../components'

const t = initTRPC.create()

export const egm2008Router = t.router({
  getEgm2008GeoidHeight: t.procedure
    .input(
      z.object({
        latitude: z.number().meta({ examples: [-45] }),
        longitude: z.number().meta({ examples: [45] }),
      }),
    )
    .output(HeightSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEgm2008GravityAnomaly: t.procedure
    .input(
      z.object({
        latitude: z.number().meta({ examples: [-45] }),
        longitude: z.number().meta({ examples: [45] }),
      }),
    )
    .output(AnomalySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
