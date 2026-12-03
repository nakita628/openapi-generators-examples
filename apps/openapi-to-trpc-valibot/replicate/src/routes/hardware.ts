import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const hardwareRouter = t.router({
  getHardware: t.procedure
    .output(
      v.array(
        v.partial(
          v.object({
            name: v.pipe(v.string(), v.description('The name of the hardware.')),
            sku: v.pipe(v.string(), v.description('The SKU of the hardware.')),
          }),
        ),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
