import { os } from '@orpc/server'
import * as z from 'zod'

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
    z.object({
      projectId: z
        .string()
        .min(1)
        .max(50)
        .meta({
          description:
            'Project ID.\nAny HERE Tracking user must be a member of a Tracking project.\nThe project ID can be implicitly resolved if the user calling the API is a member of a single project.\nIf the user is a member of multiple projects, the `projectId` query parameter needs to be specified explicitly.\n',
        })
        .exactOptional(),
      endedAfter: z.iso
        .datetime({ offset: true })
        .meta({
          description:
            'Include successfully completed shipments of each shipment plan into the shipment report generation\nwhich ended after the provided date.\n',
        })
        .exactOptional(),
      endedBefore: z.iso
        .datetime({ offset: true })
        .meta({
          description:
            'Include successfully completed shipments of each shipment plan into the shipment report generation\nwhich ended before the provided date.\n',
        })
        .exactOptional(),
      shipmentPlanIds: z
        .array(
          z
            .string()
            .regex(/^SHPP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
            .meta({ description: 'Shipment plan ID' }),
        )
        .min(1)
        .max(100)
        .meta({
          description:
            'Provide array of shipment plan ids to include into the shipment report. If just a single shipment plan id is\ngiven, then the shipment report will include only metrics and shipments for the given shipment plan. If none\nis given, then the shipment report will include all shipment plans.\n',
        })
        .exactOptional(),
      startedAfter: z.iso
        .datetime({ offset: true })
        .meta({
          description:
            'Include successfully completed shipments of each shipment plan into the shipment report generation\nwhich started after the provided date.\n',
        })
        .exactOptional(),
      startedBefore: z.iso
        .datetime({ offset: true })
        .meta({
          description:
            'Include successfully completed shipments of each shipment plan into the shipment report generation\nwhich started before the provided date.\n',
        })
        .exactOptional(),
    }),
  )
  .output(
    z.strictObject({
      shipmentReportId: z
        .string()
        .regex(/^SHPR-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
        .meta({ description: 'Shipment report ID' }),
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
  .output(
    z
      .object({ message: z.string().meta({ description: 'Health status' }).exactOptional() })
      .meta({ examples: [{ message: 'healthy' }] }),
  )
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
    z
      .any()
      .meta({
        description:
          'OK\nService returns its current version number\nschema:\n    type: object\n    properties:\n        "service-name":\n            type: string\n            description: Version of service\n    example:\n        servicename: "1.0.0"\n',
      }),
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
    z.object({
      shipmentReportId: z
        .string()
        .regex(/^SHPR-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
        .meta({ description: 'Shipment report ID' }),
    }),
  )
  .output(
    z.strictObject({
      error: z
        .object({
          code: z.int().meta({ description: 'An HTTP status code' }),
          details: z
            .any()
            .meta({ description: 'An optional object containing more information about the error' })
            .exactOptional(),
          error: z.string().meta({ description: 'An HTTP error description' }),
          id: z
            .uuid()
            .meta({ description: 'An error ID that allows you to trace the error details' }),
          message: z
            .string()
            .meta({ description: 'Descriptive text that explains the error' })
            .exactOptional(),
        })
        .exactOptional(),
      status: z.enum(['completed', 'failed', 'ongoing', 'pending']),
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
    z.object({
      shipmentReportId: z
        .string()
        .regex(/^SHPR-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
        .meta({ description: 'Shipment report ID' }),
    }),
  )
  .output(
    z.strictObject({
      completedAt: z.iso
        .datetime({ offset: true })
        .meta({ description: 'When generation of the shipment report was completed.\n' }),
      createdAt: z.iso
        .datetime({ offset: true })
        .meta({ description: 'When generation of the shipment report was started.\n' }),
      totalLocationCount: z
        .int()
        .meta({
          description: 'Count of locations over all segment plans in the shipment report.\n',
        }),
      totalSegmentPlanCount: z
        .int()
        .meta({ description: 'Count of segment plans in the shipments report.\n' }),
      totalSegmentsCount: z
        .int()
        .meta({
          description: 'Count of segments over all segment plans in the shipment report.\n',
        }),
      totalShipmentPlanCount: z
        .int()
        .meta({ description: 'Count of shipment plans in the shipments report.\n' }),
      totalShipmentsCount: z
        .int()
        .meta({
          description: 'Count of shipments over all shipment plans in the shipment report.\n',
        }),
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
    z.object({
      metric: z.enum([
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
      shipmentReportId: z
        .string()
        .regex(/^SHPR-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
        .meta({ description: 'Shipment report ID' }),
      pageToken: z.string().exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(100),
        )
        .default(100)
        .exactOptional(),
      sort: z
        .string()
        .regex(/^(avg|val):(asc|desc)$/)
        .exactOptional(),
    }),
  )
  .output(
    z.object({
      count: z
        .int()
        .min(0)
        .max(100)
        .meta({ description: 'Number of items returned in the response' })
        .exactOptional(),
      items: z
        .array(
          z.object({
            ids: z
              .strictObject({
                locationId: z
                  .string()
                  .regex(
                    /^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
                  )
                  .meta({ description: 'Location ID' })
                  .exactOptional(),
                segmentId: z
                  .string()
                  .regex(
                    /^SEG-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
                  )
                  .meta({ description: 'Segment ID' })
                  .exactOptional(),
                segmentPlanId: z
                  .string()
                  .regex(
                    /^SEGP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
                  )
                  .meta({ description: 'Segment plan ID' })
                  .exactOptional(),
                shipmentId: z
                  .string()
                  .regex(
                    /^SHP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
                  )
                  .meta({ description: 'Shipment ID' })
                  .exactOptional(),
                shipmentPlanId: z
                  .string()
                  .regex(
                    /^SHPP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
                  )
                  .meta({ description: 'Shipment plan ID' })
                  .exactOptional(),
              })
              .meta({
                description:
                  'Combination of shipmentId, shipmentPlanId, segmentId, segmentPlanId or locationId based on\nthe given metric.\n',
              })
              .exactOptional(),
            statistics: z
              .strictObject({
                avg: z
                  .number()
                  .meta({ description: 'Average value taken over metric values.\n' })
                  .exactOptional(),
                val: z.number().meta({ description: 'Value of a metric.\n' }).exactOptional(),
              })
              .meta({ description: 'Calculated statistics of the given metric.\n' })
              .exactOptional(),
            statisticsCount: z
              .int()
              .meta({ description: 'How many inputs were used to calculate the given metric.\n' })
              .exactOptional(),
          }),
        )
        .exactOptional(),
      limit: z
        .int()
        .min(1)
        .max(100)
        .meta({ description: 'Maximum number of items as specified in request' })
        .exactOptional(),
      nextPageToken: z
        .string()
        .meta({ description: 'Token to fetch the next page (if exists)' })
        .exactOptional(),
      total: z.int().min(0).meta({ description: 'Total number of items' }).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
