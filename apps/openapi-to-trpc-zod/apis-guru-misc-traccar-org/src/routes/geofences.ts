import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { GeofenceSchema } from '../components'

const t = initTRPC.create()

export const geofencesRouter = t.router({
  getGeofences: t.procedure
    .input(
      z.object({
        all: z.boolean().exactOptional(),
        userId: z.int().exactOptional(),
        deviceId: z.int().exactOptional(),
        groupId: z.int().exactOptional(),
        refresh: z.boolean().exactOptional(),
      }),
    )
    .output(z.array(GeofenceSchema))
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
      z.object({
        id: z.int(),
        area: z.string().exactOptional(),
        attributes: z.object({}).exactOptional(),
        calendarId: z.int().exactOptional(),
        description: z.string().exactOptional(),
        name: z.string().exactOptional(),
      }),
    )
    .output(GeofenceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteGeofencesId: t.procedure.input(z.object({ id: z.int() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
