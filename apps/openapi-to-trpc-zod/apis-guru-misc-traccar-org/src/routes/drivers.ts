import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { DriverSchema } from '../components'

const t = initTRPC.create()

export const driversRouter = t.router({
  getDrivers: t.procedure
    .input(
      z.object({
        all: z.boolean().exactOptional(),
        userId: z.int().exactOptional(),
        deviceId: z.int().exactOptional(),
        groupId: z.int().exactOptional(),
        refresh: z.boolean().exactOptional(),
      }),
    )
    .output(z.array(DriverSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivers: t.procedure
    .input(DriverSchema)
    .output(DriverSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDriversId: t.procedure
    .input(
      z.object({
        id: z.int(),
        attributes: z.object({}).exactOptional(),
        name: z.string().exactOptional(),
        uniqueId: z.string().exactOptional(),
      }),
    )
    .output(DriverSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDriversId: t.procedure.input(z.object({ id: z.int() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
