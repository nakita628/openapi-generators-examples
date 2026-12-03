import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { MaintenanceSchema } from '../components'

const t = initTRPC.create()

export const maintenanceRouter = t.router({
  getMaintenance: t.procedure
    .input(
      v.partial(
        v.object({
          all: v.boolean(),
          userId: v.pipe(v.number(), v.integer()),
          deviceId: v.pipe(v.number(), v.integer()),
          groupId: v.pipe(v.number(), v.integer()),
          refresh: v.boolean(),
        }),
      ),
    )
    .output(v.array(MaintenanceSchema))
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
      v.object({
        id: v.pipe(v.number(), v.integer()),
        attributes: v.optional(v.partial(v.object({}))),
        name: v.optional(v.string()),
        period: v.optional(v.number()),
        start: v.optional(v.number()),
        type: v.optional(v.string()),
      }),
    )
    .output(MaintenanceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMaintenanceId: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
