import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { AnomalySchema, HeightSchema } from '../components'

const t = initTRPC.create()

export const egm2008Router = t.router({
  getEgm2008GeoidHeight: t.procedure
    .input(
      v.object({
        latitude: v.pipe(v.number(), v.metadata({ examples: [-45] })),
        longitude: v.pipe(v.number(), v.metadata({ examples: [45] })),
      }),
    )
    .output(HeightSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEgm2008GravityAnomaly: t.procedure
    .input(
      v.object({
        latitude: v.pipe(v.number(), v.metadata({ examples: [-45] })),
        longitude: v.pipe(v.number(), v.metadata({ examples: [45] })),
      }),
    )
    .output(AnomalySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
