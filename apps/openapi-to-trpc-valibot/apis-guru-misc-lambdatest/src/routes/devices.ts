import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { OsDevicesSchema } from '../components'

const t = initTRPC.create()

export const devicesRouter = t.router({
  getDevices: t.procedure
    .input(v.partial(v.object({ os: v.string() })))
    .output(OsDevicesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
