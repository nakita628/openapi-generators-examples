import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const chargingLocationsRouter = t.router({
  getChargingLocations: t.procedure
    .output(v.array(Paths1chargingLocationsPostRequestBodyContentApplication1jsonSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postChargingLocations: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Charging Location ID'),
          v.metadata({ examples: ['8d90101b-3f2f-462a-bbb4-1ed320d33bbe'], readOnly: true }),
        ),
        latitude: v.optional(
          v.pipe(
            v.number(),
            v.description('Latitude in degrees'),
            v.metadata({ examples: [59.911491] }),
          ),
        ),
        longitude: v.optional(
          v.pipe(
            v.number(),
            v.description('Longitude in degrees'),
            v.metadata({ examples: [10.757933] }),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description('User-supplied name for the Charging Location'),
            v.metadata({ examples: ['Home'] }),
          ),
        ),
      }),
    )
    .output(Paths1chargingLocationsPostRequestBodyContentApplication1jsonSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChargingLocationsChargingLocationId: t.procedure
    .input(v.object({ chargingLocationId: v.string() }))
    .output(Paths1chargingLocationsPostRequestBodyContentApplication1jsonSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putChargingLocationsChargingLocationId: t.procedure
    .input(
      v.object({
        chargingLocationId: v.string(),
        body: Paths1chargingLocationsPostRequestBodyContentApplication1jsonSchema,
      }),
    )
    .output(Paths1chargingLocationsPostRequestBodyContentApplication1jsonSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteChargingLocationsChargingLocationId: t.procedure
    .input(v.object({ chargingLocationId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
