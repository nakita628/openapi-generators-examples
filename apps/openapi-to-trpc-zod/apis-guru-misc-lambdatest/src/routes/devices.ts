import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { OsDevicesSchema } from '../components'

const t = initTRPC.create()

export const devicesRouter = t.router({
  getDevices: t.procedure
    .input(z.object({ os: z.string().exactOptional() }))
    .output(OsDevicesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
