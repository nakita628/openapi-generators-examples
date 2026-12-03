import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'

const t = initTRPC.create()

export const shipmentsRouter = t.router({
  getShipmentsV4: t.procedure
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
          pageToken: Schema.optionalKey(Schema.String),
          limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(100))),
          status: Schema.optionalKey(
            Schema.Literals(['pending', 'ongoing', 'completed', 'cancelled']),
          ),
          startedBefore: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          startedAfter: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          endedBefore: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          endedAfter: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          name: Schema.optionalKey(Schema.String),
          shipmentPlanId: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^SHPP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
              ),
            ).annotate({ description: 'Shipment plan ID' }),
          ),
          shipmentId: Schema.optionalKey(Schema.String),
          isSubShipment: Schema.optionalKey(Schema.Boolean),
          createdBefore: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          createdAfter: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          sort: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(
                Schema.isPattern(
                  /^(shipmentId|name|status|startedAt|createdAt|endedAt|providedEtd|providedEta|calculatedEtd):(asc|desc)$/,
                ),
              ),
              Schema.Array(
                Schema.String.check(
                  Schema.isPattern(
                    /^(shipmentId|name|status|startedAt|createdAt|endedAt|providedEtd|providedEta|calculatedEtd):(asc|desc)$/,
                  ),
                ),
              ),
            ]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            count: Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(100),
            ).annotate({ description: 'Number of items returned in the response' }),
            items: Schema.Array(
              Schema.StructWithRest(
                Schema.Struct({
                  autoStart: Schema.Boolean.annotate({
                    description:
                      'A boolean parameter defining whether the shipment starts upon exiting the first origin\nlocation.\n',
                  }),
                  calculatedEta: Schema.optionalKey(
                    Schema.String.check(
                      Schema.isPattern(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ).annotate({ description: 'Calculated  ETA for the shipment' }),
                  ),
                  calculatedEtd: Schema.optionalKey(
                    Schema.String.check(
                      Schema.isPattern(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ).annotate({ description: 'Calculated ETD for the shipment' }),
                  ),
                  createdAt: Schema.optionalKey(
                    Schema.String.check(
                      Schema.isPattern(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ).annotate({
                      description: 'Timestamp indicating when the shipment has been created',
                    }),
                  ),
                  description: Schema.optionalKey(
                    Schema.String.check(
                      Schema.makeFilter((input) => [...input].length <= 1000, {
                        expected: 'a string of at most 1000 characters',
                      }),
                    ).annotate({ description: 'Description of the shipment' }),
                  ),
                  endedAt: Schema.optionalKey(
                    Schema.String.check(
                      Schema.isPattern(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ).annotate({ description: 'Timestamp indicating when the shipment ended' }),
                  ),
                  name: Schema.optionalKey(
                    Schema.String.check(
                      Schema.makeFilter((input) => [...input].length <= 50, {
                        expected: 'a string of at most 50 characters',
                      }),
                    ).annotate({ description: 'Name of the shipment' }),
                  ),
                  providedEta: Schema.optionalKey(
                    Schema.String.check(
                      Schema.isPattern(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ).annotate({ description: 'User provided ETA for the shipment' }),
                  ),
                  providedEtd: Schema.optionalKey(
                    Schema.String.check(
                      Schema.isPattern(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ).annotate({ description: 'User provided ETD for the shipment' }),
                  ),
                  ruleIds: Schema.optionalKey(
                    Schema.Array(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Must be a valid UUIDv4.\n',
                      }),
                    )
                      .check(Schema.isMaxLength(10))
                      .annotate({
                        description: 'Array of `ruleId`s to associate with the shipment',
                      }),
                  ),
                  segments: Schema.Array(
                    Schema.StructWithRest(
                      Schema.Struct({
                        calculatedEta: Schema.optionalKey(
                          Schema.String.check(
                            Schema.isPattern(
                              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                            ),
                          ).annotate({ description: 'Calculated  ETA for the segment' }),
                        ),
                        calculatedEtd: Schema.optionalKey(
                          Schema.String.check(
                            Schema.isPattern(
                              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                            ),
                          ).annotate({ description: 'Calculated ETD for the segment' }),
                        ),
                        createdAt: Schema.optionalKey(
                          Schema.String.check(
                            Schema.isPattern(
                              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                            ),
                          ).annotate({
                            description: 'Timestamp indicating when this segment created',
                          }),
                        ),
                        description: Schema.optionalKey(
                          Schema.String.check(
                            Schema.makeFilter((input) => [...input].length <= 1000, {
                              expected: 'a string of at most 1000 characters',
                            }),
                          ).annotate({ description: 'Description of the segment' }),
                        ),
                        destination: Schema.optionalKey(
                          Schema.String.check(
                            Schema.isPattern(
                              /^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
                            ),
                          ).annotate({ description: 'Destination location of this segment' }),
                        ),
                        endedAt: Schema.optionalKey(
                          Schema.String.check(
                            Schema.isPattern(
                              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                            ),
                          ).annotate({
                            description: 'Timestamp indicating when this segment ended',
                          }),
                        ),
                        name: Schema.optionalKey(
                          Schema.String.check(
                            Schema.makeFilter((input) => [...input].length <= 50, {
                              expected: 'a string of at most 50 characters',
                            }),
                          ).annotate({ description: 'Name of the segment' }),
                        ),
                        origin: Schema.optionalKey(
                          Schema.String.check(
                            Schema.isPattern(
                              /^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
                            ),
                          ).annotate({ description: 'Origin location of this segment' }),
                        ),
                        providedEta: Schema.optionalKey(
                          Schema.String.check(
                            Schema.isPattern(
                              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                            ),
                          ).annotate({ description: 'User provided ETA for the segment' }),
                        ),
                        providedEtd: Schema.optionalKey(
                          Schema.String.check(
                            Schema.isPattern(
                              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                            ),
                          ).annotate({ description: 'User provided ETD for the segment' }),
                        ),
                        segmentId: Schema.optionalKey(
                          Schema.String.check(
                            Schema.isPattern(
                              /^SEG-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
                            ),
                          ).annotate({ description: 'Segment ID' }),
                        ),
                        startedAt: Schema.optionalKey(
                          Schema.String.check(
                            Schema.isPattern(
                              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                            ),
                          ).annotate({
                            description: 'Timestamp indicating when this segment started',
                          }),
                        ),
                        status: Schema.optionalKey(
                          Schema.Literals([
                            'pending',
                            'ongoing',
                            'completed',
                            'cancelled',
                          ]).annotate({ description: 'Status of the segment' }),
                        ),
                        trackingId: Schema.optionalKey(
                          Schema.String.check(
                            Schema.makeFilter((input) => [...input].length >= 1, {
                              expected: 'a string of at least 1 character',
                            }),
                            Schema.makeFilter((input) => [...input].length <= 50, {
                              expected: 'a string of at most 50 characters',
                            }),
                          ).annotate({
                            description:
                              'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`. Alternatively, a valid `shipmentId` may be used.',
                          }),
                        ),
                        transportMode: Schema.optionalKey(
                          Schema.Literals(['car', 'truck', 'sea', 'air', 'undefined']).annotate({
                            description: 'Transport mode of the segment',
                          }),
                        ),
                      }),
                      [Schema.Record(Schema.String, Schema.Unknown)],
                    )
                      .check(
                        Schema.makeFilter((input) =>
                          Object.keys(input).every((key) =>
                            [
                              'calculatedEta',
                              'calculatedEtd',
                              'createdAt',
                              'description',
                              'destination',
                              'endedAt',
                              'name',
                              'origin',
                              'providedEta',
                              'providedEtd',
                              'segmentId',
                              'startedAt',
                              'status',
                              'trackingId',
                              'transportMode',
                            ].includes(key),
                          ),
                        ),
                      )
                      .annotate({
                        description: 'Segment details',
                        jsonSchemaExamples: [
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
                  ).annotate({ description: 'Array containing the segment details' }),
                  shipmentId: Schema.String.check(
                    Schema.isPattern(
                      /^SHP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
                    ),
                  ).annotate({ description: 'Shipment ID' }),
                  shipmentPlanId: Schema.optionalKey(
                    Schema.String.check(
                      Schema.isPattern(
                        /^SHPP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
                      ),
                    ).annotate({
                      description: "A shipment plan's id that the shipment was generated from.",
                    }),
                  ),
                  startedAt: Schema.optionalKey(
                    Schema.String.check(
                      Schema.isPattern(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ).annotate({ description: 'Timestamp indicating when the shipment started' }),
                  ),
                  status: Schema.Literals([
                    'pending',
                    'ongoing',
                    'completed',
                    'cancelled',
                  ]).annotate({ description: 'Status of the shipment' }),
                  subShipment: Schema.optionalKey(
                    Schema.Boolean.annotate({
                      description: 'Flag telling if shipment is a subShipment.',
                    }),
                  ),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              )
                .check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) =>
                      [
                        'autoStart',
                        'calculatedEta',
                        'calculatedEtd',
                        'createdAt',
                        'description',
                        'endedAt',
                        'name',
                        'providedEta',
                        'providedEtd',
                        'ruleIds',
                        'segments',
                        'shipmentId',
                        'shipmentPlanId',
                        'startedAt',
                        'status',
                        'subShipment',
                      ].includes(key),
                    ),
                  ),
                )
                .annotate({
                  description: 'Shipment details',
                  jsonSchemaExamples: [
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
            limit: Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            ).annotate({ description: 'Maximum number of items as specified in request' }),
            nextPageToken: Schema.optionalKey(
              Schema.String.annotate({ description: 'Token to fetch the next page (if exists)' }),
            ),
            total: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({
                description: 'Total number of shipments for query',
              }),
            ),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        )
          .check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) =>
                ['count', 'items', 'limit', 'nextPageToken', 'total'].includes(key),
              ),
            ),
          )
          .annotate({
            jsonSchemaExamples: [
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
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postShipmentsV4: t.procedure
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
          body: Schema.Union([
            Schema.StructWithRest(
              Schema.Struct({
                autoStart: Schema.Boolean.pipe(
                  Schema.withDecodingDefault(Effect.succeed(true)),
                ).annotate({
                  description:
                    'A boolean parameter defining whether the shipment starts upon exiting the first origin\nlocation.\n',
                }),
                description: Schema.optionalKey(
                  Schema.String.check(
                    Schema.makeFilter((input) => [...input].length <= 1000, {
                      expected: 'a string of at most 1000 characters',
                    }),
                  ).annotate({ description: 'Description of the shipment' }),
                ),
                name: Schema.optionalKey(
                  Schema.String.check(
                    Schema.makeFilter((input) => [...input].length <= 50, {
                      expected: 'a string of at most 50 characters',
                    }),
                  ).annotate({ description: 'Name of the shipment' }),
                ),
                providedEta: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ).annotate({ description: 'ETA for the shipment' }),
                ),
                providedEtd: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ).annotate({ description: 'ETD for the shipment' }),
                ),
                ruleIds: Schema.optionalKey(
                  Schema.Array(
                    Schema.String.check(Schema.isUUID()).annotate({
                      description: 'Must be a valid UUIDv4.\n',
                    }),
                  )
                    .check(Schema.isMaxLength(10))
                    .annotate({ description: 'Array of `ruleId`s to associate with the shipment' }),
                ),
                segments: Schema.Array(
                  Schema.StructWithRest(
                    Schema.Struct({
                      description: Schema.optionalKey(
                        Schema.String.check(
                          Schema.makeFilter((input) => [...input].length <= 1000, {
                            expected: 'a string of at most 1000 characters',
                          }),
                        ).annotate({ description: 'Description of the segment' }),
                      ),
                      destination: Schema.String.check(
                        Schema.isPattern(
                          /^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
                        ),
                      ).annotate({ description: 'Destination location of this segment' }),
                      name: Schema.optionalKey(
                        Schema.String.check(
                          Schema.makeFilter((input) => [...input].length <= 50, {
                            expected: 'a string of at most 50 characters',
                          }),
                        ).annotate({ description: 'Name of the segment' }),
                      ),
                      origin: Schema.String.check(
                        Schema.isPattern(
                          /^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
                        ),
                      ).annotate({ description: 'Origin location of this segment' }),
                      providedEta: Schema.optionalKey(
                        Schema.String.check(
                          Schema.isPattern(
                            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                          ),
                        ).annotate({ description: 'ETA for the segment' }),
                      ),
                      providedEtd: Schema.optionalKey(
                        Schema.String.check(
                          Schema.isPattern(
                            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                          ),
                        ).annotate({ description: 'ETD for the segment' }),
                      ),
                      trackingId: Schema.optionalKey(
                        Schema.String.check(
                          Schema.makeFilter((input) => [...input].length >= 1, {
                            expected: 'a string of at least 1 character',
                          }),
                          Schema.makeFilter((input) => [...input].length <= 50, {
                            expected: 'a string of at most 50 characters',
                          }),
                        ).annotate({
                          description:
                            'ID of the tracking device that produces data for this segment',
                        }),
                      ),
                      transportMode: Schema.Literals([
                        'car',
                        'truck',
                        'sea',
                        'air',
                        'undefined',
                      ]).annotate({ description: 'Transport mode of the segment' }),
                    }),
                    [Schema.Record(Schema.String, Schema.Unknown)],
                  )
                    .check(
                      Schema.makeFilter((input) =>
                        Object.keys(input).every((key) =>
                          [
                            'description',
                            'destination',
                            'name',
                            'origin',
                            'providedEta',
                            'providedEtd',
                            'trackingId',
                            'transportMode',
                          ].includes(key),
                        ),
                      ),
                    )
                    .annotate({
                      description: 'A segment of a shipment.',
                      jsonSchemaExamples: [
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
                  .check(Schema.isMinLength(1), Schema.isMaxLength(20))
                  .annotate({
                    description:
                      'Array of objects each defining the origin and destination of the segment',
                  }),
                subShipment: Schema.Boolean.pipe(
                  Schema.withDecodingDefault(Effect.succeed(false)),
                ).annotate({ description: 'Flag telling if shipment is a subShipment.' }),
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            )
              .check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) =>
                    [
                      'autoStart',
                      'description',
                      'name',
                      'providedEta',
                      'providedEtd',
                      'ruleIds',
                      'segments',
                      'subShipment',
                    ].includes(key),
                  ),
                ),
              )
              .annotate({
                description: 'Body for creating a shipment',
                jsonSchemaExamples: [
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
            Schema.StructWithRest(
              Schema.Struct({
                shipmentDeparture: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ).annotate({
                    description:
                      'ETD of the shipment instance. Used to calculate the ETDs and ETAs of all the segments based on the segment durations defined in the plan.',
                  }),
                ),
                shipmentPlanId: Schema.String.check(
                  Schema.isPattern(
                    /^SHPP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
                  ),
                ).annotate({ description: 'Shipment plan ID' }),
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            )
              .check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) =>
                    ['shipmentDeparture', 'shipmentPlanId'].includes(key),
                  ),
                ),
              )
              .annotate({
                description: 'Create shipment from an existing shipment plan',
                jsonSchemaExamples: [
                  {
                    shipmentDeparture: '2020-10-23T11:40:01Z',
                    shipmentPlanId: 'SHPP-cfd35027-720f-4196-849b-6e97028b66bd',
                  },
                ],
              }),
          ]),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            shipmentId: Schema.String.check(
              Schema.isPattern(
                /^SHP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
              ),
            ).annotate({ description: 'Shipment ID' }),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        )
          .check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) => ['shipmentId'].includes(key)),
            ),
          )
          .annotate({
            jsonSchemaExamples: [{ shipmentId: 'SHP-d306beb9-e110-450e-9f81-3db9de1ac001' }],
          }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteShipmentsV4: t.procedure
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
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getShipmentsV4Health: t.procedure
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
  getShipmentsV4Plans: t.procedure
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
          pageToken: Schema.optionalKey(Schema.String),
          limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(100))),
          name: Schema.optionalKey(Schema.String),
          shipmentPlanId: Schema.optionalKey(Schema.String),
          locationId: Schema.optionalKey(Schema.String),
          createdBefore: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          createdAfter: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          isSubShipment: Schema.optionalKey(Schema.Boolean),
          sort: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(Schema.isPattern(/^(shipmentPlanId|name|createdAt):(asc|desc)$/)),
              Schema.Array(
                Schema.String.check(
                  Schema.isPattern(/^(shipmentPlanId|name|createdAt):(asc|desc)$/),
                ),
              ),
            ]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            count: Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(100),
            ).annotate({ description: 'Number of items returned in the response' }),
            items: Schema.Array(
              Schema.StructWithRest(
                Schema.Struct({
                  autoStart: Schema.Boolean.pipe(
                    Schema.withDecodingDefault(Effect.succeed(true)),
                  ).annotate({
                    description:
                      'A boolean parameter defining whether the shipment starts upon exiting the first origin\nlocation.\n',
                  }),
                  createdAt: Schema.optionalKey(
                    Schema.String.check(
                      Schema.isPattern(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ).annotate({
                      description: 'Timestamp indicating when the shipment plan has been created',
                    }),
                  ),
                  description: Schema.optionalKey(
                    Schema.String.check(
                      Schema.makeFilter((input) => [...input].length <= 1000, {
                        expected: 'a string of at most 1000 characters',
                      }),
                    ).annotate({ description: 'Description of the shipment' }),
                  ),
                  name: Schema.optionalKey(
                    Schema.String.check(
                      Schema.makeFilter((input) => [...input].length <= 50, {
                        expected: 'a string of at most 50 characters',
                      }),
                    ).annotate({ description: 'Name of the shipment' }),
                  ),
                  ruleIds: Schema.optionalKey(
                    Schema.Array(
                      Schema.String.check(Schema.isUUID()).annotate({
                        description: 'Must be a valid UUIDv4.\n',
                      }),
                    )
                      .check(Schema.isMaxLength(10))
                      .annotate({
                        description: 'Array of `ruleId`s to associate with the shipment',
                      }),
                  ),
                  segments: Schema.Array(
                    Schema.StructWithRest(
                      Schema.Struct({
                        description: Schema.optionalKey(
                          Schema.String.check(
                            Schema.makeFilter((input) => [...input].length <= 1000, {
                              expected: 'a string of at most 1000 characters',
                            }),
                          ).annotate({ description: 'Description of the segment' }),
                        ),
                        destination: Schema.optionalKey(
                          Schema.String.check(
                            Schema.isPattern(
                              /^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
                            ),
                          ).annotate({ description: 'Destination location of this segment' }),
                        ),
                        durationS: Schema.optionalKey(
                          Schema.Number.check(
                            Schema.isInt(),
                            Schema.isGreaterThanOrEqualTo(0),
                          ).annotate({ description: 'Segment duration in seconds.' }),
                        ),
                        name: Schema.optionalKey(
                          Schema.String.check(
                            Schema.makeFilter((input) => [...input].length <= 50, {
                              expected: 'a string of at most 50 characters',
                            }),
                          ).annotate({ description: 'Name of the segment' }),
                        ),
                        origin: Schema.optionalKey(
                          Schema.String.check(
                            Schema.isPattern(
                              /^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
                            ),
                          ).annotate({ description: 'Origin location of this segment' }),
                        ),
                        segmentPlanId: Schema.optionalKey(
                          Schema.String.check(
                            Schema.isPattern(
                              /^SEGP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
                            ),
                          ).annotate({ description: 'Segment plan ID' }),
                        ),
                        trackingId: Schema.optionalKey(
                          Schema.String.check(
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
                        ),
                        transportMode: Schema.optionalKey(
                          Schema.Literals(['car', 'truck', 'sea', 'air', 'undefined']).annotate({
                            description: 'Transport mode of the segment',
                          }),
                        ),
                      }),
                      [Schema.Record(Schema.String, Schema.Unknown)],
                    )
                      .check(
                        Schema.makeFilter((input) =>
                          Object.keys(input).every((key) =>
                            [
                              'description',
                              'destination',
                              'durationS',
                              'name',
                              'origin',
                              'segmentPlanId',
                              'trackingId',
                              'transportMode',
                            ].includes(key),
                          ),
                        ),
                      )
                      .annotate({
                        description: 'Segment plan details',
                        jsonSchemaExamples: [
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
                    .check(Schema.isMinLength(1), Schema.isMaxLength(20))
                    .annotate({
                      description:
                        'Array of objects each defining the origin and destination of the segment',
                    }),
                  shipmentPlanId: Schema.String.check(
                    Schema.isPattern(
                      /^SHPP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
                    ),
                  ).annotate({ description: 'Shipment plan ID' }),
                  subShipment: Schema.Boolean.pipe(
                    Schema.withDecodingDefault(Effect.succeed(false)),
                  ).annotate({ description: 'Flag telling if shipment is a subShipment.' }),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              )
                .check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) =>
                      [
                        'autoStart',
                        'createdAt',
                        'description',
                        'name',
                        'ruleIds',
                        'segments',
                        'shipmentPlanId',
                        'subShipment',
                      ].includes(key),
                    ),
                  ),
                )
                .annotate({
                  jsonSchemaExamples: [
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
            limit: Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            ).annotate({ description: 'Maximum number of items as specified in request' }),
            nextPageToken: Schema.optionalKey(
              Schema.String.annotate({ description: 'Token to fetch the next page (if exists)' }),
            ),
            total: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
              description: 'Total count of matching results',
            }),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) =>
              ['count', 'items', 'limit', 'nextPageToken', 'total'].includes(key),
            ),
          ),
        ),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postShipmentsV4Plans: t.procedure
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
          body: Schema.Union([
            Schema.StructWithRest(
              Schema.Struct({
                autoStart: Schema.Boolean.pipe(
                  Schema.withDecodingDefault(Effect.succeed(true)),
                ).annotate({
                  description:
                    'A boolean parameter defining whether the shipment starts upon exiting the first origin\nlocation.\n',
                }),
                description: Schema.optionalKey(
                  Schema.String.check(
                    Schema.makeFilter((input) => [...input].length <= 1000, {
                      expected: 'a string of at most 1000 characters',
                    }),
                  ).annotate({ description: 'Description of the shipment' }),
                ),
                name: Schema.optionalKey(
                  Schema.String.check(
                    Schema.makeFilter((input) => [...input].length <= 50, {
                      expected: 'a string of at most 50 characters',
                    }),
                  ).annotate({ description: 'Name of the shipment' }),
                ),
                ruleIds: Schema.optionalKey(
                  Schema.Array(
                    Schema.String.check(Schema.isUUID()).annotate({
                      description: 'Must be a valid UUIDv4.\n',
                    }),
                  )
                    .check(Schema.isMaxLength(10))
                    .annotate({ description: 'Array of `ruleId`s to associate with the shipment' }),
                ),
                segments: Schema.Array(
                  Schema.StructWithRest(
                    Schema.Struct({
                      description: Schema.optionalKey(
                        Schema.String.check(
                          Schema.makeFilter((input) => [...input].length <= 1000, {
                            expected: 'a string of at most 1000 characters',
                          }),
                        ).annotate({ description: 'Description of the segment' }),
                      ),
                      destination: Schema.String.check(
                        Schema.isPattern(
                          /^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
                        ),
                      ).annotate({ description: 'Destination location of this segment' }),
                      durationS: Schema.optionalKey(
                        Schema.Number.check(
                          Schema.isInt(),
                          Schema.isGreaterThanOrEqualTo(0),
                        ).annotate({ description: 'Segment duration in seconds.' }),
                      ),
                      name: Schema.optionalKey(
                        Schema.String.check(
                          Schema.makeFilter((input) => [...input].length <= 50, {
                            expected: 'a string of at most 50 characters',
                          }),
                        ).annotate({ description: 'Name of the segment' }),
                      ),
                      origin: Schema.String.check(
                        Schema.isPattern(
                          /^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
                        ),
                      ).annotate({ description: 'Origin location of this segment' }),
                      trackingId: Schema.optionalKey(
                        Schema.String.check(
                          Schema.makeFilter((input) => [...input].length >= 1, {
                            expected: 'a string of at least 1 character',
                          }),
                          Schema.makeFilter((input) => [...input].length <= 50, {
                            expected: 'a string of at most 50 characters',
                          }),
                        ).annotate({
                          description:
                            'ID of the tracking device that produces data for this segment',
                        }),
                      ),
                      transportMode: Schema.Literals([
                        'car',
                        'truck',
                        'sea',
                        'air',
                        'undefined',
                      ]).annotate({ description: 'Transport mode of the segment' }),
                    }),
                    [Schema.Record(Schema.String, Schema.Unknown)],
                  )
                    .check(
                      Schema.makeFilter((input) =>
                        Object.keys(input).every((key) =>
                          [
                            'description',
                            'destination',
                            'durationS',
                            'name',
                            'origin',
                            'trackingId',
                            'transportMode',
                          ].includes(key),
                        ),
                      ),
                    )
                    .annotate({
                      description: 'A segment of a shipment.',
                      jsonSchemaExamples: [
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
                  .check(Schema.isMinLength(1), Schema.isMaxLength(20))
                  .annotate({
                    description:
                      'Array of objects each defining the origin and destination of the segment',
                  }),
                subShipment: Schema.Boolean.pipe(
                  Schema.withDecodingDefault(Effect.succeed(false)),
                ).annotate({ description: 'Flag telling if shipment is a subShipment.' }),
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            )
              .check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) =>
                    [
                      'autoStart',
                      'description',
                      'name',
                      'ruleIds',
                      'segments',
                      'subShipment',
                    ].includes(key),
                  ),
                ),
              )
              .annotate({
                jsonSchemaExamples: [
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
            Schema.StructWithRest(
              Schema.Struct({
                options: Schema.Struct({
                  calculateDurationsFrom: Schema.optionalKey(
                    Schema.Literals(['actuals', 'providedEstimate', 'calculatedEstimate']).annotate(
                      {
                        description:
                          'If defined, the durations of the segments in the plan will be based on the durations of the segments of the provided shipment',
                      },
                    ),
                  ),
                  copyTrackingIds: Schema.Boolean.pipe(
                    Schema.withDecodingDefault(Effect.succeed(false)),
                  ).annotate({
                    description:
                      'If set to `true`, trackingIds in the segments of the provided shipment are copied to the plan',
                  }),
                }).annotate({ description: 'Optional parameters for plan creation' }),
                shipmentId: Schema.String.check(
                  Schema.isPattern(
                    /^SHP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
                  ),
                ).annotate({ description: 'Shipment ID' }),
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            )
              .check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) => ['options', 'shipmentId'].includes(key)),
                ),
              )
              .annotate({
                jsonSchemaExamples: [
                  {
                    options: { calculateDurationsFrom: 'actuals', copyTrackingIds: true },
                    shipmentId: 'SHP-d306beb9-e110-450e-9f81-3db9de1ac001',
                  },
                ],
              }),
          ]),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            shipmentPlanId: Schema.String.check(
              Schema.isPattern(
                /^SHPP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
              ),
            ).annotate({ description: 'Shipment plan ID' }),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        )
          .check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) => ['shipmentPlanId'].includes(key)),
            ),
          )
          .annotate({
            jsonSchemaExamples: [{ shipmentPlanId: 'SHPP-de2bd93d-a371-4e22-801a-528238d1a33a' }],
          }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteShipmentsV4Plans: t.procedure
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
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getShipmentsV4PlansShipmentPlanId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          shipmentPlanId: Schema.String.check(
            Schema.isPattern(
              /^SHPP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
            ),
          ).annotate({ description: 'Shipment plan ID' }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            autoStart: Schema.Boolean.pipe(
              Schema.withDecodingDefault(Effect.succeed(true)),
            ).annotate({
              description:
                'A boolean parameter defining whether the shipment starts upon exiting the first origin\nlocation.\n',
            }),
            createdAt: Schema.optionalKey(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).annotate({
                description: 'Timestamp indicating when the shipment plan has been created',
              }),
            ),
            description: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 1000, {
                  expected: 'a string of at most 1000 characters',
                }),
              ).annotate({ description: 'Description of the shipment' }),
            ),
            name: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 50, {
                  expected: 'a string of at most 50 characters',
                }),
              ).annotate({ description: 'Name of the shipment' }),
            ),
            ruleIds: Schema.optionalKey(
              Schema.Array(
                Schema.String.check(Schema.isUUID()).annotate({
                  description: 'Must be a valid UUIDv4.\n',
                }),
              )
                .check(Schema.isMaxLength(10))
                .annotate({ description: 'Array of `ruleId`s to associate with the shipment' }),
            ),
            segments: Schema.Array(
              Schema.StructWithRest(
                Schema.Struct({
                  description: Schema.optionalKey(
                    Schema.String.check(
                      Schema.makeFilter((input) => [...input].length <= 1000, {
                        expected: 'a string of at most 1000 characters',
                      }),
                    ).annotate({ description: 'Description of the segment' }),
                  ),
                  destination: Schema.optionalKey(
                    Schema.String.check(
                      Schema.isPattern(
                        /^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
                      ),
                    ).annotate({ description: 'Destination location of this segment' }),
                  ),
                  durationS: Schema.optionalKey(
                    Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
                      description: 'Segment duration in seconds.',
                    }),
                  ),
                  name: Schema.optionalKey(
                    Schema.String.check(
                      Schema.makeFilter((input) => [...input].length <= 50, {
                        expected: 'a string of at most 50 characters',
                      }),
                    ).annotate({ description: 'Name of the segment' }),
                  ),
                  origin: Schema.optionalKey(
                    Schema.String.check(
                      Schema.isPattern(
                        /^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
                      ),
                    ).annotate({ description: 'Origin location of this segment' }),
                  ),
                  segmentPlanId: Schema.optionalKey(
                    Schema.String.check(
                      Schema.isPattern(
                        /^SEGP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
                      ),
                    ).annotate({ description: 'Segment plan ID' }),
                  ),
                  trackingId: Schema.optionalKey(
                    Schema.String.check(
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
                  ),
                  transportMode: Schema.optionalKey(
                    Schema.Literals(['car', 'truck', 'sea', 'air', 'undefined']).annotate({
                      description: 'Transport mode of the segment',
                    }),
                  ),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              )
                .check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) =>
                      [
                        'description',
                        'destination',
                        'durationS',
                        'name',
                        'origin',
                        'segmentPlanId',
                        'trackingId',
                        'transportMode',
                      ].includes(key),
                    ),
                  ),
                )
                .annotate({
                  description: 'Segment plan details',
                  jsonSchemaExamples: [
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
              .check(Schema.isMinLength(1), Schema.isMaxLength(20))
              .annotate({
                description:
                  'Array of objects each defining the origin and destination of the segment',
              }),
            shipmentPlanId: Schema.String.check(
              Schema.isPattern(
                /^SHPP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
              ),
            ).annotate({ description: 'Shipment plan ID' }),
            subShipment: Schema.Boolean.pipe(
              Schema.withDecodingDefault(Effect.succeed(false)),
            ).annotate({ description: 'Flag telling if shipment is a subShipment.' }),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        )
          .check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) =>
                [
                  'autoStart',
                  'createdAt',
                  'description',
                  'name',
                  'ruleIds',
                  'segments',
                  'shipmentPlanId',
                  'subShipment',
                ].includes(key),
              ),
            ),
          )
          .annotate({
            jsonSchemaExamples: [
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteShipmentsV4PlansShipmentPlanId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          shipmentPlanId: Schema.String.check(
            Schema.isPattern(
              /^SHPP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
            ),
          ).annotate({ description: 'Shipment plan ID' }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchShipmentsV4PlansShipmentPlanId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          shipmentPlanId: Schema.String.check(
            Schema.isPattern(
              /^SHPP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
            ),
          ).annotate({ description: 'Shipment plan ID' }),
          autoStart: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'A boolean parameter defining whether the shipment starts upon exiting the first origin\nlocation.\n',
            }),
          ),
          description: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 1000, {
                expected: 'a string of at most 1000 characters',
              }),
            ).annotate({ description: 'Description of the shipment' }),
          ),
          name: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 50, {
                expected: 'a string of at most 50 characters',
              }),
            ).annotate({ description: 'Name of the shipment' }),
          ),
          ruleIds: Schema.optionalKey(
            Schema.Array(
              Schema.String.check(Schema.isUUID()).annotate({
                description: 'Must be a valid UUIDv4.\n',
              }),
            )
              .check(Schema.isMaxLength(10))
              .annotate({ description: 'Array of `ruleId`s to associate with the shipment' }),
          ),
          subShipment: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Flag telling if shipment is a subShipment.' }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getShipmentsV4PlansShipmentPlanIdSegmentPlanId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          shipmentPlanId: Schema.String.check(
            Schema.isPattern(
              /^SHPP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
            ),
          ).annotate({ description: 'Shipment plan ID' }),
          segmentPlanId: Schema.String.check(
            Schema.isPattern(
              /^SEGP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
            ),
          ).annotate({ description: 'Segment plan ID' }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            description: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 1000, {
                  expected: 'a string of at most 1000 characters',
                }),
              ).annotate({ description: 'Description of the segment' }),
            ),
            destination: Schema.optionalKey(
              Schema.String.check(
                Schema.isPattern(
                  /^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
                ),
              ).annotate({ description: 'Destination location of this segment' }),
            ),
            durationS: Schema.optionalKey(
              Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
                description: 'Segment duration in seconds.',
              }),
            ),
            name: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 50, {
                  expected: 'a string of at most 50 characters',
                }),
              ).annotate({ description: 'Name of the segment' }),
            ),
            origin: Schema.optionalKey(
              Schema.String.check(
                Schema.isPattern(
                  /^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
                ),
              ).annotate({ description: 'Origin location of this segment' }),
            ),
            segmentPlanId: Schema.optionalKey(
              Schema.String.check(
                Schema.isPattern(
                  /^SEGP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
                ),
              ).annotate({ description: 'Segment plan ID' }),
            ),
            trackingId: Schema.optionalKey(
              Schema.String.check(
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
            ),
            transportMode: Schema.optionalKey(
              Schema.Literals(['car', 'truck', 'sea', 'air', 'undefined']).annotate({
                description: 'Transport mode of the segment',
              }),
            ),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        )
          .check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) =>
                [
                  'description',
                  'destination',
                  'durationS',
                  'name',
                  'origin',
                  'segmentPlanId',
                  'trackingId',
                  'transportMode',
                ].includes(key),
              ),
            ),
          )
          .annotate({
            description: 'Segment plan details',
            jsonSchemaExamples: [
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
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchShipmentsV4PlansShipmentPlanIdSegmentPlanId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          shipmentPlanId: Schema.String.check(
            Schema.isPattern(
              /^SHPP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
            ),
          ).annotate({ description: 'Shipment plan ID' }),
          segmentPlanId: Schema.String.check(
            Schema.isPattern(
              /^SEGP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
            ),
          ).annotate({ description: 'Segment plan ID' }),
          description: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 1000, {
                expected: 'a string of at most 1000 characters',
              }),
            ).annotate({ description: 'Description of the segment' }),
          ),
          durationS: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
              description: 'Segment duration in seconds.',
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 50, {
                expected: 'a string of at most 50 characters',
              }),
            ).annotate({ description: 'Name of the segment' }),
          ),
          trackingId: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 50, {
                expected: 'a string of at most 50 characters',
              }),
            ).annotate({
              description: 'ID of the tracking device that produces data for this segment',
            }),
          ),
          transportMode: Schema.optionalKey(
            Schema.Literals(['car', 'truck', 'sea', 'air', 'undefined']).annotate({
              description: 'Transport mode of the segment',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getShipmentsV4Version: t.procedure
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
  getShipmentsV4ShipmentId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          shipmentId: Schema.String.check(
            Schema.isPattern(
              /^SHP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
            ),
          ).annotate({ description: 'Shipment ID' }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            autoStart: Schema.Boolean.annotate({
              description:
                'A boolean parameter defining whether the shipment starts upon exiting the first origin\nlocation.\n',
            }),
            calculatedEta: Schema.optionalKey(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).annotate({ description: 'Calculated  ETA for the shipment' }),
            ),
            calculatedEtd: Schema.optionalKey(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).annotate({ description: 'Calculated ETD for the shipment' }),
            ),
            createdAt: Schema.optionalKey(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).annotate({
                description: 'Timestamp indicating when the shipment has been created',
              }),
            ),
            description: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 1000, {
                  expected: 'a string of at most 1000 characters',
                }),
              ).annotate({ description: 'Description of the shipment' }),
            ),
            endedAt: Schema.optionalKey(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).annotate({ description: 'Timestamp indicating when the shipment ended' }),
            ),
            name: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 50, {
                  expected: 'a string of at most 50 characters',
                }),
              ).annotate({ description: 'Name of the shipment' }),
            ),
            providedEta: Schema.optionalKey(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).annotate({ description: 'User provided ETA for the shipment' }),
            ),
            providedEtd: Schema.optionalKey(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).annotate({ description: 'User provided ETD for the shipment' }),
            ),
            ruleIds: Schema.optionalKey(
              Schema.Array(
                Schema.String.check(Schema.isUUID()).annotate({
                  description: 'Must be a valid UUIDv4.\n',
                }),
              )
                .check(Schema.isMaxLength(10))
                .annotate({ description: 'Array of `ruleId`s to associate with the shipment' }),
            ),
            segments: Schema.Array(
              Schema.StructWithRest(
                Schema.Struct({
                  calculatedEta: Schema.optionalKey(
                    Schema.String.check(
                      Schema.isPattern(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ).annotate({ description: 'Calculated  ETA for the segment' }),
                  ),
                  calculatedEtd: Schema.optionalKey(
                    Schema.String.check(
                      Schema.isPattern(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ).annotate({ description: 'Calculated ETD for the segment' }),
                  ),
                  createdAt: Schema.optionalKey(
                    Schema.String.check(
                      Schema.isPattern(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ).annotate({ description: 'Timestamp indicating when this segment created' }),
                  ),
                  description: Schema.optionalKey(
                    Schema.String.check(
                      Schema.makeFilter((input) => [...input].length <= 1000, {
                        expected: 'a string of at most 1000 characters',
                      }),
                    ).annotate({ description: 'Description of the segment' }),
                  ),
                  destination: Schema.optionalKey(
                    Schema.String.check(
                      Schema.isPattern(
                        /^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
                      ),
                    ).annotate({ description: 'Destination location of this segment' }),
                  ),
                  endedAt: Schema.optionalKey(
                    Schema.String.check(
                      Schema.isPattern(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ).annotate({ description: 'Timestamp indicating when this segment ended' }),
                  ),
                  name: Schema.optionalKey(
                    Schema.String.check(
                      Schema.makeFilter((input) => [...input].length <= 50, {
                        expected: 'a string of at most 50 characters',
                      }),
                    ).annotate({ description: 'Name of the segment' }),
                  ),
                  origin: Schema.optionalKey(
                    Schema.String.check(
                      Schema.isPattern(
                        /^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
                      ),
                    ).annotate({ description: 'Origin location of this segment' }),
                  ),
                  providedEta: Schema.optionalKey(
                    Schema.String.check(
                      Schema.isPattern(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ).annotate({ description: 'User provided ETA for the segment' }),
                  ),
                  providedEtd: Schema.optionalKey(
                    Schema.String.check(
                      Schema.isPattern(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ).annotate({ description: 'User provided ETD for the segment' }),
                  ),
                  segmentId: Schema.optionalKey(
                    Schema.String.check(
                      Schema.isPattern(
                        /^SEG-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
                      ),
                    ).annotate({ description: 'Segment ID' }),
                  ),
                  startedAt: Schema.optionalKey(
                    Schema.String.check(
                      Schema.isPattern(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ).annotate({ description: 'Timestamp indicating when this segment started' }),
                  ),
                  status: Schema.optionalKey(
                    Schema.Literals(['pending', 'ongoing', 'completed', 'cancelled']).annotate({
                      description: 'Status of the segment',
                    }),
                  ),
                  trackingId: Schema.optionalKey(
                    Schema.String.check(
                      Schema.makeFilter((input) => [...input].length >= 1, {
                        expected: 'a string of at least 1 character',
                      }),
                      Schema.makeFilter((input) => [...input].length <= 50, {
                        expected: 'a string of at most 50 characters',
                      }),
                    ).annotate({
                      description:
                        'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`. Alternatively, a valid `shipmentId` may be used.',
                    }),
                  ),
                  transportMode: Schema.optionalKey(
                    Schema.Literals(['car', 'truck', 'sea', 'air', 'undefined']).annotate({
                      description: 'Transport mode of the segment',
                    }),
                  ),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              )
                .check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) =>
                      [
                        'calculatedEta',
                        'calculatedEtd',
                        'createdAt',
                        'description',
                        'destination',
                        'endedAt',
                        'name',
                        'origin',
                        'providedEta',
                        'providedEtd',
                        'segmentId',
                        'startedAt',
                        'status',
                        'trackingId',
                        'transportMode',
                      ].includes(key),
                    ),
                  ),
                )
                .annotate({
                  description: 'Segment details',
                  jsonSchemaExamples: [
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
            ).annotate({ description: 'Array containing the segment details' }),
            shipmentId: Schema.String.check(
              Schema.isPattern(
                /^SHP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
              ),
            ).annotate({ description: 'Shipment ID' }),
            shipmentPlanId: Schema.optionalKey(
              Schema.String.check(
                Schema.isPattern(
                  /^SHPP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
                ),
              ).annotate({
                description: "A shipment plan's id that the shipment was generated from.",
              }),
            ),
            startedAt: Schema.optionalKey(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).annotate({ description: 'Timestamp indicating when the shipment started' }),
            ),
            status: Schema.Literals(['pending', 'ongoing', 'completed', 'cancelled']).annotate({
              description: 'Status of the shipment',
            }),
            subShipment: Schema.optionalKey(
              Schema.Boolean.annotate({
                description: 'Flag telling if shipment is a subShipment.',
              }),
            ),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        )
          .check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) =>
                [
                  'autoStart',
                  'calculatedEta',
                  'calculatedEtd',
                  'createdAt',
                  'description',
                  'endedAt',
                  'name',
                  'providedEta',
                  'providedEtd',
                  'ruleIds',
                  'segments',
                  'shipmentId',
                  'shipmentPlanId',
                  'startedAt',
                  'status',
                  'subShipment',
                ].includes(key),
              ),
            ),
          )
          .annotate({
            description: 'Shipment details',
            jsonSchemaExamples: [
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteShipmentsV4ShipmentId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          shipmentId: Schema.String.check(
            Schema.isPattern(
              /^SHP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
            ),
          ).annotate({ description: 'Shipment ID' }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchShipmentsV4ShipmentId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          shipmentId: Schema.String.check(
            Schema.isPattern(
              /^SHP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
            ),
          ).annotate({ description: 'Shipment ID' }),
          autoStart: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'A boolean parameter defining whether the shipment starts upon exiting the first origin\nlocation.\n',
            }),
          ),
          description: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 1000, {
                expected: 'a string of at most 1000 characters',
              }),
            ).annotate({ description: 'Description of the shipment' }),
          ),
          name: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 50, {
                expected: 'a string of at most 50 characters',
              }),
            ).annotate({ description: 'Name of the shipment' }),
          ),
          providedEta: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ description: 'ETA for the shipment' }),
          ),
          providedEtd: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ description: 'ETD for the shipment' }),
          ),
          ruleIds: Schema.optionalKey(
            Schema.Array(
              Schema.String.check(Schema.isUUID()).annotate({
                description: 'Must be a valid UUIDv4.\n',
              }),
            )
              .check(Schema.isMaxLength(10))
              .annotate({ description: 'Array of `ruleId`s to associate with the shipment' }),
          ),
          segments: Schema.optionalKey(
            Schema.Array(
              Schema.StructWithRest(
                Schema.Struct({
                  description: Schema.optionalKey(
                    Schema.String.check(
                      Schema.makeFilter((input) => [...input].length <= 1000, {
                        expected: 'a string of at most 1000 characters',
                      }),
                    ).annotate({ description: 'Description of the segment' }),
                  ),
                  destination: Schema.String.check(
                    Schema.isPattern(
                      /^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
                    ),
                  ).annotate({ description: 'Destination location of this segment' }),
                  name: Schema.optionalKey(
                    Schema.String.check(
                      Schema.makeFilter((input) => [...input].length <= 50, {
                        expected: 'a string of at most 50 characters',
                      }),
                    ).annotate({ description: 'Name of the segment' }),
                  ),
                  origin: Schema.String.check(
                    Schema.isPattern(
                      /^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
                    ),
                  ).annotate({ description: 'Origin location of this segment' }),
                  providedEta: Schema.optionalKey(
                    Schema.String.check(
                      Schema.isPattern(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ).annotate({ description: 'ETA for the segment' }),
                  ),
                  providedEtd: Schema.optionalKey(
                    Schema.String.check(
                      Schema.isPattern(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ).annotate({ description: 'ETD for the segment' }),
                  ),
                  trackingId: Schema.optionalKey(
                    Schema.String.check(
                      Schema.makeFilter((input) => [...input].length >= 1, {
                        expected: 'a string of at least 1 character',
                      }),
                      Schema.makeFilter((input) => [...input].length <= 50, {
                        expected: 'a string of at most 50 characters',
                      }),
                    ).annotate({
                      description: 'ID of the tracking device that produces data for this segment',
                    }),
                  ),
                  transportMode: Schema.Literals([
                    'car',
                    'truck',
                    'sea',
                    'air',
                    'undefined',
                  ]).annotate({ description: 'Transport mode of the segment' }),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              )
                .check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) =>
                      [
                        'description',
                        'destination',
                        'name',
                        'origin',
                        'providedEta',
                        'providedEtd',
                        'trackingId',
                        'transportMode',
                      ].includes(key),
                    ),
                  ),
                )
                .annotate({
                  description: 'A segment of a shipment.',
                  jsonSchemaExamples: [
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
              .check(Schema.isMinLength(1), Schema.isMaxLength(20))
              .annotate({
                description:
                  'Array of objects each defining the origin and destination of the segment',
              }),
          ),
          status: Schema.optionalKey(
            Schema.Literals(['pending', 'ongoing', 'completed', 'cancelled']).annotate({
              description: 'Status of the shipment',
            }),
          ),
          subShipment: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Flag telling if shipment is a subShipment.' }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getShipmentsV4ShipmentIdSegmentId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          shipmentId: Schema.String.check(
            Schema.isPattern(
              /^SHP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
            ),
          ).annotate({ description: 'Shipment ID' }),
          segmentId: Schema.String.check(
            Schema.isPattern(
              /^SEG-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
            ),
          ).annotate({ description: 'Segment ID' }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            calculatedEta: Schema.optionalKey(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).annotate({ description: 'Calculated  ETA for the segment' }),
            ),
            calculatedEtd: Schema.optionalKey(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).annotate({ description: 'Calculated ETD for the segment' }),
            ),
            createdAt: Schema.optionalKey(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).annotate({ description: 'Timestamp indicating when this segment created' }),
            ),
            description: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 1000, {
                  expected: 'a string of at most 1000 characters',
                }),
              ).annotate({ description: 'Description of the segment' }),
            ),
            destination: Schema.optionalKey(
              Schema.String.check(
                Schema.isPattern(
                  /^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
                ),
              ).annotate({ description: 'Destination location of this segment' }),
            ),
            endedAt: Schema.optionalKey(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).annotate({ description: 'Timestamp indicating when this segment ended' }),
            ),
            name: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 50, {
                  expected: 'a string of at most 50 characters',
                }),
              ).annotate({ description: 'Name of the segment' }),
            ),
            origin: Schema.optionalKey(
              Schema.String.check(
                Schema.isPattern(
                  /^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
                ),
              ).annotate({ description: 'Origin location of this segment' }),
            ),
            providedEta: Schema.optionalKey(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).annotate({ description: 'User provided ETA for the segment' }),
            ),
            providedEtd: Schema.optionalKey(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).annotate({ description: 'User provided ETD for the segment' }),
            ),
            segmentId: Schema.optionalKey(
              Schema.String.check(
                Schema.isPattern(
                  /^SEG-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
                ),
              ).annotate({ description: 'Segment ID' }),
            ),
            startedAt: Schema.optionalKey(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).annotate({ description: 'Timestamp indicating when this segment started' }),
            ),
            status: Schema.optionalKey(
              Schema.Literals(['pending', 'ongoing', 'completed', 'cancelled']).annotate({
                description: 'Status of the segment',
              }),
            ),
            trackingId: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
                Schema.makeFilter((input) => [...input].length <= 50, {
                  expected: 'a string of at most 50 characters',
                }),
              ).annotate({
                description:
                  'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`. Alternatively, a valid `shipmentId` may be used.',
              }),
            ),
            transportMode: Schema.optionalKey(
              Schema.Literals(['car', 'truck', 'sea', 'air', 'undefined']).annotate({
                description: 'Transport mode of the segment',
              }),
            ),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        )
          .check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) =>
                [
                  'calculatedEta',
                  'calculatedEtd',
                  'createdAt',
                  'description',
                  'destination',
                  'endedAt',
                  'name',
                  'origin',
                  'providedEta',
                  'providedEtd',
                  'segmentId',
                  'startedAt',
                  'status',
                  'trackingId',
                  'transportMode',
                ].includes(key),
              ),
            ),
          )
          .annotate({
            description: 'Segment details',
            jsonSchemaExamples: [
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
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchShipmentsV4ShipmentIdSegmentId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          shipmentId: Schema.String.check(
            Schema.isPattern(
              /^SHP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
            ),
          ).annotate({ description: 'Shipment ID' }),
          segmentId: Schema.String.check(
            Schema.isPattern(
              /^SEG-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
            ),
          ).annotate({ description: 'Segment ID' }),
          description: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 1000, {
                expected: 'a string of at most 1000 characters',
              }),
            ).annotate({ description: 'Description of the segment' }),
          ),
          name: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 50, {
                expected: 'a string of at most 50 characters',
              }),
            ).annotate({ description: 'Name of the segment' }),
          ),
          providedEta: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ description: 'ETA for the segment' }),
          ),
          providedEtd: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ description: 'ETD for the segment' }),
          ),
          status: Schema.optionalKey(
            Schema.Literals(['pending', 'ongoing', 'completed', 'cancelled']).annotate({
              description: 'Status of the segment',
            }),
          ),
          trackingId: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 50, {
                expected: 'a string of at most 50 characters',
              }),
            ).annotate({
              description: 'ID of the tracking device that produces data for the segment',
            }),
          ),
          transportMode: Schema.optionalKey(
            Schema.Literals(['car', 'truck', 'sea', 'air', 'undefined']).annotate({
              description: 'Transport mode of the segment',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getShipmentsV4TrackingIdSegments: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          trackingId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 50, {
              expected: 'a string of at most 50 characters',
            }),
          ).annotate({
            description:
              'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`. Alternatively, a valid `shipmentId` may be used.',
          }),
          pageToken: Schema.optionalKey(Schema.String),
          limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(100))),
          status: Schema.optionalKey(
            Schema.Literals(['pending', 'ongoing', 'completed', 'cancelled']),
          ),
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
                calculatedEta: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ).annotate({ description: 'Calculated  ETA for the segment' }),
                ),
                calculatedEtd: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ).annotate({ description: 'Calculated ETD for the segment' }),
                ),
                createdAt: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ).annotate({ description: 'Timestamp indicating when this segment created' }),
                ),
                description: Schema.optionalKey(
                  Schema.String.check(
                    Schema.makeFilter((input) => [...input].length <= 1000, {
                      expected: 'a string of at most 1000 characters',
                    }),
                  ).annotate({ description: 'Description of the segment' }),
                ),
                destination: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(
                      /^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
                    ),
                  ).annotate({ description: 'Destination location of this segment' }),
                ),
                endedAt: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ).annotate({ description: 'Timestamp indicating when this segment ended' }),
                ),
                name: Schema.optionalKey(
                  Schema.String.check(
                    Schema.makeFilter((input) => [...input].length <= 50, {
                      expected: 'a string of at most 50 characters',
                    }),
                  ).annotate({ description: 'Name of the segment' }),
                ),
                origin: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(
                      /^LOC-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
                    ),
                  ).annotate({ description: 'Origin location of this segment' }),
                ),
                providedEta: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ).annotate({ description: 'User provided ETA for the segment' }),
                ),
                providedEtd: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ).annotate({ description: 'User provided ETD for the segment' }),
                ),
                segmentId: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(
                      /^SEG-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
                    ),
                  ).annotate({ description: 'Segment ID' }),
                ),
                shipmentId: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(
                      /^SHP-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
                    ),
                  ).annotate({ description: 'Shipment ID' }),
                ),
                startedAt: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ).annotate({ description: 'Timestamp indicating when this segment started' }),
                ),
                status: Schema.optionalKey(
                  Schema.Literals(['pending', 'ongoing', 'completed', 'cancelled']).annotate({
                    description: 'Status of the segment',
                  }),
                ),
                trackingId: Schema.optionalKey(
                  Schema.String.check(
                    Schema.makeFilter((input) => [...input].length >= 1, {
                      expected: 'a string of at least 1 character',
                    }),
                    Schema.makeFilter((input) => [...input].length <= 50, {
                      expected: 'a string of at most 50 characters',
                    }),
                  ).annotate({
                    description:
                      'This is a unique ID associated with the device data in HERE Tracking. For physical devices the `trackingId` gets assigned to a device when the device is claimed by a user, and for virtual devices it is an external device ID along with the device project `appId`. Alternatively, a valid `shipmentId` may be used.',
                  }),
                ),
                transportMode: Schema.optionalKey(
                  Schema.Literals(['car', 'truck', 'sea', 'air', 'undefined']).annotate({
                    description: 'Transport mode of the segment',
                  }),
                ),
              }).annotate({ description: 'Segment details with shipmentId' }),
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
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
