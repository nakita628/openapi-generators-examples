import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  DeviceServerCreateSchema,
  DeviceServerListingSchema,
  DeviceServerReadSchema,
  DeviceServerSchema,
} from '../components'

const t = initTRPC.create()

export const deviceServerRouter = t.router({
  getDeviceServer: t.procedure.output(z.array(DeviceServerListingSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postDeviceServer: t.procedure
    .input(DeviceServerSchema)
    .output(DeviceServerCreateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceServerItemId: t.procedure
    .input(z.object({ itemId: z.int() }))
    .output(DeviceServerReadSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
