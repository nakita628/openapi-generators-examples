import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  AntennaSchema,
  EnvironmentSchema,
  ModelSchema,
  OutputSchema,
  ReceiverSchema,
  TransmitterSchema,
} from '../components'

const t = initTRPC.create()

export const areaRouter = t.router({
  postArea: t.procedure
    .input(
      z.object({
        antenna: AntennaSchema.exactOptional(),
        environment: EnvironmentSchema.exactOptional(),
        model: ModelSchema.exactOptional(),
        network: z
          .string()
          .min(1)
          .max(24)
          .default('Testing')
          .meta({ description: 'Network name/group' })
          .exactOptional(),
        output: OutputSchema.exactOptional(),
        receiver: ReceiverSchema.exactOptional(),
        site: z
          .string()
          .min(1)
          .max(24)
          .default('A1')
          .meta({ description: 'Site name' })
          .exactOptional(),
        transmitter: TransmitterSchema.exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
