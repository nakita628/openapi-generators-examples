import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const hardwareRouter = t.router({
  getHardware: t.procedure
    .output(
      z.array(
        z.object({
          name: z.string().meta({ description: 'The name of the hardware.' }).exactOptional(),
          sku: z.string().meta({ description: 'The SKU of the hardware.' }).exactOptional(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
