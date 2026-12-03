import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { DeviceSchema } from '../components'

const t = initTRPC.create()

export const devicesRouter = t.router({
  getDevices: t.procedure
    .input(
      z.object({
        all: z.boolean().exactOptional(),
        userId: z.int().exactOptional(),
        id: z.int().exactOptional(),
        uniqueId: z.string().exactOptional(),
      }),
    )
    .output(z.array(DeviceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDevices: t.procedure
    .input(DeviceSchema)
    .output(DeviceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDevicesId: t.procedure
    .input(
      z.object({
        id: z.int(),
        attributes: z.object({}).exactOptional(),
        category: z.string().exactOptional(),
        contact: z.string().exactOptional(),
        disabled: z.boolean().exactOptional(),
        geofenceIds: z.array(z.int()).exactOptional(),
        groupId: z.int().exactOptional(),
        lastUpdate: z.iso
          .datetime({ offset: true })
          .meta({ description: 'in IS0 8601 format. eg. `1963-11-22T18:30:00Z`' })
          .exactOptional(),
        model: z.string().exactOptional(),
        name: z.string().exactOptional(),
        phone: z.string().exactOptional(),
        positionId: z.int().exactOptional(),
        status: z.string().exactOptional(),
        uniqueId: z.string().exactOptional(),
      }),
    )
    .output(DeviceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDevicesId: t.procedure.input(z.object({ id: z.int() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putDevicesIdAccumulators: t.procedure
    .input(
      z.object({
        id: z.int(),
        deviceId: z.int().exactOptional(),
        hours: z.number().exactOptional(),
        totalDistance: z.number().meta({ description: 'in meters' }).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
