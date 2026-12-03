import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const shipmentReportsRouter = t.router({
  postShipmentReportsV4: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getShipmentReportsV4Health: t.procedure
    .output(
      z
        .object({ message: z.string().meta({ description: 'Health status' }).exactOptional() })
        .meta({ examples: [{ message: 'healthy' }] }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getShipmentReportsV4Version: t.procedure
    .output(
      z
        .any()
        .meta({
          description:
            'OK\nService returns its current version number\nschema:\n    type: object\n    properties:\n        "service-name":\n            type: string\n            description: Version of service\n    example:\n        servicename: "1.0.0"\n',
        }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getShipmentReportsV4ShipmentReportIdStatus: t.procedure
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
              .meta({
                description: 'An optional object containing more information about the error',
              })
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getShipmentReportsV4ShipmentReportIdSummary: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getShipmentReportsV4ShipmentReportIdMetric: t.procedure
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
        limit: z.int().min(1).max(100).default(100).exactOptional(),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
