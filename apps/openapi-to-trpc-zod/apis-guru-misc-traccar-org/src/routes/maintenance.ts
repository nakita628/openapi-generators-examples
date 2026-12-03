import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { MaintenanceSchema } from '../components'

const t = initTRPC.create()

export const maintenanceRouter = t.router({
  getMaintenance: t.procedure
    .input(
      z.object({
        all: z.boolean().exactOptional(),
        userId: z.int().exactOptional(),
        deviceId: z.int().exactOptional(),
        groupId: z.int().exactOptional(),
        refresh: z.boolean().exactOptional(),
      }),
    )
    .output(z.array(MaintenanceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMaintenance: t.procedure
    .input(MaintenanceSchema)
    .output(MaintenanceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMaintenanceId: t.procedure
    .input(
      z.object({
        id: z.int(),
        attributes: z.object({}).exactOptional(),
        name: z.string().exactOptional(),
        period: z.number().exactOptional(),
        start: z.number().exactOptional(),
        type: z.string().exactOptional(),
      }),
    )
    .output(MaintenanceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMaintenanceId: t.procedure.input(z.object({ id: z.int() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
