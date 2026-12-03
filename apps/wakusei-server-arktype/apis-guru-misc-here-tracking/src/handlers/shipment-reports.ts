import { os } from '@orpc/server'
import { type } from 'arktype'

export const postShipmentReportsV4 = os
  .route({
    method: 'POST',
    path: '/shipment-reports/v4',
    tags: ['Shipment Reports'],
    summary: 'Starts shipment report generation',
    description:
      'This endpoint starts the shipment report generation. One can specify which shipments to include\nin the shipments report by using the filters in the request body. The response contains the generated\nshipment report ID `shipmentReportId`.\n\nAfter the shipment report generation has been requested, the status of the shipment report generation\ncan be checked by using the `/shipment-reports/v4/{shipmentReportId}/status` endpoint.\n',
    successStatus: 202,
    successDescription:
      "Accepted\n\nThe shipment reports generation started successfully. Use the `shipmentReportId` for checking\nthe status of the generation, and once it's generated, it can be used for fetching the metrics.\n",
  })
  .input(
    type({
      'projectId?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
        .describe(
          'Project ID.\nAny HERE Tracking user must be a member of a Tracking project.\nThe project ID can be implicitly resolved if the user calling the API is a member of a single project.\nIf the user is a member of multiple projects, the `projectId` query parameter needs to be specified explicitly.\n',
        ),
      'endedAfter?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        'Include successfully completed shipments of each shipment plan into the shipment report generation\nwhich ended after the provided date.\n',
      ),
      'endedBefore?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        'Include successfully completed shipments of each shipment plan into the shipment report generation\nwhich ended before the provided date.\n',
      ),
      'shipmentPlanIds?': type(
        type(
          type('string')
            .and(/^SHPP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
            .describe('Shipment plan ID'),
        ).array(),
      )
        .and(type('1 <= unknown[] <= 100'))
        .describe(
          'Provide array of shipment plan ids to include into the shipment report. If just a single shipment plan id is\ngiven, then the shipment report will include only metrics and shipments for the given shipment plan. If none\nis given, then the shipment report will include all shipment plans.\n',
        ),
      'startedAfter?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        'Include successfully completed shipments of each shipment plan into the shipment report generation\nwhich started after the provided date.\n',
      ),
      'startedBefore?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        'Include successfully completed shipments of each shipment plan into the shipment report generation\nwhich started before the provided date.\n',
      ),
    }),
  )
  .output(
    type({
      shipmentReportId: type('string')
        .and(/^SHPR-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
        .describe('Shipment report ID'),
      '+': 'reject',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getShipmentReportsV4Health = os
  .route({
    method: 'GET',
    path: '/shipment-reports/v4/health',
    tags: ['Shipment Reports'],
    summary: 'Gets service health',
    successDescription: 'OK\n\nThe service is performing as expected\n',
  })
  .output(type({ 'message?': type('string').describe('Health status') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getShipmentReportsV4Version = os
  .route({
    method: 'GET',
    path: '/shipment-reports/v4/version',
    tags: ['Shipment Reports'],
    summary: 'Gets service version',
    successDescription: 'Success\n',
  })
  .output(
    type('unknown').describe(
      'OK\nService returns its current version number\nschema:\n    type: object\n    properties:\n        "service-name":\n            type: string\n            description: Version of service\n    example:\n        servicename: "1.0.0"\n',
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getShipmentReportsV4ShipmentReportIdStatus = os
  .route({
    method: 'GET',
    path: '/shipment-reports/v4/{shipmentReportId}/status',
    tags: ['Shipment Reports'],
    summary: 'Gets status of generation of the shipment report',
    description:
      'Use the `shipmentReportId` as a path parameter for fetching the status of the generation of the\nshipment report.\n',
    successDescription: 'Success\n',
  })
  .input(
    type({
      shipmentReportId: type('string')
        .and(/^SHPR-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
        .describe('Shipment report ID'),
    }),
  )
  .output(
    type({
      'error?': type({
        code: type('number.integer').describe('An HTTP status code'),
        'details?': type('unknown').describe(
          'An optional object containing more information about the error',
        ),
        error: type('string').describe('An HTTP error description'),
        id: type('string.uuid').describe('An error ID that allows you to trace the error details'),
        'message?': type('string').describe('Descriptive text that explains the error'),
      }),
      status: "'completed' | 'failed' | 'ongoing' | 'pending'",
      '+': 'reject',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getShipmentReportsV4ShipmentReportIdSummary = os
  .route({
    method: 'GET',
    path: '/shipment-reports/v4/{shipmentReportId}/summary',
    tags: ['Shipment Reports'],
    summary: 'Gets summary of the shipment report',
    description:
      'After the shipment report generation is completed, use the\n`shipmentReportId` as a path parameter for fetching\nthe summary of the shipment report.\n\nThe summary contains general information about the locations, shipments, shipment plans,\nsegments, and segment plans which were used in the generation of the shipment report. It also includes the time\nwhen the shipment report generation started, and when it ended.\n',
    successDescription: 'Success\n',
  })
  .input(
    type({
      shipmentReportId: type('string')
        .and(/^SHPR-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
        .describe('Shipment report ID'),
    }),
  )
  .output(
    type({
      completedAt: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('When generation of the shipment report was completed.\n'),
      createdAt: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('When generation of the shipment report was started.\n'),
      totalLocationCount: type('number.integer').describe(
        'Count of locations over all segment plans in the shipment report.\n',
      ),
      totalSegmentPlanCount: type('number.integer').describe(
        'Count of segment plans in the shipments report.\n',
      ),
      totalSegmentsCount: type('number.integer').describe(
        'Count of segments over all segment plans in the shipment report.\n',
      ),
      totalShipmentPlanCount: type('number.integer').describe(
        'Count of shipment plans in the shipments report.\n',
      ),
      totalShipmentsCount: type('number.integer').describe(
        'Count of shipments over all shipment plans in the shipment report.\n',
      ),
      '+': 'reject',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getShipmentReportsV4ShipmentReportIdMetric = os
  .route({
    method: 'GET',
    path: '/shipment-reports/v4/{shipmentReportId}/{metric}',
    tags: ['Shipment Reports'],
    summary: 'Gets metrics of the shipment report',
    description:
      'Get the shipment report metric by using the `shipmentReportId` and a `metric` parameters.\n\nShipment report metrics can be requested only after the shipment\nreport generation has been completed.\n',
    successDescription: 'Success\n',
  })
  .input(
    type({
      metric: type(
        "'shipmentPlanPunctualityAtOrigin' | 'shipmentPlanPunctualityAtDestination' | 'segmentPlanPunctualityAtOrigin' | 'segmentPlanPunctualityAtDestination' | 'shipmentPunctualityAtOrigin' | 'shipmentPunctualityAtDestination' | 'segmentPunctualityAtOrigin' | 'segmentPunctualityAtDestination' | 'locationDwelling'",
      ),
      shipmentReportId: type('string')
        .and(/^SHPR-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
        .describe('Shipment report ID'),
      'pageToken?': type('string'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'sort?': type('string').and(/^(avg|val):(asc|desc)$/),
    }),
  )
  .output(
    type({
      'count?': type('number.integer >= 0 & number.integer <= 100').describe(
        'Number of items returned in the response',
      ),
      'items?': type(
        type({
          'ids?': type({
            'locationId?': type('string')
              .and(/^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
              .describe('Location ID'),
            'segmentId?': type('string')
              .and(/^SEG-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
              .describe('Segment ID'),
            'segmentPlanId?': type('string')
              .and(/^SEGP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
              .describe('Segment plan ID'),
            'shipmentId?': type('string')
              .and(/^SHP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
              .describe('Shipment ID'),
            'shipmentPlanId?': type('string')
              .and(/^SHPP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
              .describe('Shipment plan ID'),
            '+': 'reject',
          }).describe(
            'Combination of shipmentId, shipmentPlanId, segmentId, segmentPlanId or locationId based on\nthe given metric.\n',
          ),
          'statistics?': type({
            'avg?': type('number').describe('Average value taken over metric values.\n'),
            'val?': type('number').describe('Value of a metric.\n'),
            '+': 'reject',
          }).describe('Calculated statistics of the given metric.\n'),
          'statisticsCount?': type('number.integer').describe(
            'How many inputs were used to calculate the given metric.\n',
          ),
        }),
      ).array(),
      'limit?': type('number.integer >= 1 & number.integer <= 100').describe(
        'Maximum number of items as specified in request',
      ),
      'nextPageToken?': type('string').describe('Token to fetch the next page (if exists)'),
      'total?': type('number.integer >= 0').describe('Total number of items'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
