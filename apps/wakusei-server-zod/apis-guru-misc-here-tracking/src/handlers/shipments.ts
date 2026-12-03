import { os } from '@orpc/server'
import * as z from 'zod'

export const getShipmentsV4 = os
  .route({
    method: 'GET',
    path: '/shipments/v4',
    tags: ['Shipments'],
    summary: 'Gets all shipments',
    description: 'Gets all shipments of the project.\n',
    successDescription:
      'Response body contains an array of shipment objects, `count` indicates the number of\nreturned items, `limit` indicates the requested maximum amount of records to be returned\nand `pageToken` is the next page token if available.\n',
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
      pageToken: z.string().exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(100),
        )
        .default(100)
        .exactOptional(),
      status: z.enum(['pending', 'ongoing', 'completed', 'cancelled']).exactOptional(),
      startedBefore: z.iso.datetime({ offset: true }).exactOptional(),
      startedAfter: z.iso.datetime({ offset: true }).exactOptional(),
      endedBefore: z.iso.datetime({ offset: true }).exactOptional(),
      endedAfter: z.iso.datetime({ offset: true }).exactOptional(),
      name: z.string().exactOptional(),
      shipmentPlanId: z
        .string()
        .regex(/^SHPP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
        .meta({ description: 'Shipment plan ID' })
        .exactOptional(),
      shipmentId: z.string().exactOptional(),
      isSubShipment: z.stringbool().exactOptional(),
      createdBefore: z.iso.datetime({ offset: true }).exactOptional(),
      createdAfter: z.iso.datetime({ offset: true }).exactOptional(),
      sort: z
        .union([
          z
            .string()
            .regex(
              /^(shipmentId|name|status|startedAt|createdAt|endedAt|providedEtd|providedEta|calculatedEtd):(asc|desc)$/,
            ),
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z
                .string()
                .regex(
                  /^(shipmentId|name|status|startedAt|createdAt|endedAt|providedEtd|providedEta|calculatedEtd):(asc|desc)$/,
                ),
            ),
          ),
        ])
        .exactOptional(),
    }),
  )
  .output(
    z
      .strictObject({
        count: z
          .int()
          .min(0)
          .max(100)
          .meta({ description: 'Number of items returned in the response' }),
        items: z.array(
          z
            .strictObject({
              autoStart: z
                .boolean()
                .meta({
                  description:
                    'A boolean parameter defining whether the shipment starts upon exiting the first origin\nlocation.\n',
                }),
              calculatedEta: z.iso
                .datetime({ offset: true })
                .meta({ description: 'Calculated  ETA for the shipment' })
                .exactOptional(),
              calculatedEtd: z.iso
                .datetime({ offset: true })
                .meta({ description: 'Calculated ETD for the shipment' })
                .exactOptional(),
              createdAt: z.iso
                .datetime({ offset: true })
                .meta({ description: 'Timestamp indicating when the shipment has been created' })
                .exactOptional(),
              description: z
                .string()
                .max(1000)
                .meta({ description: 'Description of the shipment' })
                .exactOptional(),
              endedAt: z.iso
                .datetime({ offset: true })
                .meta({ description: 'Timestamp indicating when the shipment ended' })
                .exactOptional(),
              name: z
                .string()
                .max(50)
                .meta({ description: 'Name of the shipment' })
                .exactOptional(),
              providedEta: z.iso
                .datetime({ offset: true })
                .meta({ description: 'User provided ETA for the shipment' })
                .exactOptional(),
              providedEtd: z.iso
                .datetime({ offset: true })
                .meta({ description: 'User provided ETD for the shipment' })
                .exactOptional(),
              ruleIds: z
                .array(z.uuid().meta({ description: 'Must be a valid UUIDv4.\n' }))
                .max(10)
                .meta({ description: 'Array of `ruleId`s to associate with the shipment' })
                .exactOptional(),
              segments: z
                .array(
                  z
                    .strictObject({
                      calculatedEta: z.iso
                        .datetime({ offset: true })
                        .meta({ description: 'Calculated  ETA for the segment' })
                        .exactOptional(),
                      calculatedEtd: z.iso
                        .datetime({ offset: true })
                        .meta({ description: 'Calculated ETD for the segment' })
                        .exactOptional(),
                      createdAt: z.iso
                        .datetime({ offset: true })
                        .meta({ description: 'Timestamp indicating when this segment created' })
                        .exactOptional(),
                      description: z
                        .string()
                        .max(1000)
                        .meta({ description: 'Description of the segment' })
                        .exactOptional(),
                      destination: z
                        .string()
                        .regex(
                          /^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
                        )
                        .meta({ description: 'Destination location of this segment' })
                        .exactOptional(),
                      endedAt: z.iso
                        .datetime({ offset: true })
                        .meta({ description: 'Timestamp indicating when this segment ended' })
                        .exactOptional(),
                      name: z
                        .string()
                        .max(50)
                        .meta({ description: 'Name of the segment' })
                        .exactOptional(),
                      origin: z
                        .string()
                        .regex(
                          /^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
                        )
                        .meta({ description: 'Origin location of this segment' })
                        .exactOptional(),
                      providedEta: z.iso
                        .datetime({ offset: true })
                        .meta({ description: 'User provided ETA for the segment' })
                        .exactOptional(),
                      providedEtd: z.iso
                        .datetime({ offset: true })
                        .meta({ description: 'User provided ETD for the segment' })
                        .exactOptional(),
                      segmentId: z
                        .string()
                        .regex(
                          /^SEG-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
                        )
                        .meta({ description: 'Segment ID' })
                        .exactOptional(),
                      startedAt: z.iso
                        .datetime({ offset: true })
                        .meta({ description: 'Timestamp indicating when this segment started' })
                        .exactOptional(),
                      status: z
                        .enum(['pending', 'ongoing', 'completed', 'cancelled'])
                        .meta({ description: 'Status of the segment' })
                        .exactOptional(),
                      trackingId: z
                        .string()
                        .min(1)
                        .max(50)
                        .meta({
                          description:
                            'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`. Alternatively, a valid `shipmentId` may be used.',
                        })
                        .exactOptional(),
                      transportMode: z
                        .enum(['car', 'truck', 'sea', 'air', 'undefined'])
                        .meta({ description: 'Transport mode of the segment' })
                        .exactOptional(),
                    })
                    .meta({
                      description: 'Segment details',
                      examples: [
                        {
                          description: 'From factory to port',
                          destination: 'LOC-7b6b15cc-2307-4875-9f66-99deb5227e92',
                          endedAt: '2020-05-27T11:40:01Z',
                          name: 'Truck transport',
                          origin: 'LOC-54531862-f87a-4b70-99a4-0e8224a56be4',
                          segmentId: 'SEG-156986fa-1ed9-42ab-a022-9ac1a70ae137',
                          startedAt: '2020-05-27T11:40:01Z',
                          status: 'pending',
                          trackingId: 'HERE-540bb24b-0d57-4f8c-aeaf-6c91cd0aff8d',
                          transportMode: 'truck',
                        },
                      ],
                    }),
                )
                .meta({ description: 'Array containing the segment details' }),
              shipmentId: z
                .string()
                .regex(/^SHP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
                .meta({ description: 'Shipment ID' }),
              shipmentPlanId: z
                .string()
                .regex(/^SHPP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
                .meta({ description: "A shipment plan's id that the shipment was generated from." })
                .exactOptional(),
              startedAt: z.iso
                .datetime({ offset: true })
                .meta({ description: 'Timestamp indicating when the shipment started' })
                .exactOptional(),
              status: z
                .enum(['pending', 'ongoing', 'completed', 'cancelled'])
                .meta({ description: 'Status of the shipment' }),
              subShipment: z
                .boolean()
                .meta({ description: 'Flag telling if shipment is a subShipment.' })
                .exactOptional(),
            })
            .meta({
              description: 'Shipment details',
              examples: [
                {
                  autoStart: true,
                  description: 'A shipment consisting of one segment',
                  name: 'From Portugal to Panama',
                  ruleIds: [
                    '712dde2c-20e6-4903-82f1-0beb0dd9e4bd',
                    '6d1da24b-5187-42ab-9eb5-1e43c61b6bae',
                  ],
                  segments: [
                    {
                      description: 'From factory to port',
                      destination: 'LOC-7b6b15cc-2307-4875-9f66-99deb5227e92',
                      endedAt: '2020-05-27T11:40:01Z',
                      name: 'Truck transport',
                      origin: 'LOC-54531862-f87a-4b70-99a4-0e8224a56be4',
                      segmentId: 'SEG-156986fa-1ed9-42ab-a022-9ac1a70ae137',
                      startedAt: '2020-05-27T11:40:01Z',
                      status: 'pending',
                      trackingId: 'HERE-540bb24b-0d57-4f8c-aeaf-6c91cd0aff8d',
                      transportMode: 'truck',
                    },
                  ],
                  shipmentId: 'SHP-d306beb9-e110-450e-9f81-3db9de1ac001',
                  shipmentPlanId: 'SHPP-de2bd93d-a371-4e22-801a-528238d1a33a',
                  status: 'pending',
                  subShipment: false,
                },
              ],
            }),
        ),
        limit: z
          .int()
          .min(1)
          .max(100)
          .meta({ description: 'Maximum number of items as specified in request' }),
        nextPageToken: z
          .string()
          .meta({ description: 'Token to fetch the next page (if exists)' })
          .exactOptional(),
        total: z.int().meta({ description: 'Total number of shipments for query' }).exactOptional(),
      })
      .meta({
        examples: [
          {
            count: 1,
            items: [
              {
                autoStart: true,
                description: 'A shipment consisting of one segment',
                name: 'From Portugal to Panama',
                segments: [
                  {
                    description: 'From factory to port',
                    destination: 'LOC-7b6b15cc-2307-4875-9f66-99deb5227e92',
                    endedAt: '2020-05-27T11:40:01Z',
                    name: 'Truck transport',
                    origin: 'LOC-54531862-f87a-4b70-99a4-0e8224a56be4',
                    segmentId: 'SEG-156986fa-1ed9-42ab-a022-9ac1a70ae137',
                    startedAt: '2020-05-27T11:40:01Z',
                    status: 'pending',
                    trackingId: 'HERE-540bb24b-0d57-4f8c-aeaf-6c91cd0aff8d',
                    transportMode: 'truck',
                  },
                ],
                shipmentId: 'SHP-d306beb9-e110-450e-9f81-3db9de1ac001',
                status: 'pending',
                subShipment: false,
              },
            ],
            limit: 100,
          },
        ],
      }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postShipmentsV4 = os
  .route({
    method: 'POST',
    path: '/shipments/v4',
    tags: ['Shipments'],
    summary: 'Creates a shipment',
    description:
      'Creates a new shipment. A shipment consists of segments each representing a part of the\nlogistics journey. A segment spans from a location to another and each segment may be\nassigned a different tracking device.\n\nThe segments of the shipment must form a continuous chain of locations, that is the origin of a\nsegment must match the destination of a previous segment.\n',
    successStatus: 201,
    successDescription: 'Created.\n\nThe shipment has been successfully created.\n',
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
    }),
  )
  .output(
    z
      .strictObject({
        shipmentId: z
          .string()
          .regex(/^SHP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
          .meta({ description: 'Shipment ID' }),
      })
      .meta({ examples: [{ shipmentId: 'SHP-d306beb9-e110-450e-9f81-3db9de1ac001' }] }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteShipmentsV4 = os
  .route({
    method: 'DELETE',
    path: '/shipments/v4',
    tags: ['Shipments'],
    summary: 'Deletes all shipments',
    description:
      'Deletes all the shipments of the project.\n\nNote that one needs to supply an HTTP header `x-confirm` with the value `true` to force the deletion.\nIf the header is not provided, the request will fail.\n',
    successStatus: 204,
    successDescription: 'Successful (no content).\n\nAll shipments were successfully deleted.\n',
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
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getShipmentsV4Health = os
  .route({
    method: 'GET',
    path: '/shipments/v4/health',
    tags: ['Shipments'],
    summary: 'Gets service health',
    successDescription: 'OK\n\nThe service is performing as expected\n',
  })
  .output(
    z
      .object({ message: z.string().meta({ description: 'Health status' }).exactOptional() })
      .meta({ examples: [{ message: 'healthy' }] }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getShipmentsV4Plans = os
  .route({
    method: 'GET',
    path: '/shipments/v4/plans',
    tags: ['Shipments'],
    summary: 'Lists all shipment plans',
    description: 'Gets all shipment plans of the project.\n',
    successDescription:
      'Response body contains an array of shipment plan objects, `count` indicates the number of\nreturned items, `limit` indicates the requested maximum amount of records to be returned\nand `pageToken` is the next page token if available.\n',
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
      pageToken: z.string().exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(100),
        )
        .default(100)
        .exactOptional(),
      name: z.string().exactOptional(),
      shipmentPlanId: z.string().exactOptional(),
      locationId: z.string().exactOptional(),
      createdBefore: z.iso.datetime({ offset: true }).exactOptional(),
      createdAfter: z.iso.datetime({ offset: true }).exactOptional(),
      isSubShipment: z.stringbool().exactOptional(),
      sort: z
        .union([
          z.string().regex(/^(shipmentPlanId|name|createdAt):(asc|desc)$/),
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string().regex(/^(shipmentPlanId|name|createdAt):(asc|desc)$/)),
          ),
        ])
        .exactOptional(),
    }),
  )
  .output(
    z.strictObject({
      count: z
        .int()
        .min(0)
        .max(100)
        .meta({ description: 'Number of items returned in the response' }),
      items: z.array(
        z
          .strictObject({
            autoStart: z
              .boolean()
              .default(true)
              .meta({
                description:
                  'A boolean parameter defining whether the shipment starts upon exiting the first origin\nlocation.\n',
              })
              .exactOptional(),
            createdAt: z.iso
              .datetime({ offset: true })
              .meta({ description: 'Timestamp indicating when the shipment plan has been created' })
              .exactOptional(),
            description: z
              .string()
              .max(1000)
              .meta({ description: 'Description of the shipment' })
              .exactOptional(),
            name: z.string().max(50).meta({ description: 'Name of the shipment' }).exactOptional(),
            ruleIds: z
              .array(z.uuid().meta({ description: 'Must be a valid UUIDv4.\n' }))
              .max(10)
              .meta({ description: 'Array of `ruleId`s to associate with the shipment' })
              .exactOptional(),
            segments: z
              .array(
                z
                  .strictObject({
                    description: z
                      .string()
                      .max(1000)
                      .meta({ description: 'Description of the segment' })
                      .exactOptional(),
                    destination: z
                      .string()
                      .regex(
                        /^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
                      )
                      .meta({ description: 'Destination location of this segment' })
                      .exactOptional(),
                    durationS: z
                      .int()
                      .min(0)
                      .meta({ description: 'Segment duration in seconds.' })
                      .exactOptional(),
                    name: z
                      .string()
                      .max(50)
                      .meta({ description: 'Name of the segment' })
                      .exactOptional(),
                    origin: z
                      .string()
                      .regex(
                        /^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
                      )
                      .meta({ description: 'Origin location of this segment' })
                      .exactOptional(),
                    segmentPlanId: z
                      .string()
                      .regex(
                        /^SEGP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
                      )
                      .meta({ description: 'Segment plan ID' })
                      .exactOptional(),
                    trackingId: z
                      .string()
                      .min(1)
                      .max(50)
                      .meta({
                        description:
                          'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`.',
                      })
                      .exactOptional(),
                    transportMode: z
                      .enum(['car', 'truck', 'sea', 'air', 'undefined'])
                      .meta({ description: 'Transport mode of the segment' })
                      .exactOptional(),
                  })
                  .meta({
                    description: 'Segment plan details',
                    examples: [
                      {
                        description: 'From factory to port',
                        destination: 'LOC-7b6b15cc-2307-4875-9f66-99deb5227e92',
                        durationS: 28800,
                        name: 'Truck transport',
                        origin: 'LOC-54531862-f87a-4b70-99a4-0e8224a56be4',
                        segmentPlanId: 'SEGP-3253bff4-97ba-4dfa-866c-fa8703902fcf',
                        trackingId: 'HERE-540bb24b-0d57-4f8c-aeaf-6c91cd0aff8d',
                        transportMode: 'truck',
                      },
                    ],
                  }),
              )
              .min(1)
              .max(20)
              .meta({
                description:
                  'Array of objects each defining the origin and destination of the segment',
              }),
            shipmentPlanId: z
              .string()
              .regex(/^SHPP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
              .meta({ description: 'Shipment plan ID' }),
            subShipment: z
              .boolean()
              .default(false)
              .meta({ description: 'Flag telling if shipment is a subShipment.' })
              .exactOptional(),
          })
          .meta({
            examples: [
              {
                autoStart: true,
                createdAt: '2020-05-27T11:40:01Z',
                description: 'A shipment consisting of four segments',
                name: 'From Portugal to Panama',
                ruleIds: [
                  '49716c18-9858-40bb-842a-15bf2ed02c64',
                  'ccc540b3-b2c8-4914-b00f-de518cb56e75',
                ],
                segments: [
                  {
                    description: 'From factory to port',
                    destination: 'LOC-7b6b15cc-2307-4875-9f66-99deb5227e92',
                    durationS: 10800,
                    name: 'Truck transport',
                    origin: 'LOC-54531862-f87a-4b70-99a4-0e8224a56be4',
                    segmentPlanId: 'e19cec4f-445e-41d0-9f0e-d1304ea707d1',
                    trackingId: 'HERE-540bb24b-0d57-4f8c-aeaf-6c91cd0aff8d',
                    transportMode: 'truck',
                  },
                  {
                    description: 'From port to another port',
                    destination: 'LOC-a2dc2c70-cc3e-4fa5-ac77-4c63558e7f97',
                    durationS: 129600,
                    name: 'Marine transport',
                    origin: 'LOC-7b6b15cc-2307-4875-9f66-99deb5227e92',
                    segmentPlanId: '6c668d6b-1eeb-46c2-ba12-31265c346c04',
                    trackingId: 'VRTR-8b9fd950-ce19-4aaf-98d5-840a76652658',
                    transportMode: 'sea',
                  },
                  {
                    description: 'From port to storage',
                    destination: 'LOC-733deb91-efa3-41b6-9003-92845866b511',
                    durationS: 7200,
                    name: 'Truck transport',
                    origin: 'LOC-a2dc2c70-cc3e-4fa5-ac77-4c63558e7f97',
                    segmentPlanId: 'b331cc64-0c83-4347-8a08-bf984675832f',
                    trackingId: 'HERE-540bb24b-0d57-4f8c-aeaf-6c91cd0aff8d',
                    transportMode: 'truck',
                  },
                ],
                shipmentPlanId: 'SHPP-730b08fe-ec44-4e6f-b2b0-1d3cc264981c',
                subShipment: false,
              },
            ],
          }),
      ),
      limit: z
        .int()
        .min(1)
        .max(100)
        .meta({ description: 'Maximum number of items as specified in request' }),
      nextPageToken: z
        .string()
        .meta({ description: 'Token to fetch the next page (if exists)' })
        .exactOptional(),
      total: z.int().min(0).meta({ description: 'Total count of matching results' }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postShipmentsV4Plans = os
  .route({
    method: 'POST',
    path: '/shipments/v4/plans',
    tags: ['Shipments'],
    summary: 'Creates a shipment plan',
    description:
      'Creates a new shipment plan. A shipment plan is a structure that holds information about a\nrecurring shipment. Like a shipment, a shipment plan also consists of segments each\nrepresenting a part of the logistics journey. A segment spans from a location to another and\neach segment may be assigned a different tracking device. The segments of the shipment must form a\ncontinuous chain of locations, that is the origin of a segment must match the destination of a\nprevious segment.\n\nIn addition to shipments, a predefined duration can be assigned to each segment in the plan.\nThis information will be used to calculate the Estimated Time of Departure (ETD) and\nEstimated Time of Arrival (ETA) when instantiating a shipment from a shipment plan.\n',
    successStatus: 201,
    successDescription: 'Created.\n\nThe shipment plan has been successfully created.\n',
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
    }),
  )
  .output(
    z
      .strictObject({
        shipmentPlanId: z
          .string()
          .regex(/^SHPP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
          .meta({ description: 'Shipment plan ID' }),
      })
      .meta({ examples: [{ shipmentPlanId: 'SHPP-de2bd93d-a371-4e22-801a-528238d1a33a' }] }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteShipmentsV4Plans = os
  .route({
    method: 'DELETE',
    path: '/shipments/v4/plans',
    tags: ['Shipments'],
    summary: 'Deletes all shipment plans',
    description:
      'Deletes all shipment plans of the project. Any shipments instantiated from the plans will\npersist, but the references to the parent plans will be removed.\n\nNote that one needs to supply an HTTP header `x-confirm` with the value `true` to force the deletion.\nIf the header is not provided, the request will fail.\n',
    successStatus: 204,
    successDescription:
      'Successful (no content).\n\nAll shipment plans were successfully deleted.\n',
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
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getShipmentsV4PlansShipmentPlanId = os
  .route({
    method: 'GET',
    path: '/shipments/v4/plans/{shipmentPlanId}',
    tags: ['Shipments'],
    summary: 'Gets a shipment plan details',
    description: 'Gets details of a shipment plan identified by the `shipmentPlanId`.\n',
    successDescription: 'Success.\n\nThe shipment plan information was returned\n',
  })
  .input(
    z.object({
      shipmentPlanId: z
        .string()
        .regex(/^SHPP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
        .meta({ description: 'Shipment plan ID' }),
    }),
  )
  .output(
    z
      .strictObject({
        autoStart: z
          .boolean()
          .default(true)
          .meta({
            description:
              'A boolean parameter defining whether the shipment starts upon exiting the first origin\nlocation.\n',
          })
          .exactOptional(),
        createdAt: z.iso
          .datetime({ offset: true })
          .meta({ description: 'Timestamp indicating when the shipment plan has been created' })
          .exactOptional(),
        description: z
          .string()
          .max(1000)
          .meta({ description: 'Description of the shipment' })
          .exactOptional(),
        name: z.string().max(50).meta({ description: 'Name of the shipment' }).exactOptional(),
        ruleIds: z
          .array(z.uuid().meta({ description: 'Must be a valid UUIDv4.\n' }))
          .max(10)
          .meta({ description: 'Array of `ruleId`s to associate with the shipment' })
          .exactOptional(),
        segments: z
          .array(
            z
              .strictObject({
                description: z
                  .string()
                  .max(1000)
                  .meta({ description: 'Description of the segment' })
                  .exactOptional(),
                destination: z
                  .string()
                  .regex(
                    /^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
                  )
                  .meta({ description: 'Destination location of this segment' })
                  .exactOptional(),
                durationS: z
                  .int()
                  .min(0)
                  .meta({ description: 'Segment duration in seconds.' })
                  .exactOptional(),
                name: z
                  .string()
                  .max(50)
                  .meta({ description: 'Name of the segment' })
                  .exactOptional(),
                origin: z
                  .string()
                  .regex(
                    /^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
                  )
                  .meta({ description: 'Origin location of this segment' })
                  .exactOptional(),
                segmentPlanId: z
                  .string()
                  .regex(
                    /^SEGP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
                  )
                  .meta({ description: 'Segment plan ID' })
                  .exactOptional(),
                trackingId: z
                  .string()
                  .min(1)
                  .max(50)
                  .meta({
                    description:
                      'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`.',
                  })
                  .exactOptional(),
                transportMode: z
                  .enum(['car', 'truck', 'sea', 'air', 'undefined'])
                  .meta({ description: 'Transport mode of the segment' })
                  .exactOptional(),
              })
              .meta({
                description: 'Segment plan details',
                examples: [
                  {
                    description: 'From factory to port',
                    destination: 'LOC-7b6b15cc-2307-4875-9f66-99deb5227e92',
                    durationS: 28800,
                    name: 'Truck transport',
                    origin: 'LOC-54531862-f87a-4b70-99a4-0e8224a56be4',
                    segmentPlanId: 'SEGP-3253bff4-97ba-4dfa-866c-fa8703902fcf',
                    trackingId: 'HERE-540bb24b-0d57-4f8c-aeaf-6c91cd0aff8d',
                    transportMode: 'truck',
                  },
                ],
              }),
          )
          .min(1)
          .max(20)
          .meta({
            description: 'Array of objects each defining the origin and destination of the segment',
          }),
        shipmentPlanId: z
          .string()
          .regex(/^SHPP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
          .meta({ description: 'Shipment plan ID' }),
        subShipment: z
          .boolean()
          .default(false)
          .meta({ description: 'Flag telling if shipment is a subShipment.' })
          .exactOptional(),
      })
      .meta({
        examples: [
          {
            autoStart: true,
            createdAt: '2020-05-27T11:40:01Z',
            description: 'A shipment consisting of four segments',
            name: 'From Portugal to Panama',
            ruleIds: [
              '49716c18-9858-40bb-842a-15bf2ed02c64',
              'ccc540b3-b2c8-4914-b00f-de518cb56e75',
            ],
            segments: [
              {
                description: 'From factory to port',
                destination: 'LOC-7b6b15cc-2307-4875-9f66-99deb5227e92',
                durationS: 10800,
                name: 'Truck transport',
                origin: 'LOC-54531862-f87a-4b70-99a4-0e8224a56be4',
                segmentPlanId: 'e19cec4f-445e-41d0-9f0e-d1304ea707d1',
                trackingId: 'HERE-540bb24b-0d57-4f8c-aeaf-6c91cd0aff8d',
                transportMode: 'truck',
              },
              {
                description: 'From port to another port',
                destination: 'LOC-a2dc2c70-cc3e-4fa5-ac77-4c63558e7f97',
                durationS: 129600,
                name: 'Marine transport',
                origin: 'LOC-7b6b15cc-2307-4875-9f66-99deb5227e92',
                segmentPlanId: '6c668d6b-1eeb-46c2-ba12-31265c346c04',
                trackingId: 'VRTR-8b9fd950-ce19-4aaf-98d5-840a76652658',
                transportMode: 'sea',
              },
              {
                description: 'From port to storage',
                destination: 'LOC-733deb91-efa3-41b6-9003-92845866b511',
                durationS: 7200,
                name: 'Truck transport',
                origin: 'LOC-a2dc2c70-cc3e-4fa5-ac77-4c63558e7f97',
                segmentPlanId: 'b331cc64-0c83-4347-8a08-bf984675832f',
                trackingId: 'HERE-540bb24b-0d57-4f8c-aeaf-6c91cd0aff8d',
                transportMode: 'truck',
              },
            ],
            shipmentPlanId: 'SHPP-730b08fe-ec44-4e6f-b2b0-1d3cc264981c',
            subShipment: false,
          },
        ],
      }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteShipmentsV4PlansShipmentPlanId = os
  .route({
    method: 'DELETE',
    path: '/shipments/v4/plans/{shipmentPlanId}',
    tags: ['Shipments'],
    summary: 'Deletes a shipment plan',
    description:
      'Deletes a shipment plan identified by the `shipmentPlanId`.\n\nAny shipment instantiated from the plan will persist, but the\nreference to the parent plan will be removed.\n',
    successStatus: 204,
    successDescription: 'Successful (no content).\n\nThe shipment plan was successfully deleted.\n',
  })
  .input(
    z.object({
      shipmentPlanId: z
        .string()
        .regex(/^SHPP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
        .meta({ description: 'Shipment plan ID' }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchShipmentsV4PlansShipmentPlanId = os
  .route({
    method: 'PATCH',
    path: '/shipments/v4/plans/{shipmentPlanId}',
    tags: ['Shipments'],
    summary: 'Updates a shipment plan details',
    description:
      'Updates details of a shipment plan identified by the `shipmentPlanId`.\nThis is a partial update, meaning that only the provided\nfields will be updated. If `ruleIds` field is specified, it will replace\nthe existing rules currently associated with the shipment plan.\n\n***Note***:\n`segments` cannot be edited through this API. Changing the order of the segments in a plan\nwould cause shipments created from earlier versions of the plan diverge from a shipment\ninstantiated from the new plan with different segment structure. Individual segments can\nstill be updated via the `shipments/v4/plans/{shipmentPlanId}/{segmentPlanId}` endpoint.\n',
    successStatus: 204,
    successDescription: 'Successful (no content)\n\nThe shipment plan information was updated\n',
  })
  .input(
    z.object({
      shipmentPlanId: z
        .string()
        .regex(/^SHPP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
        .meta({ description: 'Shipment plan ID' }),
      autoStart: z
        .boolean()
        .meta({
          description:
            'A boolean parameter defining whether the shipment starts upon exiting the first origin\nlocation.\n',
        })
        .exactOptional(),
      description: z
        .string()
        .max(1000)
        .meta({ description: 'Description of the shipment' })
        .exactOptional(),
      name: z.string().max(50).meta({ description: 'Name of the shipment' }).exactOptional(),
      ruleIds: z
        .array(z.uuid().meta({ description: 'Must be a valid UUIDv4.\n' }))
        .max(10)
        .meta({ description: 'Array of `ruleId`s to associate with the shipment' })
        .exactOptional(),
      subShipment: z
        .boolean()
        .meta({ description: 'Flag telling if shipment is a subShipment.' })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getShipmentsV4PlansShipmentPlanIdSegmentPlanId = os
  .route({
    method: 'GET',
    path: '/shipments/v4/plans/{shipmentPlanId}/{segmentPlanId}',
    tags: ['Shipments'],
    summary: 'Gets a segment plan details',
    description: 'Gets details of a segment plan identified by the `segmentPlanId`.\n',
    successDescription: 'Success.\n\nThe segment plan information was returned\n',
  })
  .input(
    z.object({
      shipmentPlanId: z
        .string()
        .regex(/^SHPP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
        .meta({ description: 'Shipment plan ID' }),
      segmentPlanId: z
        .string()
        .regex(/^SEGP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
        .meta({ description: 'Segment plan ID' }),
    }),
  )
  .output(
    z
      .strictObject({
        description: z
          .string()
          .max(1000)
          .meta({ description: 'Description of the segment' })
          .exactOptional(),
        destination: z
          .string()
          .regex(/^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
          .meta({ description: 'Destination location of this segment' })
          .exactOptional(),
        durationS: z
          .int()
          .min(0)
          .meta({ description: 'Segment duration in seconds.' })
          .exactOptional(),
        name: z.string().max(50).meta({ description: 'Name of the segment' }).exactOptional(),
        origin: z
          .string()
          .regex(/^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
          .meta({ description: 'Origin location of this segment' })
          .exactOptional(),
        segmentPlanId: z
          .string()
          .regex(/^SEGP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
          .meta({ description: 'Segment plan ID' })
          .exactOptional(),
        trackingId: z
          .string()
          .min(1)
          .max(50)
          .meta({
            description:
              'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`.',
          })
          .exactOptional(),
        transportMode: z
          .enum(['car', 'truck', 'sea', 'air', 'undefined'])
          .meta({ description: 'Transport mode of the segment' })
          .exactOptional(),
      })
      .meta({
        description: 'Segment plan details',
        examples: [
          {
            description: 'From factory to port',
            destination: 'LOC-7b6b15cc-2307-4875-9f66-99deb5227e92',
            durationS: 28800,
            name: 'Truck transport',
            origin: 'LOC-54531862-f87a-4b70-99a4-0e8224a56be4',
            segmentPlanId: 'SEGP-3253bff4-97ba-4dfa-866c-fa8703902fcf',
            trackingId: 'HERE-540bb24b-0d57-4f8c-aeaf-6c91cd0aff8d',
            transportMode: 'truck',
          },
        ],
      }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchShipmentsV4PlansShipmentPlanIdSegmentPlanId = os
  .route({
    method: 'PATCH',
    path: '/shipments/v4/plans/{shipmentPlanId}/{segmentPlanId}',
    tags: ['Shipments'],
    summary: 'Updates a segment plan details',
    description:
      'Updates details of a segment plan identified by the `segmentPlanId`.\n\nThis is a partial update, meaning that only the provided\nfields will be updated.\n\n***Note***: Updating `origin` and `destination` is prohibited to prevent breaking the chain\nof locations.\n',
    successStatus: 204,
    successDescription: 'Successful (no content)\n\nThe segment plan information was updated\n',
  })
  .input(
    z.object({
      shipmentPlanId: z
        .string()
        .regex(/^SHPP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
        .meta({ description: 'Shipment plan ID' }),
      segmentPlanId: z
        .string()
        .regex(/^SEGP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
        .meta({ description: 'Segment plan ID' }),
      description: z
        .string()
        .max(1000)
        .meta({ description: 'Description of the segment' })
        .exactOptional(),
      durationS: z
        .int()
        .min(0)
        .meta({ description: 'Segment duration in seconds.' })
        .exactOptional(),
      name: z.string().max(50).meta({ description: 'Name of the segment' }).exactOptional(),
      trackingId: z
        .string()
        .min(1)
        .max(50)
        .meta({ description: 'ID of the tracking device that produces data for this segment' })
        .exactOptional(),
      transportMode: z
        .enum(['car', 'truck', 'sea', 'air', 'undefined'])
        .meta({ description: 'Transport mode of the segment' })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getShipmentsV4Version = os
  .route({
    method: 'GET',
    path: '/shipments/v4/version',
    tags: ['Shipments'],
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

export const getShipmentsV4ShipmentId = os
  .route({
    method: 'GET',
    path: '/shipments/v4/{shipmentId}',
    tags: ['Shipments'],
    summary: 'Gets a shipment details',
    description: 'Gets details of a specific shipment identified by the `shipmentId`.\n',
    successDescription: 'Success.\n\nThe shipment information was returned\n',
  })
  .input(
    z.object({
      shipmentId: z
        .string()
        .regex(/^SHP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
        .meta({ description: 'Shipment ID' }),
    }),
  )
  .output(
    z
      .strictObject({
        autoStart: z
          .boolean()
          .meta({
            description:
              'A boolean parameter defining whether the shipment starts upon exiting the first origin\nlocation.\n',
          }),
        calculatedEta: z.iso
          .datetime({ offset: true })
          .meta({ description: 'Calculated  ETA for the shipment' })
          .exactOptional(),
        calculatedEtd: z.iso
          .datetime({ offset: true })
          .meta({ description: 'Calculated ETD for the shipment' })
          .exactOptional(),
        createdAt: z.iso
          .datetime({ offset: true })
          .meta({ description: 'Timestamp indicating when the shipment has been created' })
          .exactOptional(),
        description: z
          .string()
          .max(1000)
          .meta({ description: 'Description of the shipment' })
          .exactOptional(),
        endedAt: z.iso
          .datetime({ offset: true })
          .meta({ description: 'Timestamp indicating when the shipment ended' })
          .exactOptional(),
        name: z.string().max(50).meta({ description: 'Name of the shipment' }).exactOptional(),
        providedEta: z.iso
          .datetime({ offset: true })
          .meta({ description: 'User provided ETA for the shipment' })
          .exactOptional(),
        providedEtd: z.iso
          .datetime({ offset: true })
          .meta({ description: 'User provided ETD for the shipment' })
          .exactOptional(),
        ruleIds: z
          .array(z.uuid().meta({ description: 'Must be a valid UUIDv4.\n' }))
          .max(10)
          .meta({ description: 'Array of `ruleId`s to associate with the shipment' })
          .exactOptional(),
        segments: z
          .array(
            z
              .strictObject({
                calculatedEta: z.iso
                  .datetime({ offset: true })
                  .meta({ description: 'Calculated  ETA for the segment' })
                  .exactOptional(),
                calculatedEtd: z.iso
                  .datetime({ offset: true })
                  .meta({ description: 'Calculated ETD for the segment' })
                  .exactOptional(),
                createdAt: z.iso
                  .datetime({ offset: true })
                  .meta({ description: 'Timestamp indicating when this segment created' })
                  .exactOptional(),
                description: z
                  .string()
                  .max(1000)
                  .meta({ description: 'Description of the segment' })
                  .exactOptional(),
                destination: z
                  .string()
                  .regex(
                    /^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
                  )
                  .meta({ description: 'Destination location of this segment' })
                  .exactOptional(),
                endedAt: z.iso
                  .datetime({ offset: true })
                  .meta({ description: 'Timestamp indicating when this segment ended' })
                  .exactOptional(),
                name: z
                  .string()
                  .max(50)
                  .meta({ description: 'Name of the segment' })
                  .exactOptional(),
                origin: z
                  .string()
                  .regex(
                    /^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
                  )
                  .meta({ description: 'Origin location of this segment' })
                  .exactOptional(),
                providedEta: z.iso
                  .datetime({ offset: true })
                  .meta({ description: 'User provided ETA for the segment' })
                  .exactOptional(),
                providedEtd: z.iso
                  .datetime({ offset: true })
                  .meta({ description: 'User provided ETD for the segment' })
                  .exactOptional(),
                segmentId: z
                  .string()
                  .regex(
                    /^SEG-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
                  )
                  .meta({ description: 'Segment ID' })
                  .exactOptional(),
                startedAt: z.iso
                  .datetime({ offset: true })
                  .meta({ description: 'Timestamp indicating when this segment started' })
                  .exactOptional(),
                status: z
                  .enum(['pending', 'ongoing', 'completed', 'cancelled'])
                  .meta({ description: 'Status of the segment' })
                  .exactOptional(),
                trackingId: z
                  .string()
                  .min(1)
                  .max(50)
                  .meta({
                    description:
                      'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`. Alternatively, a valid `shipmentId` may be used.',
                  })
                  .exactOptional(),
                transportMode: z
                  .enum(['car', 'truck', 'sea', 'air', 'undefined'])
                  .meta({ description: 'Transport mode of the segment' })
                  .exactOptional(),
              })
              .meta({
                description: 'Segment details',
                examples: [
                  {
                    description: 'From factory to port',
                    destination: 'LOC-7b6b15cc-2307-4875-9f66-99deb5227e92',
                    endedAt: '2020-05-27T11:40:01Z',
                    name: 'Truck transport',
                    origin: 'LOC-54531862-f87a-4b70-99a4-0e8224a56be4',
                    segmentId: 'SEG-156986fa-1ed9-42ab-a022-9ac1a70ae137',
                    startedAt: '2020-05-27T11:40:01Z',
                    status: 'pending',
                    trackingId: 'HERE-540bb24b-0d57-4f8c-aeaf-6c91cd0aff8d',
                    transportMode: 'truck',
                  },
                ],
              }),
          )
          .meta({ description: 'Array containing the segment details' }),
        shipmentId: z
          .string()
          .regex(/^SHP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
          .meta({ description: 'Shipment ID' }),
        shipmentPlanId: z
          .string()
          .regex(/^SHPP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
          .meta({ description: "A shipment plan's id that the shipment was generated from." })
          .exactOptional(),
        startedAt: z.iso
          .datetime({ offset: true })
          .meta({ description: 'Timestamp indicating when the shipment started' })
          .exactOptional(),
        status: z
          .enum(['pending', 'ongoing', 'completed', 'cancelled'])
          .meta({ description: 'Status of the shipment' }),
        subShipment: z
          .boolean()
          .meta({ description: 'Flag telling if shipment is a subShipment.' })
          .exactOptional(),
      })
      .meta({
        description: 'Shipment details',
        examples: [
          {
            autoStart: true,
            description: 'A shipment consisting of one segment',
            name: 'From Portugal to Panama',
            ruleIds: [
              '712dde2c-20e6-4903-82f1-0beb0dd9e4bd',
              '6d1da24b-5187-42ab-9eb5-1e43c61b6bae',
            ],
            segments: [
              {
                description: 'From factory to port',
                destination: 'LOC-7b6b15cc-2307-4875-9f66-99deb5227e92',
                endedAt: '2020-05-27T11:40:01Z',
                name: 'Truck transport',
                origin: 'LOC-54531862-f87a-4b70-99a4-0e8224a56be4',
                segmentId: 'SEG-156986fa-1ed9-42ab-a022-9ac1a70ae137',
                startedAt: '2020-05-27T11:40:01Z',
                status: 'pending',
                trackingId: 'HERE-540bb24b-0d57-4f8c-aeaf-6c91cd0aff8d',
                transportMode: 'truck',
              },
            ],
            shipmentId: 'SHP-d306beb9-e110-450e-9f81-3db9de1ac001',
            shipmentPlanId: 'SHPP-de2bd93d-a371-4e22-801a-528238d1a33a',
            status: 'pending',
            subShipment: false,
          },
        ],
      }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteShipmentsV4ShipmentId = os
  .route({
    method: 'DELETE',
    path: '/shipments/v4/{shipmentId}',
    tags: ['Shipments'],
    summary: 'Deletes a shipment',
    description:
      'Deletes a shipment identified by the `shipmentId`.\nAll the data related to the shipment (such as events, associations) will be removed.\n',
    successStatus: 204,
    successDescription: 'Successful (no content).\n\nThe shipment was successfully deleted.\n',
  })
  .input(
    z.object({
      shipmentId: z
        .string()
        .regex(/^SHP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
        .meta({ description: 'Shipment ID' }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchShipmentsV4ShipmentId = os
  .route({
    method: 'PATCH',
    path: '/shipments/v4/{shipmentId}',
    tags: ['Shipments'],
    summary: 'Updates a shipment details',
    description:
      'Updates details of a shipment identified by the `shipmentId`.\nThis is a partial update, meaning that only the provided fields will be updated,\nexcept when updating segments, the whole segments will be replaced fully.\n\nChanging the status of the shipment affects the statuses of the segments. The following\nstatus changes are allowed:\n* `pending` → `ongoing`\n  * changes the status of the first segment to `ongoing`\n* `pending` → `cancelled`\n  * changes the status of all segments to `cancelled`\n* `ongoing` → `cancelled`\n  * cancels the current `ongoing` segment and all the succeeding segments\n* `ongoing` → `completed`\n  * completes the current `ongoing` segment and cancels all the succeeding segments\n\n***Note***:\n`segments` and `autoStart` can be updated via this API call only if the shipment is in\n`pending` state.\n',
    successStatus: 204,
    successDescription: 'Successful (no content)\n\nThe shipment information was updated\n',
  })
  .input(
    z.object({
      shipmentId: z
        .string()
        .regex(/^SHP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
        .meta({ description: 'Shipment ID' }),
      autoStart: z
        .boolean()
        .meta({
          description:
            'A boolean parameter defining whether the shipment starts upon exiting the first origin\nlocation.\n',
        })
        .exactOptional(),
      description: z
        .string()
        .max(1000)
        .meta({ description: 'Description of the shipment' })
        .exactOptional(),
      name: z.string().max(50).meta({ description: 'Name of the shipment' }).exactOptional(),
      providedEta: z.iso
        .datetime({ offset: true })
        .meta({ description: 'ETA for the shipment' })
        .exactOptional(),
      providedEtd: z.iso
        .datetime({ offset: true })
        .meta({ description: 'ETD for the shipment' })
        .exactOptional(),
      ruleIds: z
        .array(z.uuid().meta({ description: 'Must be a valid UUIDv4.\n' }))
        .max(10)
        .meta({ description: 'Array of `ruleId`s to associate with the shipment' })
        .exactOptional(),
      segments: z
        .array(
          z
            .strictObject({
              description: z
                .string()
                .max(1000)
                .meta({ description: 'Description of the segment' })
                .exactOptional(),
              destination: z
                .string()
                .regex(/^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
                .meta({ description: 'Destination location of this segment' }),
              name: z.string().max(50).meta({ description: 'Name of the segment' }).exactOptional(),
              origin: z
                .string()
                .regex(/^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
                .meta({ description: 'Origin location of this segment' }),
              providedEta: z.iso
                .datetime({ offset: true })
                .meta({ description: 'ETA for the segment' })
                .exactOptional(),
              providedEtd: z.iso
                .datetime({ offset: true })
                .meta({ description: 'ETD for the segment' })
                .exactOptional(),
              trackingId: z
                .string()
                .min(1)
                .max(50)
                .meta({
                  description: 'ID of the tracking device that produces data for this segment',
                })
                .exactOptional(),
              transportMode: z
                .enum(['car', 'truck', 'sea', 'air', 'undefined'])
                .meta({ description: 'Transport mode of the segment' }),
            })
            .meta({
              description: 'A segment of a shipment.',
              examples: [
                {
                  description: 'From factory to port',
                  destination: 'LOC-7b6b15cc-2307-4875-9f66-99deb5227e92',
                  name: 'Truck transport',
                  origin: 'LOC-54531862-f87a-4b70-99a4-0e8224a56be4',
                  trackingId: 'HERE-540bb24b-0d57-4f8c-aeaf-6c91cd0aff8d',
                  transportMode: 'truck',
                },
              ],
            }),
        )
        .min(1)
        .max(20)
        .meta({
          description: 'Array of objects each defining the origin and destination of the segment',
        })
        .exactOptional(),
      status: z
        .enum(['pending', 'ongoing', 'completed', 'cancelled'])
        .meta({ description: 'Status of the shipment' })
        .exactOptional(),
      subShipment: z
        .boolean()
        .meta({ description: 'Flag telling if shipment is a subShipment.' })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getShipmentsV4ShipmentIdSegmentId = os
  .route({
    method: 'GET',
    path: '/shipments/v4/{shipmentId}/{segmentId}',
    tags: ['Shipments'],
    summary: 'Gets a segment details',
    description: 'Gets details of a segment identified by the `segmentId`.\n',
    successDescription: 'Success.\n\nThe segment information was returned\n',
  })
  .input(
    z.object({
      shipmentId: z
        .string()
        .regex(/^SHP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
        .meta({ description: 'Shipment ID' }),
      segmentId: z
        .string()
        .regex(/^SEG-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
        .meta({ description: 'Segment ID' }),
    }),
  )
  .output(
    z
      .strictObject({
        calculatedEta: z.iso
          .datetime({ offset: true })
          .meta({ description: 'Calculated  ETA for the segment' })
          .exactOptional(),
        calculatedEtd: z.iso
          .datetime({ offset: true })
          .meta({ description: 'Calculated ETD for the segment' })
          .exactOptional(),
        createdAt: z.iso
          .datetime({ offset: true })
          .meta({ description: 'Timestamp indicating when this segment created' })
          .exactOptional(),
        description: z
          .string()
          .max(1000)
          .meta({ description: 'Description of the segment' })
          .exactOptional(),
        destination: z
          .string()
          .regex(/^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
          .meta({ description: 'Destination location of this segment' })
          .exactOptional(),
        endedAt: z.iso
          .datetime({ offset: true })
          .meta({ description: 'Timestamp indicating when this segment ended' })
          .exactOptional(),
        name: z.string().max(50).meta({ description: 'Name of the segment' }).exactOptional(),
        origin: z
          .string()
          .regex(/^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
          .meta({ description: 'Origin location of this segment' })
          .exactOptional(),
        providedEta: z.iso
          .datetime({ offset: true })
          .meta({ description: 'User provided ETA for the segment' })
          .exactOptional(),
        providedEtd: z.iso
          .datetime({ offset: true })
          .meta({ description: 'User provided ETD for the segment' })
          .exactOptional(),
        segmentId: z
          .string()
          .regex(/^SEG-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
          .meta({ description: 'Segment ID' })
          .exactOptional(),
        startedAt: z.iso
          .datetime({ offset: true })
          .meta({ description: 'Timestamp indicating when this segment started' })
          .exactOptional(),
        status: z
          .enum(['pending', 'ongoing', 'completed', 'cancelled'])
          .meta({ description: 'Status of the segment' })
          .exactOptional(),
        trackingId: z
          .string()
          .min(1)
          .max(50)
          .meta({
            description:
              'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`. Alternatively, a valid `shipmentId` may be used.',
          })
          .exactOptional(),
        transportMode: z
          .enum(['car', 'truck', 'sea', 'air', 'undefined'])
          .meta({ description: 'Transport mode of the segment' })
          .exactOptional(),
      })
      .meta({
        description: 'Segment details',
        examples: [
          {
            description: 'From factory to port',
            destination: 'LOC-7b6b15cc-2307-4875-9f66-99deb5227e92',
            endedAt: '2020-05-27T11:40:01Z',
            name: 'Truck transport',
            origin: 'LOC-54531862-f87a-4b70-99a4-0e8224a56be4',
            segmentId: 'SEG-156986fa-1ed9-42ab-a022-9ac1a70ae137',
            startedAt: '2020-05-27T11:40:01Z',
            status: 'pending',
            trackingId: 'HERE-540bb24b-0d57-4f8c-aeaf-6c91cd0aff8d',
            transportMode: 'truck',
          },
        ],
      }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchShipmentsV4ShipmentIdSegmentId = os
  .route({
    method: 'PATCH',
    path: '/shipments/v4/{shipmentId}/{segmentId}',
    tags: ['Shipments'],
    summary: 'Updates a segment details',
    description:
      'Updates details of a segment identified by the `segmentId`.\n\nThis is a partial update, meaning that only the provided fields\nwill be updated.\n\nChanging the status of a segment affects the statuses of other segments in the shipment. The\nfollowing status changes are allowed:\n* `pending` → `ongoing`\n  * changes previous `pending` segments to `cancelled`\n  * changes previous `ongoing` segment to `completed` (only for the immediate predecessor of\n    this segment)\n  * changes previous `ongoing` segment to `cancelled` (for segments that are not immediate\n    predecessors of this segment)\n  * previous segments in `cancelled` or `completed` states are not affected\n* `pending` || `ongoing` → `cancelled`\n  * no changes for other segments\n* `ongoing` → `completed`\n  * next segment with status `pending` is changed to `ongoing`\n\n***Note***:\n`trackingId` can be updated through this API call only if the segment is in `pending` state.\n',
    successStatus: 204,
    successDescription: 'Successful (no content)\n\nThe segment information was updated\n',
  })
  .input(
    z.object({
      shipmentId: z
        .string()
        .regex(/^SHP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
        .meta({ description: 'Shipment ID' }),
      segmentId: z
        .string()
        .regex(/^SEG-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
        .meta({ description: 'Segment ID' }),
      description: z
        .string()
        .max(1000)
        .meta({ description: 'Description of the segment' })
        .exactOptional(),
      name: z.string().max(50).meta({ description: 'Name of the segment' }).exactOptional(),
      providedEta: z.iso
        .datetime({ offset: true })
        .meta({ description: 'ETA for the segment' })
        .exactOptional(),
      providedEtd: z.iso
        .datetime({ offset: true })
        .meta({ description: 'ETD for the segment' })
        .exactOptional(),
      status: z
        .enum(['pending', 'ongoing', 'completed', 'cancelled'])
        .meta({ description: 'Status of the segment' })
        .exactOptional(),
      trackingId: z
        .string()
        .min(1)
        .max(50)
        .meta({ description: 'ID of the tracking device that produces data for the segment' })
        .exactOptional(),
      transportMode: z
        .enum(['car', 'truck', 'sea', 'air', 'undefined'])
        .meta({ description: 'Transport mode of the segment' })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getShipmentsV4TrackingIdSegments = os
  .route({
    method: 'GET',
    path: '/shipments/v4/{trackingId}/segments',
    tags: ['Shipments'],
    summary: 'Gets segments assigned to a device',
    description:
      'Gets all segments that are assigned to the device with `trackingId` or `shipmentId`.\n',
    successDescription: 'Success.\n\nThe segment information was returned\n',
  })
  .input(
    z.object({
      trackingId: z
        .string()
        .min(1)
        .max(50)
        .meta({
          description:
            'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`. Alternatively, a valid `shipmentId` may be used.',
        }),
      pageToken: z.string().exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(100),
        )
        .default(100)
        .exactOptional(),
      status: z.enum(['pending', 'ongoing', 'completed', 'cancelled']).exactOptional(),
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
          z
            .object({
              calculatedEta: z.iso
                .datetime({ offset: true })
                .meta({ description: 'Calculated  ETA for the segment' })
                .exactOptional(),
              calculatedEtd: z.iso
                .datetime({ offset: true })
                .meta({ description: 'Calculated ETD for the segment' })
                .exactOptional(),
              createdAt: z.iso
                .datetime({ offset: true })
                .meta({ description: 'Timestamp indicating when this segment created' })
                .exactOptional(),
              description: z
                .string()
                .max(1000)
                .meta({ description: 'Description of the segment' })
                .exactOptional(),
              destination: z
                .string()
                .regex(/^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
                .meta({ description: 'Destination location of this segment' })
                .exactOptional(),
              endedAt: z.iso
                .datetime({ offset: true })
                .meta({ description: 'Timestamp indicating when this segment ended' })
                .exactOptional(),
              name: z.string().max(50).meta({ description: 'Name of the segment' }).exactOptional(),
              origin: z
                .string()
                .regex(/^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
                .meta({ description: 'Origin location of this segment' })
                .exactOptional(),
              providedEta: z.iso
                .datetime({ offset: true })
                .meta({ description: 'User provided ETA for the segment' })
                .exactOptional(),
              providedEtd: z.iso
                .datetime({ offset: true })
                .meta({ description: 'User provided ETD for the segment' })
                .exactOptional(),
              segmentId: z
                .string()
                .regex(/^SEG-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
                .meta({ description: 'Segment ID' })
                .exactOptional(),
              shipmentId: z
                .string()
                .regex(/^SHP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
                .meta({ description: 'Shipment ID' })
                .exactOptional(),
              startedAt: z.iso
                .datetime({ offset: true })
                .meta({ description: 'Timestamp indicating when this segment started' })
                .exactOptional(),
              status: z
                .enum(['pending', 'ongoing', 'completed', 'cancelled'])
                .meta({ description: 'Status of the segment' })
                .exactOptional(),
              trackingId: z
                .string()
                .min(1)
                .max(50)
                .meta({
                  description:
                    'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`. Alternatively, a valid `shipmentId` may be used.',
                })
                .exactOptional(),
              transportMode: z
                .enum(['car', 'truck', 'sea', 'air', 'undefined'])
                .meta({ description: 'Transport mode of the segment' })
                .exactOptional(),
            })
            .meta({ description: 'Segment details with shipmentId' }),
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
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
