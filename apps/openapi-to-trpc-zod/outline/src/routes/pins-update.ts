import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { PinSchema, PolicySchema } from '../components'

const t = initTRPC.create()

export const pinsUpdateRouter = t.router({
  postPinsUpdate: t.procedure
    .input(
      z.object({
        id: z.uuid().meta({ description: 'Unique identifier for the pin.' }),
        index: z.string().meta({ description: 'The fractional index to move the pin to.' }),
      }),
    )
    .output(
      z.object({
        data: PinSchema.exactOptional(),
        policies: z.array(PolicySchema).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
