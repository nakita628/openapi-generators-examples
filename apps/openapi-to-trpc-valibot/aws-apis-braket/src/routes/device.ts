import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { GetDeviceResponseSchema } from '../components'

const t = initTRPC.create()

export const deviceRouter = t.router({
  getDeviceDeviceArn: t.procedure
    .input(v.object({ deviceArn: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)) }))
    .output(GetDeviceResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
