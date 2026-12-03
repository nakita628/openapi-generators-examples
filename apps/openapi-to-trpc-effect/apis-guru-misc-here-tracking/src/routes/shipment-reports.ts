import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'

const t = initTRPC.create()

export const shipmentReportsRouter = t.router({
  postShipmentReportsV4: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectId: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 50, {
                expected: 'a string of at most 50 characters',
              }),
            ).annotate({
              description:
                'Project ID.\nAny HERE Tracking user must be a member of a Tracking project.\nThe project ID can be implicitly resolved if the user calling the API is a member of a single project.\nIf the user is a member of multiple projects, the `projectId` query parameter needs to be specified explicitly.\n',
            }),
          ),
          endedAfter: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description:
                'Include successfully completed shipments of each shipment plan into the shipment report generation\nwhich ended after the provided date.\n',
            }),
          ),
          endedBefore: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description:
                'Include successfully completed shipments of each shipment plan into the shipment report generation\nwhich ended before the provided date.\n',
            }),
          ),
          shipmentPlanIds: Schema.optionalKey(
            Schema.Array(
              Schema.String.check(
                Schema.isPattern(
                  /^SHPP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
                ),
              ).annotate({ description: 'Shipment plan ID' }),
            )
              .check(Schema.isMinLength(1), Schema.isMaxLength(100))
              .annotate({
                description:
                  'Provide array of shipment plan ids to include into the shipment report. If just a single shipment plan id is\ngiven, then the shipment report will include only metrics and shipments for the given shipment plan. If none\nis given, then the shipment report will include all shipment plans.\n',
              }),
          ),
          startedAfter: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description:
                'Include successfully completed shipments of each shipment plan into the shipment report generation\nwhich started after the provided date.\n',
            }),
          ),
          startedBefore: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description:
                'Include successfully completed shipments of each shipment plan into the shipment report generation\nwhich started before the provided date.\n',
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            shipmentReportId: Schema.String.check(
              Schema.isPattern(
                /^SHPR-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
              ),
            ).annotate({ description: 'Shipment report ID' }),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) => ['shipmentReportId'].includes(key)),
          ),
        ),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getShipmentReportsV4Health: t.procedure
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
  getShipmentReportsV4Version: t.procedure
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
  getShipmentReportsV4ShipmentReportIdStatus: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          shipmentReportId: Schema.String.check(
            Schema.isPattern(
              /^SHPR-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
            ),
          ).annotate({ description: 'Shipment report ID' }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            error: Schema.optionalKey(
              Schema.Struct({
                code: Schema.Number.check(Schema.isInt()).annotate({
                  description: 'An HTTP status code',
                }),
                details: Schema.optionalKey(
                  Schema.Unknown.annotate({
                    description: 'An optional object containing more information about the error',
                  }),
                ),
                error: Schema.String.annotate({ description: 'An HTTP error description' }),
                id: Schema.String.check(Schema.isUUID()).annotate({
                  description: 'An error ID that allows you to trace the error details',
                }),
                message: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'Descriptive text that explains the error',
                  }),
                ),
              }),
            ),
            status: Schema.Literals(['completed', 'failed', 'ongoing', 'pending']),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) => ['error', 'status'].includes(key)),
          ),
        ),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getShipmentReportsV4ShipmentReportIdSummary: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          shipmentReportId: Schema.String.check(
            Schema.isPattern(
              /^SHPR-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
            ),
          ).annotate({ description: 'Shipment report ID' }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            completedAt: Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ description: 'When generation of the shipment report was completed.\n' }),
            createdAt: Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ description: 'When generation of the shipment report was started.\n' }),
            totalLocationCount: Schema.Number.check(Schema.isInt()).annotate({
              description: 'Count of locations over all segment plans in the shipment report.\n',
            }),
            totalSegmentPlanCount: Schema.Number.check(Schema.isInt()).annotate({
              description: 'Count of segment plans in the shipments report.\n',
            }),
            totalSegmentsCount: Schema.Number.check(Schema.isInt()).annotate({
              description: 'Count of segments over all segment plans in the shipment report.\n',
            }),
            totalShipmentPlanCount: Schema.Number.check(Schema.isInt()).annotate({
              description: 'Count of shipment plans in the shipments report.\n',
            }),
            totalShipmentsCount: Schema.Number.check(Schema.isInt()).annotate({
              description: 'Count of shipments over all shipment plans in the shipment report.\n',
            }),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) =>
              [
                'completedAt',
                'createdAt',
                'totalLocationCount',
                'totalSegmentPlanCount',
                'totalSegmentsCount',
                'totalShipmentPlanCount',
                'totalShipmentsCount',
              ].includes(key),
            ),
          ),
        ),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getShipmentReportsV4ShipmentReportIdMetric: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          metric: Schema.Literals([
            'shipmentPlanPunctualityAtOrigin',
            'shipmentPlanPunctualityAtDestination',
            'segmentPlanPunctualityAtOrigin',
            'segmentPlanPunctualityAtDestination',
            'shipmentPunctualityAtOrigin',
            'shipmentPunctualityAtDestination',
            'segmentPunctualityAtOrigin',
            'segmentPunctualityAtDestination',
            'locationDwelling',
          ]),
          shipmentReportId: Schema.String.check(
            Schema.isPattern(
              /^SHPR-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
            ),
          ).annotate({ description: 'Shipment report ID' }),
          pageToken: Schema.optionalKey(Schema.String),
          limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(100))),
          sort: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^(avg|val):(asc|desc)$/))),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          count: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(100),
            ).annotate({ description: 'Number of items returned in the response' }),
          ),
          items: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                ids: Schema.optionalKey(
                  Schema.StructWithRest(
                    Schema.Struct({
                      locationId: Schema.optionalKey(
                        Schema.String.check(
                          Schema.isPattern(
                            /^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
                          ),
                        ).annotate({ description: 'Location ID' }),
                      ),
                      segmentId: Schema.optionalKey(
                        Schema.String.check(
                          Schema.isPattern(
                            /^SEG-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
                          ),
                        ).annotate({ description: 'Segment ID' }),
                      ),
                      segmentPlanId: Schema.optionalKey(
                        Schema.String.check(
                          Schema.isPattern(
                            /^SEGP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
                          ),
                        ).annotate({ description: 'Segment plan ID' }),
                      ),
                      shipmentId: Schema.optionalKey(
                        Schema.String.check(
                          Schema.isPattern(
                            /^SHP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
                          ),
                        ).annotate({ description: 'Shipment ID' }),
                      ),
                      shipmentPlanId: Schema.optionalKey(
                        Schema.String.check(
                          Schema.isPattern(
                            /^SHPP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
                          ),
                        ).annotate({ description: 'Shipment plan ID' }),
                      ),
                    }),
                    [Schema.Record(Schema.String, Schema.Unknown)],
                  )
                    .check(
                      Schema.makeFilter((input) =>
                        Object.keys(input).every((key) =>
                          [
                            'locationId',
                            'segmentId',
                            'segmentPlanId',
                            'shipmentId',
                            'shipmentPlanId',
                          ].includes(key),
                        ),
                      ),
                    )
                    .annotate({
                      description:
                        'Combination of shipmentId, shipmentPlanId, segmentId, segmentPlanId or locationId based on\nthe given metric.\n',
                    }),
                ),
                statistics: Schema.optionalKey(
                  Schema.StructWithRest(
                    Schema.Struct({
                      avg: Schema.optionalKey(
                        Schema.Number.annotate({
                          description: 'Average value taken over metric values.\n',
                        }),
                      ),
                      val: Schema.optionalKey(
                        Schema.Number.annotate({ description: 'Value of a metric.\n' }),
                      ),
                    }),
                    [Schema.Record(Schema.String, Schema.Unknown)],
                  )
                    .check(
                      Schema.makeFilter((input) =>
                        Object.keys(input).every((key) => ['avg', 'val'].includes(key)),
                      ),
                    )
                    .annotate({ description: 'Calculated statistics of the given metric.\n' }),
                ),
                statisticsCount: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({
                    description: 'How many inputs were used to calculate the given metric.\n',
                  }),
                ),
              }),
            ),
          ),
          limit: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            ).annotate({ description: 'Maximum number of items as specified in request' }),
          ),
          nextPageToken: Schema.optionalKey(
            Schema.String.annotate({ description: 'Token to fetch the next page (if exists)' }),
          ),
          total: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
              description: 'Total number of items',
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
