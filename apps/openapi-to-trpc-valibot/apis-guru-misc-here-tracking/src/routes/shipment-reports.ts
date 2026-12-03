import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const shipmentReportsRouter = t.router({
  postShipmentReportsV4: t.procedure
    .input(
      v.partial(
        v.object({
          projectId: v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(50)),
            v.description(
              'Project ID.\nAny HERE Tracking user must be a member of a Tracking project.\nThe project ID can be implicitly resolved if the user calling the API is a member of a single project.\nIf the user is a member of multiple projects, the `projectId` query parameter needs to be specified explicitly.\n',
            ),
          ),
          endedAfter: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'Include successfully completed shipments of each shipment plan into the shipment report generation\nwhich ended after the provided date.\n',
            ),
          ),
          endedBefore: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'Include successfully completed shipments of each shipment plan into the shipment report generation\nwhich ended before the provided date.\n',
            ),
          ),
          shipmentPlanIds: v.pipe(
            v.pipe(
              v.array(
                v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^SHPP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
                    ),
                  ),
                  v.description('Shipment plan ID'),
                ),
              ),
              v.minLength(1),
              v.maxLength(100),
            ),
            v.description(
              'Provide array of shipment plan ids to include into the shipment report. If just a single shipment plan id is\ngiven, then the shipment report will include only metrics and shipments for the given shipment plan. If none\nis given, then the shipment report will include all shipment plans.\n',
            ),
          ),
          startedAfter: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'Include successfully completed shipments of each shipment plan into the shipment report generation\nwhich started after the provided date.\n',
            ),
          ),
          startedBefore: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'Include successfully completed shipments of each shipment plan into the shipment report generation\nwhich started before the provided date.\n',
            ),
          ),
        }),
      ),
    )
    .output(
      v.strictObject({
        shipmentReportId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^SHPR-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/),
          ),
          v.description('Shipment report ID'),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getShipmentReportsV4Health: t.procedure
    .output(
      v.pipe(
        v.partial(v.object({ message: v.pipe(v.string(), v.description('Health status')) })),
        v.metadata({ examples: [{ message: 'healthy' }] }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getShipmentReportsV4Version: t.procedure
    .output(
      v.pipe(
        v.any(),
        v.description(
          'OK\nService returns its current version number\nschema:\n    type: object\n    properties:\n        "service-name":\n            type: string\n            description: Version of service\n    example:\n        servicename: "1.0.0"\n',
        ),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getShipmentReportsV4ShipmentReportIdStatus: t.procedure
    .input(
      v.object({
        shipmentReportId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^SHPR-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/),
          ),
          v.description('Shipment report ID'),
        ),
      }),
    )
    .output(
      v.strictObject({
        error: v.optional(
          v.object({
            code: v.pipe(v.pipe(v.number(), v.integer()), v.description('An HTTP status code')),
            details: v.optional(
              v.pipe(
                v.any(),
                v.description('An optional object containing more information about the error'),
              ),
            ),
            error: v.pipe(v.string(), v.description('An HTTP error description')),
            id: v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
              v.description('An error ID that allows you to trace the error details'),
            ),
            message: v.optional(
              v.pipe(v.string(), v.description('Descriptive text that explains the error')),
            ),
          }),
        ),
        status: v.picklist(['completed', 'failed', 'ongoing', 'pending']),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getShipmentReportsV4ShipmentReportIdSummary: t.procedure
    .input(
      v.object({
        shipmentReportId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^SHPR-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/),
          ),
          v.description('Shipment report ID'),
        ),
      }),
    )
    .output(
      v.strictObject({
        completedAt: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('When generation of the shipment report was completed.\n'),
        ),
        createdAt: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('When generation of the shipment report was started.\n'),
        ),
        totalLocationCount: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Count of locations over all segment plans in the shipment report.\n'),
        ),
        totalSegmentPlanCount: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Count of segment plans in the shipments report.\n'),
        ),
        totalSegmentsCount: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Count of segments over all segment plans in the shipment report.\n'),
        ),
        totalShipmentPlanCount: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Count of shipment plans in the shipments report.\n'),
        ),
        totalShipmentsCount: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Count of shipments over all shipment plans in the shipment report.\n'),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getShipmentReportsV4ShipmentReportIdMetric: t.procedure
    .input(
      v.object({
        metric: v.picklist([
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
        shipmentReportId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^SHPR-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/),
          ),
          v.description('Shipment report ID'),
        ),
        pageToken: v.optional(v.string()),
        limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)), 100),
        sort: v.optional(v.pipe(v.string(), v.regex(/^(avg|val):(asc|desc)$/))),
      }),
    )
    .output(
      v.partial(
        v.object({
          count: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(100)),
            v.description('Number of items returned in the response'),
          ),
          items: v.array(
            v.partial(
              v.object({
                ids: v.pipe(
                  v.partial(
                    v.strictObject({
                      locationId: v.pipe(
                        v.pipe(
                          v.string(),
                          v.regex(
                            /^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
                          ),
                        ),
                        v.description('Location ID'),
                      ),
                      segmentId: v.pipe(
                        v.pipe(
                          v.string(),
                          v.regex(
                            /^SEG-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
                          ),
                        ),
                        v.description('Segment ID'),
                      ),
                      segmentPlanId: v.pipe(
                        v.pipe(
                          v.string(),
                          v.regex(
                            /^SEGP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
                          ),
                        ),
                        v.description('Segment plan ID'),
                      ),
                      shipmentId: v.pipe(
                        v.pipe(
                          v.string(),
                          v.regex(
                            /^SHP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
                          ),
                        ),
                        v.description('Shipment ID'),
                      ),
                      shipmentPlanId: v.pipe(
                        v.pipe(
                          v.string(),
                          v.regex(
                            /^SHPP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
                          ),
                        ),
                        v.description('Shipment plan ID'),
                      ),
                    }),
                  ),
                  v.description(
                    'Combination of shipmentId, shipmentPlanId, segmentId, segmentPlanId or locationId based on\nthe given metric.\n',
                  ),
                ),
                statistics: v.pipe(
                  v.partial(
                    v.strictObject({
                      avg: v.pipe(
                        v.number(),
                        v.description('Average value taken over metric values.\n'),
                      ),
                      val: v.pipe(v.number(), v.description('Value of a metric.\n')),
                    }),
                  ),
                  v.description('Calculated statistics of the given metric.\n'),
                ),
                statisticsCount: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description('How many inputs were used to calculate the given metric.\n'),
                ),
              }),
            ),
          ),
          limit: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)),
            v.description('Maximum number of items as specified in request'),
          ),
          nextPageToken: v.pipe(
            v.string(),
            v.description('Token to fetch the next page (if exists)'),
          ),
          total: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(0)),
            v.description('Total number of items'),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
