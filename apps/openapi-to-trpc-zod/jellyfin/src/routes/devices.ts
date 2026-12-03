import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  DeviceInfoDtoQueryResultSchema,
  DeviceInfoDtoSchema,
  DeviceOptionsDtoSchema,
} from '../components'

const t = initTRPC.create()

export const DevicesRouter = t.router({
  getDevices: t.procedure
    .input(z.object({ userId: z.uuid().exactOptional() }))
    .output(DeviceInfoDtoQueryResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDevices: t.procedure
    .input(z.object({ id: z.array(z.string()).exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesInfo: t.procedure
    .input(z.object({ id: z.string() }))
    .output(DeviceInfoDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesOptions: t.procedure
    .input(z.object({ id: z.string() }))
    .output(DeviceOptionsDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDevicesOptions: t.procedure
    .input(
      z.object({
        id: z.string(),
        body: DeviceOptionsDtoSchema.meta({
          description: 'A dto representing custom options for a device.',
        }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
