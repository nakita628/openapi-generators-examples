import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'

const t = initTRPC.create()

export const geofenceAssociationsRouter = t.router({
  getGeofenceAssociationsV2Health: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          message: Schema.optionalKey(Schema.String.annotate({ description: 'Health status' })),
        }).annotate({ jsonSchemaExamples: [{ message: 'healthy' }] }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGeofenceAssociationsV2Version: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Unknown.annotate({
          description:
            'OK\nService returns its current version number\nschema:\n    type: object\n    properties:\n        "service-name":\n            type: string\n            description: Version of service\n    example:\n        servicename: "1.0.0"\n',
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGeofenceAssociationsV2GeofenceIdDevices: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          geofenceId: Schema.String.check(Schema.isUUID()),
          pageToken: Schema.optionalKey(Schema.String),
          count: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(100))),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ...Schema.Struct({
            count: Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(100),
            )
              .pipe(Schema.withDecodingDefault(Effect.succeed(100)))
              .annotate({ description: 'The number of items in the response.' }),
            pageToken: Schema.optionalKey(
              Schema.String.annotate({
                description: 'A token that can be used to retrieve the next page of the response.',
              }),
            ),
          }).fields,
          ...Schema.Struct({
            data: Schema.optionalKey(
              Schema.Array(
                Schema.Struct({
                  appId: Schema.optionalKey(
                    Schema.String.check(
                      Schema.makeFilter((input) => [...input].length >= 8, {
                        expected: 'a string of at least 8 characters',
                      }),
                    ).annotate({
                      description:
                        'Virtual device application ID, only present when the device is virtual',
                    }),
                  ),
                  externalId: Schema.optionalKey(
                    Schema.String.check(
                      Schema.makeFilter((input) => [...input].length >= 1, {
                        expected: 'a string of at least 1 character',
                      }),
                      Schema.makeFilter((input) => [...input].length <= 50, {
                        expected: 'a string of at most 50 characters',
                      }),
                    ).annotate({
                      description:
                        'Virtual device external ID, only present when the device is virtual',
                    }),
                  ),
                  trackingId: Schema.String.check(
                    Schema.makeFilter((input) => [...input].length >= 1, {
                      expected: 'a string of at least 1 character',
                    }),
                    Schema.makeFilter((input) => [...input].length <= 50, {
                      expected: 'a string of at most 50 characters',
                    }),
                  ).annotate({
                    description:
                      'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`.',
                  }),
                }).annotate({ description: 'Response body contains a single device object.\n' }),
              ),
            ),
          }).fields,
        }).annotate({
          description:
            'Response body contains an array of device objects, `count` indicates the number of returned devices,\nand `pageToken` is the next page token if available. \nIf no devices are found, an object with an empty data array is returned.\n',
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putGeofenceAssociationsV2GeofenceIdTrackingId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          geofenceId: Schema.String.check(Schema.isUUID()),
          trackingId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 50, {
              expected: 'a string of at most 50 characters',
            }),
          ).annotate({
            description:
              'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`.',
          }),
          appId: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 8, {
                expected: 'a string of at least 8 characters',
              }),
            ),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteGeofenceAssociationsV2GeofenceIdTrackingId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          geofenceId: Schema.String.check(Schema.isUUID()),
          trackingId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 50, {
              expected: 'a string of at most 50 characters',
            }),
          ).annotate({
            description:
              'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`.',
          }),
          appId: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 8, {
                expected: 'a string of at least 8 characters',
              }),
            ),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
