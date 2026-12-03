import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  AntennaSchema,
  EnvironmentSchema,
  ModelSchema,
  OutputSchema,
  PointSchema,
  ReceiverSchema,
  TransmitterSchema,
} from '../components'

const t = initTRPC.create()

export const pointsRouter = t.router({
  postPoints: t.procedure
    .input(
      v.object({
        antenna: v.optional(AntennaSchema),
        environment: v.optional(EnvironmentSchema),
        model: v.optional(ModelSchema),
        network: v.pipe(
          v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(24)), 'Testing'),
          v.description('Network name/group'),
        ),
        output: v.optional(OutputSchema),
        points: v.optional(v.array(PointSchema)),
        receiver: v.optional(ReceiverSchema),
        site: v.pipe(
          v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(24)), 'Points'),
          v.description('Site name'),
        ),
        transmitter: v.optional(TransmitterSchema),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
