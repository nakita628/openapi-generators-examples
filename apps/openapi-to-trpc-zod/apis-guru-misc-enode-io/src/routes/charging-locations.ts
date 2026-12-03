import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const chargingLocationsRouter = t.router({
  getChargingLocations: t.procedure
    .output(z.array(Paths1chargingLocationsPostRequestBodyContentApplication1jsonSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postChargingLocations: t.procedure
    .input(
      z.object({
        id: z
          .uuid()
          .meta({
            description: 'Charging Location ID',
            examples: ['8d90101b-3f2f-462a-bbb4-1ed320d33bbe'],
            readOnly: true,
          }),
        latitude: z
          .number()
          .meta({ description: 'Latitude in degrees', examples: [59.911491] })
          .exactOptional(),
        longitude: z
          .number()
          .meta({ description: 'Longitude in degrees', examples: [10.757933] })
          .exactOptional(),
        name: z
          .string()
          .meta({ description: 'User-supplied name for the Charging Location', examples: ['Home'] })
          .exactOptional(),
      }),
    )
    .output(Paths1chargingLocationsPostRequestBodyContentApplication1jsonSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChargingLocationsChargingLocationId: t.procedure
    .input(z.object({ chargingLocationId: z.string() }))
    .output(Paths1chargingLocationsPostRequestBodyContentApplication1jsonSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putChargingLocationsChargingLocationId: t.procedure
    .input(
      z.object({
        chargingLocationId: z.string(),
        body: Paths1chargingLocationsPostRequestBodyContentApplication1jsonSchema,
      }),
    )
    .output(Paths1chargingLocationsPostRequestBodyContentApplication1jsonSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteChargingLocationsChargingLocationId: t.procedure
    .input(z.object({ chargingLocationId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
