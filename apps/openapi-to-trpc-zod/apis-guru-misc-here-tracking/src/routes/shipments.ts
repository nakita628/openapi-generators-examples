import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const shipmentsRouter = t.router({
  getShipmentsV4: t.procedure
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
        limit: z.int().min(1).max(100).default(100).exactOptional(),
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
        isSubShipment: z.boolean().exactOptional(),
        createdBefore: z.iso.datetime({ offset: true }).exactOptional(),
        createdAfter: z.iso.datetime({ offset: true }).exactOptional(),
        sort: z
          .xor([
            z
              .string()
              .regex(
                /^(shipmentId|name|status|startedAt|createdAt|endedAt|providedEtd|providedEta|calculatedEtd):(asc|desc)$/,
              ),
            z.array(
              z
                .string()
                .regex(
                  /^(shipmentId|name|status|startedAt|createdAt|endedAt|providedEtd|providedEta|calculatedEtd):(asc|desc)$/,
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
                  .regex(
                    /^SHP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
                  )
                  .meta({ description: 'Shipment ID' }),
                shipmentPlanId: z
                  .string()
                  .regex(
                    /^SHPP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
                  )
                  .meta({
                    description: "A shipment plan's id that the shipment was generated from.",
                  })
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
          total: z
            .int()
            .meta({ description: 'Total number of shipments for query' })
            .exactOptional(),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postShipmentsV4: t.procedure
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
        body: z.xor([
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
              description: z
                .string()
                .max(1000)
                .meta({ description: 'Description of the shipment' })
                .exactOptional(),
              name: z
                .string()
                .max(50)
                .meta({ description: 'Name of the shipment' })
                .exactOptional(),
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
                        .regex(
                          /^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
                        )
                        .meta({ description: 'Destination location of this segment' }),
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
                          description:
                            'ID of the tracking device that produces data for this segment',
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
                  description:
                    'Array of objects each defining the origin and destination of the segment',
                }),
              subShipment: z
                .boolean()
                .default(false)
                .meta({ description: 'Flag telling if shipment is a subShipment.' })
                .exactOptional(),
            })
            .meta({
              description: 'Body for creating a shipment',
              examples: [
                {
                  autoStart: true,
                  description: 'A shipment consisting of four segments',
                  name: 'From Portugal to Panama',
                  ruleIds: [
                    '712dde2c-20e6-4903-82f1-0beb0dd9e4bd',
                    '6d1da24b-5187-42ab-9eb5-1e43c61b6bae',
                  ],
                  segments: [
                    {
                      description: 'From factory to port',
                      destination: 'LOC-7b6b15cc-2307-4875-9f66-99deb5227e92',
                      name: 'Truck transport',
                      origin: 'LOC-54531862-f87a-4b70-99a4-0e8224a56be4',
                      trackingId: 'HERE-540bb24b-0d57-4f8c-aeaf-6c91cd0aff8d',
                      transportMode: 'truck',
                    },
                    {
                      description: 'From port to another port',
                      destination: 'LOC-a2dc2c70-cc3e-4fa5-ac77-4c63558e7f97',
                      name: 'Marine transport',
                      origin: 'LOC-7b6b15cc-2307-4875-9f66-99deb5227e92',
                      trackingId: 'VRTR-8b9fd950-ce19-4aaf-98d5-840a76652658',
                      transportMode: 'sea',
                    },
                    {
                      description: 'From port to storage',
                      destination: 'LOC-733deb91-efa3-41b6-9003-92845866b511',
                      name: 'Truck transport',
                      origin: 'LOC-a2dc2c70-cc3e-4fa5-ac77-4c63558e7f97',
                      trackingId: 'HERE-540bb24b-0d57-4f8c-aeaf-6c91cd0aff8d',
                      transportMode: 'truck',
                    },
                  ],
                  subShipment: false,
                },
              ],
            }),
          z
            .strictObject({
              shipmentDeparture: z.iso
                .datetime({ offset: true })
                .meta({
                  description:
                    'ETD of the shipment instance. Used to calculate the ETDs and ETAs of all the segments based on the segment durations defined in the plan.',
                })
                .exactOptional(),
              shipmentPlanId: z
                .string()
                .regex(/^SHPP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
                .meta({ description: 'Shipment plan ID' }),
            })
            .meta({
              description: 'Create shipment from an existing shipment plan',
              examples: [
                {
                  shipmentDeparture: '2020-10-23T11:40:01Z',
                  shipmentPlanId: 'SHPP-cfd35027-720f-4196-849b-6e97028b66bd',
                },
              ],
            }),
        ]),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteShipmentsV4: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getShipmentsV4Health: t.procedure
    .output(
      z
        .object({ message: z.string().meta({ description: 'Health status' }).exactOptional() })
        .meta({ examples: [{ message: 'healthy' }] }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getShipmentsV4Plans: t.procedure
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
        limit: z.int().min(1).max(100).default(100).exactOptional(),
        name: z.string().exactOptional(),
        shipmentPlanId: z.string().exactOptional(),
        locationId: z.string().exactOptional(),
        createdBefore: z.iso.datetime({ offset: true }).exactOptional(),
        createdAfter: z.iso.datetime({ offset: true }).exactOptional(),
        isSubShipment: z.boolean().exactOptional(),
        sort: z
          .xor([
            z.string().regex(/^(shipmentPlanId|name|createdAt):(asc|desc)$/),
            z.array(z.string().regex(/^(shipmentPlanId|name|createdAt):(asc|desc)$/)),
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
                .meta({
                  description: 'Timestamp indicating when the shipment plan has been created',
                })
                .exactOptional(),
              description: z
                .string()
                .max(1000)
                .meta({ description: 'Description of the shipment' })
                .exactOptional(),
              name: z
                .string()
                .max(50)
                .meta({ description: 'Name of the shipment' })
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postShipmentsV4Plans: t.procedure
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
        body: z.xor([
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
              description: z
                .string()
                .max(1000)
                .meta({ description: 'Description of the shipment' })
                .exactOptional(),
              name: z
                .string()
                .max(50)
                .meta({ description: 'Name of the shipment' })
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
                        .regex(
                          /^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
                        )
                        .meta({ description: 'Destination location of this segment' }),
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
                        .meta({ description: 'Origin location of this segment' }),
                      trackingId: z
                        .string()
                        .min(1)
                        .max(50)
                        .meta({
                          description:
                            'ID of the tracking device that produces data for this segment',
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
                          durationS: 28800,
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
                  description:
                    'Array of objects each defining the origin and destination of the segment',
                }),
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
                  description: 'A shipment consisting of four segments',
                  name: 'From Portugal to Panama',
                  segments: [
                    {
                      description: 'From factory to port',
                      destination: 'LOC-7b6b15cc-2307-4875-9f66-99deb5227e92',
                      durationS: 10800,
                      name: 'Truck transport',
                      origin: 'LOC-54531862-f87a-4b70-99a4-0e8224a56be4',
                      trackingId: 'HERE-540bb24b-0d57-4f8c-aeaf-6c91cd0aff8d',
                      transportMode: 'truck',
                    },
                    {
                      description: 'From port to another port',
                      destination: 'LOC-a2dc2c70-cc3e-4fa5-ac77-4c63558e7f97',
                      durationS: 129600,
                      name: 'Marine transport',
                      origin: 'LOC-7b6b15cc-2307-4875-9f66-99deb5227e92',
                      trackingId: 'VRTR-8b9fd950-ce19-4aaf-98d5-840a76652658',
                      transportMode: 'sea',
                    },
                    {
                      description: 'From port to storage',
                      destination: 'LOC-733deb91-efa3-41b6-9003-92845866b511',
                      durationS: 7200,
                      name: 'Truck transport',
                      origin: 'LOC-a2dc2c70-cc3e-4fa5-ac77-4c63558e7f97',
                      trackingId: 'HERE-540bb24b-0d57-4f8c-aeaf-6c91cd0aff8d',
                      transportMode: 'truck',
                    },
                  ],
                  subShipment: false,
                },
              ],
            }),
          z
            .strictObject({
              options: z
                .object({
                  calculateDurationsFrom: z
                    .enum(['actuals', 'providedEstimate', 'calculatedEstimate'])
                    .meta({
                      description:
                        'If defined, the durations of the segments in the plan will be based on the durations of the segments of the provided shipment',
                    })
                    .exactOptional(),
                  copyTrackingIds: z
                    .boolean()
                    .default(false)
                    .meta({
                      description:
                        'If set to `true`, trackingIds in the segments of the provided shipment are copied to the plan',
                    })
                    .exactOptional(),
                })
                .meta({ description: 'Optional parameters for plan creation' })
                .exactOptional(),
              shipmentId: z
                .string()
                .regex(/^SHP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
                .meta({ description: 'Shipment ID' }),
            })
            .meta({
              examples: [
                {
                  options: { calculateDurationsFrom: 'actuals', copyTrackingIds: true },
                  shipmentId: 'SHP-d306beb9-e110-450e-9f81-3db9de1ac001',
                },
              ],
            }),
        ]),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteShipmentsV4Plans: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getShipmentsV4PlansShipmentPlanId: t.procedure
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteShipmentsV4PlansShipmentPlanId: t.procedure
    .input(
      z.object({
        shipmentPlanId: z
          .string()
          .regex(/^SHPP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
          .meta({ description: 'Shipment plan ID' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchShipmentsV4PlansShipmentPlanId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getShipmentsV4PlansShipmentPlanIdSegmentPlanId: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchShipmentsV4PlansShipmentPlanIdSegmentPlanId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getShipmentsV4Version: t.procedure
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
  getShipmentsV4ShipmentId: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteShipmentsV4ShipmentId: t.procedure
    .input(
      z.object({
        shipmentId: z
          .string()
          .regex(/^SHP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
          .meta({ description: 'Shipment ID' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchShipmentsV4ShipmentId: t.procedure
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
                  .regex(
                    /^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
                  )
                  .meta({ description: 'Destination location of this segment' }),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getShipmentsV4ShipmentIdSegmentId: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchShipmentsV4ShipmentIdSegmentId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getShipmentsV4TrackingIdSegments: t.procedure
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
        limit: z.int().min(1).max(100).default(100).exactOptional(),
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
                shipmentId: z
                  .string()
                  .regex(
                    /^SHP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
                  )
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
