import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { GeofenceSchema } from '../components'

const t = initTRPC.create()

export const geofencesRouter = t.router({
  getGeofences: t.procedure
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
    .output(v.array(GeofenceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGeofences: t.procedure
    .input(GeofenceSchema)
    .output(GeofenceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putGeofencesId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        area: v.optional(v.string()),
        attributes: v.optional(v.partial(v.object({}))),
        calendarId: v.optional(v.pipe(v.number(), v.integer())),
        description: v.optional(v.string()),
        name: v.optional(v.string()),
      }),
    )
    .output(GeofenceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteGeofencesId: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
