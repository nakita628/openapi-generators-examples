import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { DeviceInfoQueryResultSchema, DeviceInfoSchema, DeviceOptionsSchema } from '../components'

const t = initTRPC.create()

export const DevicesRouter = t.router({
  getDevices: t.procedure
    .input(
      z.object({
        supportsSync: z
          .boolean()
          .nullable()
          .meta({ description: 'Gets or sets a value indicating whether [supports synchronize].' })
          .exactOptional(),
        userId: z
          .uuid()
          .nullable()
          .meta({ description: 'Gets or sets the user identifier.' })
          .exactOptional(),
      }),
    )
    .output(DeviceInfoQueryResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDevices: t.procedure
    .input(z.object({ id: z.string().meta({ description: 'Device Id.' }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesInfo: t.procedure
    .input(z.object({ id: z.string().meta({ description: 'Device Id.' }) }))
    .output(DeviceInfoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesOptions: t.procedure
    .input(z.object({ id: z.string().meta({ description: 'Device Id.' }) }))
    .output(DeviceOptionsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDevicesOptions: t.procedure
    .input(
      z.object({
        id: z.string().meta({ description: 'Device Id.' }),
        CustomName: z.string().nullable().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
