import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { DriverSchema } from '../components'

const t = initTRPC.create()

export const driversRouter = t.router({
  getDrivers: t.procedure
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
    .output(v.array(DriverSchema))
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
      v.object({
        id: v.pipe(v.number(), v.integer()),
        attributes: v.optional(v.partial(v.object({}))),
        name: v.optional(v.string()),
        uniqueId: v.optional(v.string()),
      }),
    )
    .output(DriverSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDriversId: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
