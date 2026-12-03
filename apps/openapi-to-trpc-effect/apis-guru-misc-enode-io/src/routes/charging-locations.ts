import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const chargingLocationsRouter = t.router({
  getChargingLocations: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(Paths1chargingLocationsPostRequestBodyContentApplication1jsonSchema),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postChargingLocations: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isUUID()).annotate({
            description: 'Charging Location ID',
            jsonSchemaExamples: ['8d90101b-3f2f-462a-bbb4-1ed320d33bbe'],
            readOnly: true,
          }),
          latitude: Schema.optionalKey(
            Schema.Number.annotate({
              description: 'Latitude in degrees',
              jsonSchemaExamples: [59.911491],
            }),
          ),
          longitude: Schema.optionalKey(
            Schema.Number.annotate({
              description: 'Longitude in degrees',
              jsonSchemaExamples: [10.757933],
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description: 'User-supplied name for the Charging Location',
              jsonSchemaExamples: ['Home'],
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Paths1chargingLocationsPostRequestBodyContentApplication1jsonSchema,
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChargingLocationsChargingLocationId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ chargingLocationId: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Paths1chargingLocationsPostRequestBodyContentApplication1jsonSchema,
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putChargingLocationsChargingLocationId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          chargingLocationId: Schema.String,
          body: Paths1chargingLocationsPostRequestBodyContentApplication1jsonSchema,
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Paths1chargingLocationsPostRequestBodyContentApplication1jsonSchema,
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteChargingLocationsChargingLocationId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ chargingLocationId: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
