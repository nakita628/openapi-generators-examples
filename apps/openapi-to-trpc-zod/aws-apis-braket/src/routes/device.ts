import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { GetDeviceResponseSchema } from '../components'

const t = initTRPC.create()

export const deviceRouter = t.router({
  getDeviceDeviceArn: t.procedure
    .input(z.object({ deviceArn: z.string().min(1).max(256) }))
    .output(GetDeviceResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
