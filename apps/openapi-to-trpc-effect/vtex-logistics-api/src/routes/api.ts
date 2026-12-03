import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const apiRouter = t.router({
  getApiLogisticsCapacityResourcesCarrierCapacityTypeShippingPolicyIdTimeFrames: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          capacityType: Schema.String.annotate({ jsonSchemaExamples: ['{{capacityType}}'] }),
          shippingPolicyId: Schema.String.annotate({
            jsonSchemaExamples: ['{{shippingPolicyId}}'],
          }),
          rangeStart: Schema.String.annotate({ jsonSchemaExamples: ['yyyy-mm-dd'] }),
          rangeEnd: Schema.String.annotate({ jsonSchemaExamples: ['yyyy-mm-dd'] }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiLogisticsCapacityResourcesCarrierCapacityTypeShippingPolicyIdTimeFramesWindowDayFWindowStartTimeTWindowEndTime:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            capacityType: Schema.String.annotate({ jsonSchemaExamples: ['{{capacityType}}'] }),
            shippingPolicyId: Schema.String.annotate({
              jsonSchemaExamples: ['{{shippingPolicyId}}'],
            }),
            windowDay: Schema.String.annotate({ jsonSchemaExamples: ['yyyy-mm-dd'] }),
            windowStartTime: Schema.String.annotate({ jsonSchemaExamples: ['hhmm'] }),
            windowEndTime: Schema.String.annotate({ jsonSchemaExamples: ['hhmm'] }),
          }),
        ),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postApiLogisticsPvtConfigurationCarriersCarrierIdAdddayofweekblocked: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          carrierId: Schema.String,
          body: Schema.String.annotate({ jsonSchemaExamples: ['"2016-08-09T08:00:00"'] }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiLogisticsPvtConfigurationCarriersCarrierIdGetdayofweekblocked: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ carrierId: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiLogisticsPvtConfigurationCarriersCarrierIdRemovedayofweekblocked: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          carrierId: Schema.String,
          body: Schema.String.annotate({ jsonSchemaExamples: ['"2016-08-09T08:00:00"'] }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiLogisticsPvtConfigurationDocks: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(
          Schema.Struct({
            dockTimeFake: Schema.String,
            freightTableIds: Schema.Array(Schema.String).annotate({ description: '' }),
            id: Schema.String,
            name: Schema.String,
            pickupStoreInfo: Schema.Struct({
              additionalInfo: Schema.NullOr(Schema.String),
              address: Schema.NullOr(Schema.String),
              dockId: Schema.NullOr(Schema.String),
              friendlyName: Schema.NullOr(Schema.String),
              isPickupStore: Schema.Boolean,
              storeId: Schema.NullOr(Schema.String),
            }).annotate({
              jsonSchemaExamples: [
                {
                  additionalInfo: null,
                  address: null,
                  dockId: null,
                  friendlyName: null,
                  isPickupStore: false,
                  storeId: null,
                },
              ],
            }),
            priority: Schema.Number.check(Schema.isInt32()),
            salesChannel: Schema.NullOr(Schema.String),
            salesChannels: Schema.Array(Schema.String).annotate({ description: '' }),
            timeFakeOverhead: Schema.String,
            wmsEndPoint: Schema.String,
          }).annotate({
            jsonSchemaExamples: [
              {
                dockTimeFake: '1.00:00:00',
                freightTableIds: ['11cc4b6', 'teste1', '186a2a6', '1962962', '173a63f'],
                id: '1a8bce3',
                name: 'Centro de Distribui├º├úo Principal',
                pickupStoreInfo: {
                  additionalInfo: null,
                  address: null,
                  dockId: null,
                  friendlyName: null,
                  isPickupStore: false,
                  storeId: null,
                },
                priority: 0,
                salesChannel: null,
                salesChannels: ['1', '2'],
                timeFakeOverhead: '00:00:00',
                wmsEndPoint: '',
              },
            ],
          }),
        ),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiLogisticsPvtConfigurationDocks: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          address: Schema.Struct({
            city: Schema.String,
            complement: Schema.String,
            coordinates: Schema.Array(Schema.Array(Schema.Number)),
            country: Schema.Struct({ acronym: Schema.String, name: Schema.String }).annotate({
              jsonSchemaExamples: [{ acronym: 'BRA', name: 'Brazil' }],
            }),
            neighborhood: Schema.String,
            number: Schema.String,
            postalCode: Schema.String,
            state: Schema.String,
            street: Schema.String,
          }).annotate({
            jsonSchemaExamples: [
              {
                city: 'Rio de Janeiro',
                complement: '',
                coordinates: [[-43.18228090000002, -22.9460398]],
                country: { acronym: 'BRA', name: 'Brazil' },
                neighborhood: 'Catete',
                number: '100',
                postalCode: '22220070',
                state: 'RJ',
                street: 'Artur Bernardes Street',
              },
            ],
          }),
          dockTimeFake: Schema.String,
          freightTableIds: Schema.Array(Schema.String).annotate({ description: '' }),
          id: Schema.String,
          name: Schema.String,
          priority: Schema.Number.check(Schema.isInt32()),
          salesChannel: Schema.NullOr(Schema.String),
          salesChannels: Schema.Array(Schema.String).annotate({ description: '' }),
          timeFakeOverhead: Schema.String,
          wmsEndPoint: Schema.String,
        }).annotate({
          jsonSchemaExamples: [
            {
              address: {
                city: 'Rio de Janeiro',
                complement: '',
                coordinates: [[-43.18228090000002, -22.9460398]],
                country: { acronym: 'BRA', name: 'Brazil' },
                neighborhood: 'Catete',
                number: '100',
                postalCode: '22220070',
                state: 'RJ',
                street: 'Artur Bernardes Street',
              },
              dockTimeFake: '00:00:00',
              freightTableIds: [],
              id: 'catete',
              name: 'Loja Catete',
              priority: 0,
              salesChannel: null,
              salesChannels: ['1'],
              timeFakeOverhead: '00:00:00',
              wmsEndPoint: '',
            },
          ],
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiLogisticsPvtConfigurationDocksDockId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ dockId: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dockTimeFake: Schema.String,
          freightTableIds: Schema.Array(Schema.String).annotate({ description: '' }),
          id: Schema.String,
          name: Schema.String,
          pickupStoreInfo: Schema.Struct({
            additionalInfo: Schema.NullOr(Schema.String),
            address: Schema.NullOr(Schema.String),
            dockId: Schema.NullOr(Schema.String),
            friendlyName: Schema.NullOr(Schema.String),
            isPickupStore: Schema.Boolean,
            storeId: Schema.NullOr(Schema.String),
          }).annotate({
            jsonSchemaExamples: [
              {
                additionalInfo: null,
                address: null,
                dockId: null,
                friendlyName: null,
                isPickupStore: false,
                storeId: null,
              },
            ],
          }),
          priority: Schema.Number.check(Schema.isInt32()),
          salesChannel: Schema.NullOr(Schema.String),
          salesChannels: Schema.Array(Schema.String).annotate({ description: '' }),
          timeFakeOverhead: Schema.String,
          wmsEndPoint: Schema.String,
        }).annotate({
          jsonSchemaExamples: [
            {
              dockTimeFake: '1.00:00:00',
              freightTableIds: ['11cc4b6', 'teste1', '186a2a6', '1962962', '173a63f'],
              id: '1a8bce3',
              name: 'Centro de Distribui├º├úo Principal',
              pickupStoreInfo: {
                additionalInfo: null,
                address: null,
                dockId: null,
                friendlyName: null,
                isPickupStore: false,
                storeId: null,
              },
              priority: 0,
              salesChannel: null,
              salesChannels: ['1', '2'],
              timeFakeOverhead: '00:00:00',
              wmsEndPoint: '',
            },
          ],
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiLogisticsPvtConfigurationDocksDockId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ dockId: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiLogisticsPvtConfigurationDocksDockIdActivation: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ dockId: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiLogisticsPvtConfigurationDocksDockIdDeactivation: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ dockId: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiLogisticsPvtConfigurationFreightsCarrierIdValuesUpdate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          carrierId: Schema.String.annotate({ jsonSchemaExamples: ['carrier123'] }),
          body: Schema.Array(
            Schema.Struct({
              absoluteMoneyCost: Schema.String.annotate({
                description: 'Fixed shipping cost to be charged in a decimal number.',
                jsonSchemaExamples: ['1.00'],
              }),
              country: Schema.String.annotate({
                description:
                  'Three letter ISO code for the country where the delivery will take place.',
                jsonSchemaExamples: ['BRA'],
              }),
              maxVolume: Schema.Number.check(Schema.isInt32()).annotate({
                description: 'Maximum volume that can be transported by the carrier in cm³.',
                jsonSchemaExamples: [1000000000],
              }),
              operationType: Schema.Number.check(Schema.isInt32()).annotate({
                description:
                  'Indicates desired action for the object. Possible values are `1` (Insert), `2` (Update) or `3`(Delete).',
                jsonSchemaExamples: [1],
              }),
              polygon: Schema.String.annotate({
                description:
                  'Polygon ID, according to the [geolocation](https://help.vtex.com/en/tutorial/registering-geolocation/) feature.',
                jsonSchemaExamples: ['polygon2'],
              }),
              pricePercent: Schema.Number.check(Schema.isInt32()).annotate({
                description:
                  '[Price-based additional shipping charge](https://help.vtex.com/en/tutorial/additional-shipping-costs--2vqGwMn0LabkOHY6zSHYNV), calculated based on the total price of the order, in decimal number. You must fill in this field with a percentage value. For example, for an additional charge of 10%, fill in the table with 10.',
                jsonSchemaExamples: [10],
              }),
              pricePercentByWeight: Schema.Number.check(Schema.isInt32()).annotate({
                description:
                  '[Weight-based additional shipping charge](https://help.vtex.com/en/tutorial/additional-shipping-costs--2vqGwMn0LabkOHY6zSHYNV), calculated based on the total weight of the order.',
                jsonSchemaExamples: [0],
              }),
              timeCost: Schema.String.annotate({
                description:
                  'Delivery time frame informed by the carrier, in the format DD.HH:MM:SS.',
                jsonSchemaExamples: ['2.00:00:00'],
              }),
              weightEnd: Schema.Number.check(Schema.isInt32()).annotate({
                description: 'Maximum weight allowed.',
                jsonSchemaExamples: [1000],
              }),
              weightStart: Schema.Number.check(Schema.isInt32()).annotate({
                description: 'Minimum weight allowed',
                jsonSchemaExamples: [1],
              }),
              zipCodeEnd: Schema.String.annotate({
                description: 'End of postal code interval.',
                jsonSchemaExamples: ['1234500'],
              }),
              zipCodeStart: Schema.String.annotate({
                description: 'Start of postal code interval.',
                jsonSchemaExamples: ['1000000'],
              }),
            }),
          ).annotate({
            description:
              'Array of objects, each containing information on a specific freight interval.',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiLogisticsPvtConfigurationFreightsCarrierIdCepValues: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          carrierId: Schema.String.annotate({ jsonSchemaExamples: ['carrier-123'] }),
          cep: Schema.String.annotate({ jsonSchemaExamples: ['12345000'] }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(
          Schema.Struct({
            absoluteMoneyCost: Schema.Number,
            country: Schema.String,
            maxVolume: Schema.Number,
            minimumValueInsurance: Schema.Number,
            operationType: Schema.Number.check(Schema.isInt32()),
            polygon: Schema.String,
            pricePercent: Schema.Number,
            pricePercentByWeight: Schema.Number,
            restrictedFreights: Schema.Array(Schema.String).annotate({ description: '' }),
            timeCost: Schema.String,
            weightEnd: Schema.Number,
            weightStart: Schema.Number,
            zipCodeEnd: Schema.String,
            zipCodeStart: Schema.String,
          }).annotate({
            jsonSchemaExamples: [
              {
                absoluteMoneyCost: 1,
                country: 'BRA',
                maxVolume: 1000000000,
                minimumValueInsurance: 0,
                operationType: 0,
                polygon: '',
                pricePercent: 0,
                pricePercentByWeight: 0,
                restrictedFreights: [],
                timeCost: '2.00:00:00',
                weightEnd: 1000,
                weightStart: 1,
                zipCodeEnd: '99999999',
                zipCodeStart: '0',
              },
            ],
          }),
        ),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiLogisticsPvtConfigurationGeoshape: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.String.annotate({ jsonSchemaExamples: ['{{page}}'] }),
          perPage: Schema.String.annotate({ jsonSchemaExamples: ['{{perPage}}'] }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiLogisticsPvtConfigurationGeoshape: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          geoShape: Schema.Struct({ coordinates: Schema.Array(Schema.Array(Schema.Number)) }),
          name: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiLogisticsPvtConfigurationGeoshapePolygonName: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ polygonName: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiLogisticsPvtConfigurationGeoshapePolygonName: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ polygonName: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiLogisticsPvtConfigurationHolidays: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiLogisticsPvtConfigurationHolidaysHolidayId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ holidayId: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiLogisticsPvtConfigurationHolidaysHolidayId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ holidayId: Schema.String, name: Schema.String, startDate: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiLogisticsPvtConfigurationHolidaysHolidayId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ holidayId: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiLogisticsPvtConfigurationPickuppoints: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(
          Schema.Struct({
            accountGroupId: Schema.optionalKey(
              Schema.String.annotate({ description: 'Account group ID.' }),
            ),
            accountOwnerId: Schema.optionalKey(
              Schema.String.annotate({ description: 'Account owner ID.' }),
            ),
            accountOwnerName: Schema.optionalKey(
              Schema.String.annotate({ description: 'Account owner name.' }),
            ),
            address: Schema.optionalKey(
              Schema.Struct({
                city: Schema.optionalKey(Schema.String.annotate({ description: 'City.' })),
                complement: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Address complement.' }),
                ),
                country: Schema.optionalKey(
                  Schema.Struct({
                    acronym: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Three letter ISO code.' }),
                    ),
                    name: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Country name.' }),
                    ),
                  }).annotate({ jsonSchemaExamples: [{ acronym: 'BRA', name: 'Brazil' }] }),
                ),
                location: Schema.optionalKey(
                  Schema.Struct({
                    latitude: Schema.optionalKey(
                      Schema.Number.annotate({ description: 'Latitude.' }),
                    ),
                    longitude: Schema.optionalKey(
                      Schema.Number.annotate({ description: 'Longitude.' }),
                    ),
                  }).annotate({
                    description: 'Geolocation properties.',
                    jsonSchemaExamples: [
                      { latitude: -22.974477767944336, longitude: -43.18672561645508 },
                    ],
                  }),
                ),
                neighborhood: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Neighborhood.' }),
                ),
                number: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Pickup point address number.' }),
                ),
                postalCode: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Postal code.' }),
                ),
                state: Schema.optionalKey(Schema.String.annotate({ description: 'State.' })),
                street: Schema.optionalKey(Schema.String.annotate({ description: 'Street name.' })),
              }),
            ),
            businessHours: Schema.optionalKey(
              Schema.Array(
                Schema.Struct({
                  closingTime: Schema.optionalKey(
                    Schema.String.annotate({ description: 'Closing time in `hh:mm:ss`.' }),
                  ),
                  dayOfWeek: Schema.optionalKey(
                    Schema.Number.check(Schema.isInt()).annotate({
                      description: 'Day of the week, from `0` (sunday) to `6` (saturday).',
                    }),
                  ),
                  openingTime: Schema.optionalKey(
                    Schema.String.annotate({ description: 'Opening time in `hh:mm:ss`.' }),
                  ),
                }).annotate({
                  jsonSchemaExamples: [
                    { closingTime: '20:00:00', dayOfWeek: 1, openingTime: '08:00:00' },
                  ],
                }),
              ).annotate({ description: 'Business hours information for each day of the week.' }),
            ),
            description: Schema.optionalKey(
              Schema.String.annotate({ description: 'Pickup point description.' }),
            ),
            distance: Schema.optionalKey(Schema.Number.annotate({ description: 'Distance.' })),
            formatted_address: Schema.optionalKey(
              Schema.String.annotate({ description: 'Formated address.' }),
            ),
            id: Schema.optionalKey(Schema.String.annotate({ description: 'Pickup point ID.' })),
            instructions: Schema.optionalKey(
              Schema.String.annotate({ description: 'Instructions.' }),
            ),
            isActive: Schema.optionalKey(
              Schema.Boolean.annotate({ description: 'Indicates whether pickup point is active.' }),
            ),
            isThirdPartyPickup: Schema.optionalKey(
              Schema.Boolean.annotate({
                description: 'Indicates whether pickup point is third party.',
              }),
            ),
            name: Schema.optionalKey(Schema.String.annotate({ description: 'Pickup point name.' })),
            originalId: Schema.optionalKey(Schema.String.annotate({ description: 'Original ID.' })),
            parentAccountName: Schema.optionalKey(
              Schema.String.annotate({ description: 'Parent account name.' }),
            ),
            pickupHolidays: Schema.optionalKey(
              Schema.Array(Schema.String.annotate({ description: 'Holliday date.' })).annotate({
                description: 'Holidays which apply for pickup point.',
              }),
            ),
            seller: Schema.optionalKey(
              Schema.String.annotate({ description: 'Seller corresponding to pickup point.' }),
            ),
            tagsLabel: Schema.optionalKey(
              Schema.Array(Schema.String.annotate({ description: 'Tag' })).annotate({
                description: 'List of tags.',
              }),
            ),
          }).annotate({
            jsonSchemaExamples: [
              {
                _sort: [1624907190000],
                accountGroupId: '814a304c-6fe9-4160-b81e-4c7799170993',
                accountOwnerId: 'c97ef6c8-491a-439f-927c-f9918644329f',
                accountOwnerName: 'coinshop',
                address: {
                  city: 'Rio de Janeiro',
                  complement: '',
                  country: { acronym: 'BRA', name: 'Brasil' },
                  location: { latitude: -22.83468, longitude: -43.36043 },
                  neighborhood: 'Barros Filho',
                  number: '21000',
                  postalCode: '21515-001',
                  reference: '',
                  state: 'RJ',
                  street: 'Avenida Brasil',
                },
                businessHours: [
                  { closingTime: '23:59:00', dayOfWeek: 1, openingTime: '00:00:00' },
                  { closingTime: '23:59:00', dayOfWeek: 2, openingTime: '00:00:00' },
                  { closingTime: '23:59:00', dayOfWeek: 3, openingTime: '00:00:00' },
                  { closingTime: '23:59:00', dayOfWeek: 4, openingTime: '00:00:00' },
                  { closingTime: '23:59:00', dayOfWeek: 5, openingTime: '00:00:00' },
                ],
                description: 'Pup1 description',
                distance: 1624907186176,
                formatted_address: 'undefined',
                id: '777',
                instructions: '',
                isActive: true,
                isThirdPartyPickup: false,
                name: 'RetireAqui',
                originalId: 'Id',
                parentAccountName: 'parent account name',
                pickupHolidays: [],
                seller: 'coinshop',
                tagsLabel: [],
              },
            ],
          }),
        ).annotate({
          jsonSchemaExamples: [
            [
              {
                address: {
                  city: 'Rio de Janeiro',
                  complement: '',
                  country: { acronym: 'BRA', name: 'Brazil' },
                  location: { latitude: -22.92860984802246, longitude: -22.92860984802246 },
                  neighborhood: 'Catete',
                  number: '',
                  postalCode: '22220070',
                  state: 'RJ',
                  street: 'Rua Artur Bernardes',
                },
                businessHours: [{ closingTime: '21:00:00', dayOfWeek: 0, openingTime: '11:00:00' }],
                description: 'Loja Barra da Tijuca',
                formatted_address: 'undefined',
                id: '12345',
                instructions: 'Loja Barra da Tijuca',
                isActive: true,
                name: 'Loja Barra da Tijuca',
                warehouseId: null,
              },
            ],
          ],
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiLogisticsPvtConfigurationPickuppointsSearch: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.String.annotate({ jsonSchemaExamples: ['{{pageNumber}}'] }),
          pageSize: Schema.String.annotate({ jsonSchemaExamples: ['{{pageSize}}'] }),
          keyword: Schema.String.annotate({ jsonSchemaExamples: [''] }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiLogisticsPvtConfigurationPickuppointsPickupPointId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ pickupPointId: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          address: Schema.Struct({
            city: Schema.String,
            complement: Schema.String,
            country: Schema.Struct({ acronym: Schema.String, name: Schema.String }).annotate({
              jsonSchemaExamples: [{ acronym: 'BRA', name: 'Brazil' }],
            }),
            location: Schema.Struct({ latitude: Schema.Number, longitude: Schema.Number }).annotate(
              {
                jsonSchemaExamples: [
                  { latitude: -22.974477767944336, longitude: -43.18672561645508 },
                ],
              },
            ),
            neighborhood: Schema.String,
            number: Schema.String,
            postalCode: Schema.String,
            state: Schema.String,
            street: Schema.String,
          }).annotate({
            jsonSchemaExamples: [
              {
                city: 'Rio de Janeiro',
                complement: '',
                country: { acronym: 'BRA', name: 'Brazil' },
                location: { latitude: -22.92860984802246, longitude: -22.92860984802246 },
                neighborhood: 'Catete',
                number: '',
                postalCode: '22220070',
                state: 'RJ',
                street: 'Rua Artur Bernardes',
              },
            ],
          }),
          businessHours: Schema.Array(
            Schema.Struct({
              closingTime: Schema.String,
              dayOfWeek: Schema.Number.check(Schema.isInt32()),
              openingTime: Schema.String,
            }).annotate({
              jsonSchemaExamples: [
                { closingTime: '20:00:00', dayOfWeek: 1, openingTime: '08:00:00' },
              ],
            }),
          ).annotate({ description: '' }),
          description: Schema.String,
          formatted_address: Schema.String,
          id: Schema.String,
          instructions: Schema.String,
          isActive: Schema.Boolean,
          name: Schema.String,
          warehouseId: Schema.NullOr(Schema.String),
        }).annotate({
          jsonSchemaExamples: [
            {
              address: {
                city: 'Rio de Janeiro',
                complement: '',
                country: { acronym: 'BRA', name: 'Brazil' },
                location: { latitude: -22.92860984802246, longitude: -22.92860984802246 },
                neighborhood: 'Catete',
                number: '',
                postalCode: '22220070',
                state: 'RJ',
                street: 'Rua Artur Bernardes',
              },
              businessHours: [{ closingTime: '21:00:00', dayOfWeek: 0, openingTime: '11:00:00' }],
              description: 'Loja Barra da Tijuca',
              formatted_address: 'undefined',
              id: '12345',
              instructions: 'Loja Barra da Tijuca',
              isActive: true,
              name: 'Loja Barra da Tijuca',
              warehouseId: null,
            },
          ],
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiLogisticsPvtConfigurationPickuppointsPickupPointId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pickupPointId: Schema.String.annotate({ jsonSchemaExamples: ['123456789'] }),
          address: Schema.Struct({
            city: Schema.String.annotate({
              description: 'Address city.',
              jsonSchemaExamples: ['Rio de Janeiro'],
            }),
            complement: Schema.String.annotate({
              description: 'Address complement.',
              jsonSchemaExamples: ['3rd floor'],
            }),
            country: Schema.Struct({
              acronym: Schema.String.annotate({
                description: 'Three letter ISO code of the address country.',
                jsonSchemaExamples: ['BRA'],
              }),
              name: Schema.String.annotate({
                description: 'Address country name.',
                jsonSchemaExamples: ['Brasil'],
              }),
            }),
            location: Schema.Struct({
              latitude: Schema.Number.annotate({
                description: 'latitude',
                jsonSchemaExamples: [-22.974477767944336],
              }),
              longitude: Schema.Number.annotate({
                description: 'longitude',
                jsonSchemaExamples: [-43.18672561645508],
              }),
            }),
            neighborhood: Schema.String.annotate({
              description: 'Address neighborhood.',
              jsonSchemaExamples: ['Botafogo'],
            }),
            number: Schema.String.annotate({
              description: 'Address street number.',
              jsonSchemaExamples: ['200'],
            }),
            postalCode: Schema.String.annotate({ description: 'Postal code.' }),
            reference: Schema.String.annotate({
              description:
                'Complement that might help locate the shipping address more precisely in case of delivery.',
              jsonSchemaExamples: ['Grey building'],
            }),
            state: Schema.String.annotate({
              description: 'Address state.',
              jsonSchemaExamples: ['RJ'],
            }),
            street: Schema.String.annotate({
              description: 'Address street name.',
              jsonSchemaExamples: ['Praia de botafogo.'],
            }),
          }).annotate({
            jsonSchemaExamples: [
              {
                city: 'Rio de Janeiro',
                complement: '',
                country: { acronym: 'BRA', name: 'Brazil' },
                location: { latitude: -22.974477767944336, longitude: -43.18672561645508 },
                neighborhood: 'Copacabana',
                number: '',
                postalCode: '22070002',
                reference: 'Grey building',
                state: 'RJ',
                street: 'Avenida Atl├óntica',
              },
            ],
          }),
          businessHours: Schema.Array(
            Schema.Struct({
              closingTime: Schema.String,
              dayOfWeek: Schema.Number.check(Schema.isInt32()),
              openingTime: Schema.String,
            }).annotate({
              jsonSchemaExamples: [
                { closingTime: '20:00:00', dayOfWeek: 1, openingTime: '08:00:00' },
              ],
            }),
          ).annotate({ description: '' }),
          description: Schema.String.annotate({
            description: 'Pickup point description.',
            jsonSchemaExamples: ['Pickup your items in our store.'],
          }),
          formatted_address: Schema.String.annotate({ description: 'Formated address.' }),
          id: Schema.String.annotate({
            description: 'Pickup Point ID. Cannot contain spaces.',
            jsonSchemaExamples: ['123456789'],
          }),
          instructions: Schema.String.annotate({
            description: 'Pickup point instructions.',
            jsonSchemaExamples: ['Bring your ID in order to pickup your order.'],
          }),
          isActive: Schema.Boolean,
          isThirdPartyPickup: Schema.optionalKey(Schema.Boolean),
          name: Schema.String.annotate({
            description: 'Pickup point name.',
            jsonSchemaExamples: ['Pickup store.'],
          }),
          tagsLabel: Schema.Array(Schema.String).annotate({ description: '' }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          address: Schema.Struct({
            city: Schema.String,
            complement: Schema.String,
            country: Schema.Struct({ acronym: Schema.String, name: Schema.String }).annotate({
              jsonSchemaExamples: [{ acronym: 'BRA', name: 'Brazil' }],
            }),
            location: Schema.Struct({ latitude: Schema.Number, longitude: Schema.Number }).annotate(
              {
                jsonSchemaExamples: [
                  { latitude: -22.974477767944336, longitude: -43.18672561645508 },
                ],
              },
            ),
            neighborhood: Schema.String,
            number: Schema.String,
            postalCode: Schema.String,
            reference: Schema.NullOr(Schema.String),
            state: Schema.String,
            street: Schema.String,
          }).annotate({
            jsonSchemaExamples: [
              {
                city: 'Rio de Janeiro',
                complement: '',
                country: { acronym: 'BRA', name: 'Brazil' },
                location: { latitude: -22.974477767944336, longitude: -43.18672561645508 },
                neighborhood: 'Copacabana',
                number: '',
                postalCode: '22070002',
                reference: null,
                state: 'RJ',
                street: 'Avenida Atl├óntica',
              },
            ],
          }),
          businessHours: Schema.Array(
            Schema.Struct({
              closingTime: Schema.String,
              dayOfWeek: Schema.Number.check(Schema.isInt32()),
              openingTime: Schema.String,
            }).annotate({
              jsonSchemaExamples: [
                { closingTime: '20:00:00', dayOfWeek: 1, openingTime: '08:00:00' },
              ],
            }),
          ).annotate({ description: '' }),
          description: Schema.String,
          formatted_address: Schema.String,
          id: Schema.String,
          instructions: Schema.String,
          isActive: Schema.Boolean,
          name: Schema.String,
          pickupHolidays: Schema.Array(Schema.String).annotate({ description: '' }),
          tagsLabel: Schema.Array(Schema.String).annotate({ description: '' }),
        }).annotate({
          jsonSchemaExamples: [
            {
              address: {
                city: 'Rio de Janeiro',
                complement: '',
                country: { acronym: 'BRA', name: 'Brazil' },
                location: { latitude: -22.974477767944336, longitude: -43.18672561645508 },
                neighborhood: 'Copacabana',
                number: '',
                postalCode: '22070002',
                reference: null,
                state: 'RJ',
                street: 'Avenida Atl├óntica',
              },
              businessHours: [
                { closingTime: '20:00:00', dayOfWeek: 1, openingTime: '08:00:00' },
                { closingTime: '20:00:00', dayOfWeek: 2, openingTime: '08:00:00' },
                { closingTime: '20:00:00', dayOfWeek: 3, openingTime: '08:00:00' },
                { closingTime: '20:00:00', dayOfWeek: 4, openingTime: '08:00:00' },
                { closingTime: '20:00:00', dayOfWeek: 5, openingTime: '08:00:00' },
              ],
              description: '',
              formatted_address: 'undefined',
              id: 'rteste',
              instructions: 'Obrigat├│rio apresentar documento de identifica├º├úo',
              isActive: true,
              name: 'Loja Copacabana',
              pickupHolidays: [],
              tagsLabel: ['zonasul', 'rio de janeiro'],
            },
          ],
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiLogisticsPvtConfigurationPickuppointsPickupPointId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ pickupPointId: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiLogisticsPvtConfigurationWarehouses: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(
          Schema.Struct({
            id: Schema.String.annotate({
              description: 'Code that identifies a warehouse.',
              jsonSchemaExamples: ['warehouse123'],
            }),
            isActive: Schema.Boolean.annotate({
              description: 'Shows if the warehouse is active (`true`) or inactive (`false`).',
              jsonSchemaExamples: [true],
            }),
            name: Schema.String.annotate({
              description: 'Name of the warehouse.',
              jsonSchemaExamples: ['Main Warehouse'],
            }),
            pickupPointIds: Schema.Array(Schema.Unknown).annotate({
              description:
                "This field returns a list of the [pickup points' IDs](https://help.vtex.com/en/tutorial/pickup-points--2fljn6wLjn8M4lJHA6HP3R) associated with the given warehouse.",
              jsonSchemaExamples: [['NameId1']],
            }),
            priority: Schema.Number.check(Schema.isInt()).annotate({
              description:
                'If the warehouse was configured as a priority. When no priority was set, the value returns`0`.',
              jsonSchemaExamples: [0],
            }),
            warehouseDocks: Schema.Array(
              Schema.Struct({
                cost: Schema.Number.annotate({
                  description:
                    'Extra charges added to the shipping rate when **Additional shipping costs** are configured.',
                  jsonSchemaExamples: [1],
                }),
                dockId: Schema.String.annotate({
                  description: 'Code that identifies a dock.',
                  jsonSchemaExamples: ['dock1'],
                }),
                time: Schema.String.annotate({
                  description:
                    "This field returns the dock's processing time in days and hours. If none is configured, the request returns `00:00:00`.",
                  jsonSchemaExamples: ['00:00:00'],
                }),
              }).annotate({
                description: 'Information related to the docks available for the given warehouse.',
                jsonSchemaExamples: [{ cost: 0, dockId: '1_1_1', time: '1.00:00:00' }],
              }),
            ).annotate({
              description: 'Information related to the docks available for the warehouses.',
            }),
          }).annotate({
            jsonSchemaExamples: [
              {
                id: '1937054',
                isActive: true,
                name: 'Estoque A',
                pickupPointIds: [1, 2, 3],
                priority: 0,
                warehouseDocks: [{ cost: 0, dockId: '1_1_1', time: '1.00:00:00' }],
              },
            ],
          }),
        ),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiLogisticsPvtConfigurationWarehouses: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          name: Schema.String,
          warehouseDocks: Schema.Array(
            Schema.Struct({
              cost: Schema.String,
              costToDisplay: Schema.String,
              dockId: Schema.String,
              name: Schema.String,
              time: Schema.String,
              translateDays: Schema.String,
            }).annotate({
              jsonSchemaExamples: [
                {
                  cost: '5.00',
                  costToDisplay: '5,00',
                  dockId: '1a8bce3',
                  name: 'Centro de Distribui├º├úo Principal',
                  time: '3.00:00:00',
                  translateDays: 'dias',
                },
              ],
            }),
          ).annotate({ description: '' }),
        }).annotate({
          jsonSchemaExamples: [
            {
              id: '15bfc76',
              name: 'Estoque Principal',
              warehouseDocks: [
                {
                  cost: '5.00',
                  costToDisplay: '5,00',
                  dockId: '1a8bce3',
                  name: 'Centro de Distribui├º├úo Principal',
                  time: '3.00:00:00',
                  translateDays: 'dias',
                },
              ],
            },
          ],
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiLogisticsPvtConfigurationWarehousesWarehouseId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ warehouseId: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(Schema.String),
          isActive: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Shows if the warehouse is active (`true`) or inactive (`false`).',
              jsonSchemaExamples: [true],
            }),
          ),
          name: Schema.optionalKey(Schema.String),
          pickupPointIds: Schema.optionalKey(
            Schema.Array(Schema.Unknown).annotate({
              description:
                "This field returns a list of the [pickup points' IDs](https://help.vtex.com/en/tutorial/pickup-points--2fljn6wLjn8M4lJHA6HP3R) associated with the given warehouse.",
              jsonSchemaExamples: [['NameId1']],
            }),
          ),
          priority: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                'If the warehouse was configured as a priority. When no priority was set, the value returns`0`.',
              jsonSchemaExamples: [0],
            }),
          ),
          warehouseDocks: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                cost: Schema.Number,
                dockId: Schema.String,
                time: Schema.String,
              }).annotate({
                jsonSchemaExamples: [{ cost: 0, dockId: '1_1_1', time: '1.00:00:00' }],
              }),
            ).annotate({ description: '' }),
          ),
        }).annotate({
          jsonSchemaExamples: [
            {
              id: '1937054',
              isActive: true,
              name: 'Estoque A',
              pickupPointIds: [1, 2, 3],
              priority: 0,
              warehouseDocks: [{ cost: 0, dockId: '1_1_1', time: '1.00:00:00' }],
            },
          ],
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiLogisticsPvtConfigurationWarehousesWarehouseId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ warehouseId: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiLogisticsPvtConfigurationWarehousesWarehouseIdActivation: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ warehouseId: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiLogisticsPvtConfigurationWarehousesWarehouseIdDeactivation: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ warehouseId: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiLogisticsPvtInventoryItemsItemIdWarehousesWarehouseIdDispatched: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ itemId: Schema.String, warehouseId: Schema.String }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(
          Schema.Struct({
            availableQuantity: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({ description: 'Available quantity.' }),
            ),
            dispatchedReservationsQuantity: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({
                description: 'Dispatched reservations quantity.',
              }),
            ),
            isUnlimitedQuantity: Schema.optionalKey(
              Schema.Boolean.annotate({
                description:
                  'Indicates whether the SKU\'s availability is unlimited ("infinite inventory").',
              }),
            ),
            quantity: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({ description: 'SKU quantity.' }),
            ),
            skuId: Schema.optionalKey(Schema.String.annotate({ description: 'SKU ID.' })),
            totalReservedQuantity: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({
                description: 'Total reserved quantity of the SKU.',
              }),
            ),
            warehouseId: Schema.optionalKey(
              Schema.String.annotate({ description: 'Warehouse ID.' }),
            ),
          }),
        ).annotate({
          jsonSchemaExamples: [
            [
              {
                availableQuantity: 2147483647,
                dispatchedReservationsQuantity: 0,
                isUnlimitedQuantity: true,
                quantity: 2147483647,
                skuId: '1',
                totalReservedQuantity: 0,
                warehouseId: '1',
              },
            ],
          ],
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiLogisticsPvtInventoryItemsSkuIdDocksDockId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ skuId: Schema.String, dockId: Schema.String })),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(
          Schema.Struct({
            availableQuantity: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({
                description:
                  'Amount of items available for sale. Difference between total quantity and reserved quantity.',
              }),
            ),
            dateOfSupplyUtc: Schema.optionalKey(
              Schema.String.annotate({ description: 'Date of supply lot in UTC.' }),
            ),
            deliveryChannel: Schema.optionalKey(
              Schema.Array(Schema.String).annotate({
                description: 'List of delivery channels available.',
              }),
            ),
            dockId: Schema.optionalKey(Schema.String.annotate({ description: 'Dock ID.' })),
            isUnlimited: Schema.optionalKey(
              Schema.Boolean.annotate({
                description:
                  'Indicates whether the SKU\'s availability is unlimited ("infinite inventory").',
              }),
            ),
            keepSellingAfterExpiration: Schema.optionalKey(
              Schema.Boolean.annotate({
                description:
                  'Indicates whether SKU can continue to be sold after the available quantity gets to 0.',
              }),
            ),
            reservedQuantity: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({
                description: 'Reserved quantity of the SKU.',
              }),
            ),
            salesChannel: Schema.optionalKey(
              Schema.Array(Schema.String).annotate({
                description: 'List of sales channels associated.',
              }),
            ),
            skuId: Schema.optionalKey(Schema.String.annotate({ description: 'SKU ID.' })),
            timeToRefill: Schema.optionalKey(
              Schema.String.annotate({ description: 'Time to refill (deprecated).' }),
            ),
            totalQuantity: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({
                description: 'Total quantity of SKU.',
              }),
            ),
            transfer: Schema.optionalKey(Schema.String.annotate({ description: 'Transfer.' })),
            warehouseId: Schema.optionalKey(
              Schema.String.annotate({ description: 'Warehouse ID.' }),
            ),
          }),
        ).annotate({
          jsonSchemaExamples: [
            [
              {
                availableQuantity: 1000000,
                dateOfSupplyUtc: '2020-04-05T00:00:00+00:00',
                deliveryChannels: ['delivery'],
                dockId: '1',
                isUnlimited: true,
                keepSellingAfterExpiration: false,
                reservedQuantity: 0,
                salesChannel: ['1'],
                skuId: '1',
                supplyLotId: null,
                timeToRefill: '01:50:00',
                totalQuantity: 1000000,
                transfer: 'transfer1',
                warehouseId: '1',
              },
              {
                availableQuantity: 1000000,
                dateOfSupplyUtc: '2020-04-05T00:00:00+00:00',
                deliveryChannels: ['delivery'],
                dockId: '1',
                isUnlimited: true,
                keepSellingAfterExpiration: false,
                reservedQuantity: 117,
                salesChannel: ['1'],
                skuId: '1',
                supplyLotId: null,
                timeToRefill: '01:50:00',
                totalQuantity: 1000117,
                transfer: 'transfer2',
                warehouseId: '1_1',
              },
            ],
          ],
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiLogisticsPvtInventoryItemsSkuIdDocksDockIdWarehousesWarehouseId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ skuId: Schema.String, dockId: Schema.String, warehouseId: Schema.String }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(
          Schema.Struct({
            availableQuantity: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({
                description:
                  'Amount of items available for sale. Difference between total quantity and reserved quantity.',
              }),
            ),
            dateOfSupplyUtc: Schema.optionalKey(
              Schema.String.annotate({ description: 'Date of supply lot in UTC.' }),
            ),
            deliveryChannel: Schema.optionalKey(
              Schema.Array(Schema.String).annotate({
                description: 'List of delivery channels available.',
              }),
            ),
            dockId: Schema.optionalKey(Schema.String.annotate({ description: 'Dock ID.' })),
            isUnlimited: Schema.optionalKey(
              Schema.Boolean.annotate({
                description:
                  'Indicates whether the SKU\'s availability is unlimited ("infinite inventory").',
              }),
            ),
            keepSellingAfterExpiration: Schema.optionalKey(
              Schema.Boolean.annotate({
                description:
                  'Indicates whether SKU can continue to be sold after the available quantity gets to 0.',
              }),
            ),
            reservedQuantity: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({
                description: 'Reserved quantity of the SKU.',
              }),
            ),
            salesChannel: Schema.optionalKey(
              Schema.Array(Schema.String).annotate({
                description: 'List of sales channels associated.',
              }),
            ),
            skuId: Schema.optionalKey(Schema.String.annotate({ description: 'SKU ID.' })),
            timeToRefill: Schema.optionalKey(
              Schema.String.annotate({ description: 'Time to refill (deprecated).' }),
            ),
            totalQuantity: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({
                description: 'Total quantity of SKU.',
              }),
            ),
            transfer: Schema.optionalKey(Schema.String.annotate({ description: 'Transfer.' })),
            warehouseId: Schema.optionalKey(
              Schema.String.annotate({ description: 'Warehouse ID.' }),
            ),
          }),
        ).annotate({
          jsonSchemaExamples: [
            [
              {
                availableQuantity: 1000000,
                dateOfSupplyUtc: '2020-04-05T00:00:00+00:00',
                deliveryChannels: ['delivery'],
                dockId: '1',
                isUnlimited: true,
                keepSellingAfterExpiration: false,
                reservedQuantity: 0,
                salesChannel: ['1'],
                skuId: '1',
                supplyLotId: null,
                timeToRefill: '12:50:00',
                totalQuantity: 1000000,
                transfer: 'Tranfer1',
                warehouseId: '1',
              },
            ],
          ],
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiLogisticsPvtInventoryItemsSkuIdWarehousesWarehouseId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ skuId: Schema.String, warehouseId: Schema.String }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(
          Schema.Struct({
            availableQuantity: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({
                description:
                  'Amount of items available for sale. Difference between total quantity and reserved quantity.',
              }),
            ),
            dateOfSupplyUtc: Schema.optionalKey(
              Schema.String.annotate({ description: 'Date of supply lot in UTC.' }),
            ),
            deliveryChannel: Schema.optionalKey(
              Schema.Array(Schema.String).annotate({
                description: 'List of delivery channels available.',
              }),
            ),
            dockId: Schema.optionalKey(Schema.String.annotate({ description: 'Dock ID.' })),
            isUnlimited: Schema.optionalKey(
              Schema.Boolean.annotate({
                description:
                  'Indicates whether the SKU\'s availability is unlimited ("infinite inventory").',
              }),
            ),
            keepSellingAfterExpiration: Schema.optionalKey(
              Schema.Boolean.annotate({
                description:
                  'Indicates whether SKU can continue to be sold after the available quantity gets to 0.',
              }),
            ),
            reservedQuantity: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({
                description: 'Reserved quantity of the SKU.',
              }),
            ),
            salesChannel: Schema.optionalKey(
              Schema.Array(Schema.String).annotate({
                description: 'List of sales channels associated.',
              }),
            ),
            skuId: Schema.optionalKey(Schema.String.annotate({ description: 'SKU ID.' })),
            timeToRefill: Schema.optionalKey(
              Schema.String.annotate({ description: 'Time to refill (deprecated).' }),
            ),
            totalQuantity: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({
                description: 'Total quantity of SKU.',
              }),
            ),
            transfer: Schema.optionalKey(Schema.String.annotate({ description: 'Transfer.' })),
            warehouseId: Schema.optionalKey(
              Schema.String.annotate({ description: 'Warehouse ID.' }),
            ),
          }),
        ).annotate({
          jsonSchemaExamples: [
            [
              {
                availableQuantity: 1000000,
                dateOfSupplyUtc: '12020-04-05T00:00:00+00:00',
                deliveryChannels: ['delivery'],
                dockId: '1',
                isUnlimited: true,
                keepSellingAfterExpiration: false,
                reservedQuantity: 0,
                salesChannel: ['1'],
                skuId: '1',
                supplyLotId: '05-05-22',
                timeToRefill: '1',
                totalQuantity: 1000000,
                transfer: 'Transfer 1',
                warehouseId: '1',
              },
            ],
          ],
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiLogisticsPvtInventoryItemsSkuIdWarehousesWarehouseIdSupplyLots: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ skuId: Schema.String, warehouseId: Schema.String }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiLogisticsPvtInventoryItemsSkuIdWarehousesWarehouseIdSupplyLotsSupplyLotId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          skuId: Schema.String,
          warehouseId: Schema.String,
          supplyLotId: Schema.String,
          dateOfSupplyUtc: Schema.String,
          keepSellingAfterExpiration: Schema.Boolean,
          quantity: Schema.Number,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiLogisticsPvtInventoryItemsSkuIdWarehousesWarehouseIdSupplyLotsSupplyLotIdTransfer:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            skuId: Schema.String,
            warehouseId: Schema.String,
            supplyLotId: Schema.String,
          }),
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postApiLogisticsPvtInventoryReservations: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          autorizationExpirationTTL: Schema.String,
          deliveryItemOptions: Schema.Array(
            Schema.Struct({
              aditionalTimeBlockedDays: Schema.String,
              deliveryWindows: Schema.Array(Schema.String).annotate({ description: '' }),
              dockId: Schema.String,
              dockTime: Schema.String,
              item: Schema.Struct({
                additionalHandlingTime: Schema.String,
                dimension: Schema.Struct({
                  height: Schema.Number.check(Schema.isInt32()),
                  length: Schema.Number.check(Schema.isInt32()),
                  weight: Schema.Number.check(Schema.isInt32()),
                  width: Schema.Number.check(Schema.isInt32()),
                }).annotate({
                  jsonSchemaExamples: [{ height: 1, length: 1, weight: 150, width: 1 }],
                }),
                groupItemId: Schema.NullOr(Schema.String),
                id: Schema.String,
                kitItem: Schema.Array(Schema.String).annotate({ description: '' }),
                price: Schema.Number.check(Schema.isInt32()),
                quantity: Schema.Number.check(Schema.isInt32()),
              }).annotate({
                jsonSchemaExamples: [
                  {
                    additionalHandlingTime: '00:00:00',
                    dimension: { height: 1, length: 1, weight: 150, width: 1 },
                    groupItemId: null,
                    id: '2390059',
                    kitItem: [],
                    price: 0,
                    quantity: 1,
                  },
                ],
              }),
              listPrice: Schema.Number,
              location: Schema.Struct({
                country: Schema.String,
                inStore: Schema.Struct({
                  IsCheckedIn: Schema.Boolean,
                  StoreId: Schema.NullOr(Schema.String),
                }).annotate({ jsonSchemaExamples: [{ IsCheckedIn: false, StoreId: null }] }),
                zipCode: Schema.String,
              }).annotate({
                jsonSchemaExamples: [
                  {
                    country: 'BRA',
                    inStore: { IsCheckedIn: false, StoreId: null },
                    zipCode: '22220070',
                  },
                ],
              }),
              promotionalPrice: Schema.Number,
              slaType: Schema.String,
              slaTypeName: Schema.String,
              timeToDockPlusDockTime: Schema.String,
              totalTime: Schema.String,
              transitTime: Schema.String,
              wareHouseId: Schema.NullOr(Schema.String),
            }).annotate({
              jsonSchemaExamples: [
                {
                  aditionalTimeBlockedDays: '00:00:00',
                  deliveryWindows: [],
                  dockId: '1a8bce3',
                  dockTime: '00:00:00',
                  item: {
                    additionalHandlingTime: '00:00:00',
                    dimension: { height: 1, length: 1, weight: 150, width: 1 },
                    groupItemId: null,
                    id: '2390059',
                    kitItem: [],
                    price: 0,
                    quantity: 1,
                  },
                  listPrice: 10.5,
                  location: {
                    country: 'BRA',
                    inStore: { IsCheckedIn: false, StoreId: null },
                    zipCode: '22220070',
                  },
                  promotionalPrice: 10.5,
                  slaType: 'Expressa',
                  slaTypeName: 'Expressa',
                  timeToDockPlusDockTime: '1.00:00:00',
                  totalTime: '3.00:00:00',
                  transitTime: '2.00:00:00',
                  wareHouseId: null,
                },
              ],
            }),
          ).annotate({ description: '' }),
          lockId: Schema.NullOr(Schema.String),
          salesChannel: Schema.String,
        }).annotate({
          jsonSchemaExamples: [
            {
              autorizationExpirationTTL: '00:10:00',
              deliveryItemOptions: [
                {
                  aditionalTimeBlockedDays: '00:00:00',
                  deliveryWindows: [],
                  dockId: '1a8bce3',
                  dockTime: '00:00:00',
                  item: {
                    additionalHandlingTime: '00:00:00',
                    dimension: { height: 1, length: 1, weight: 150, width: 1 },
                    groupItemId: null,
                    id: '2390059',
                    kitItem: [],
                    price: 0,
                    quantity: 1,
                  },
                  listPrice: 10.5,
                  location: {
                    country: 'BRA',
                    inStore: { IsCheckedIn: false, StoreId: null },
                    zipCode: '22220070',
                  },
                  promotionalPrice: 10.5,
                  slaType: 'Expressa',
                  slaTypeName: 'Expressa',
                  timeToDockPlusDockTime: '1.00:00:00',
                  totalTime: '3.00:00:00',
                  transitTime: '2.00:00:00',
                  wareHouseId: null,
                },
              ],
              lockId: null,
              salesChannel: '1',
            },
          ],
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          AuthorizedDateUtc: Schema.String,
          CanceledDateUtc: Schema.String,
          ConfirmedDateUtc: Schema.String,
          Errors: Schema.Array(Schema.String).annotate({ description: '' }),
          IsSucess: Schema.Boolean,
          LastUpdateDateUtc: Schema.String,
          LockId: Schema.String,
          MaximumConfirmationDateUtc: Schema.String,
          PickupPointItemOptions: Schema.NullOr(Schema.String),
          ReservationDateUtc: Schema.String,
          SalesChannel: Schema.String,
          SlaRequest: Schema.Array(
            Schema.Struct({
              deliveryWindows: Schema.NullOr(Schema.String),
              dockId: Schema.String,
              dockTime: Schema.String,
              freightTableId: Schema.String,
              freightTableName: Schema.String,
              item: Schema.Struct({
                additionalHandlingTime: Schema.String,
                dimension: Schema.Struct({
                  height: Schema.Number,
                  length: Schema.Number,
                  maxSumDimension: Schema.Number,
                  weight: Schema.Number,
                  width: Schema.Number,
                }).annotate({
                  jsonSchemaExamples: [
                    { height: 10, length: 35, maxSumDimension: 0, weight: 800, width: 12 },
                  ],
                }),
                groupItemId: Schema.NullOr(Schema.String),
                id: Schema.String,
                kitItem: Schema.Array(Schema.String).annotate({ description: '' }),
                modal: Schema.NullOr(Schema.String),
                price: Schema.Number,
                quantity: Schema.Number.check(Schema.isInt32()),
                unlimitedQuantity: Schema.Boolean,
              }).annotate({
                jsonSchemaExamples: [
                  {
                    additionalHandlingTime: '00:00:00',
                    dimension: {
                      height: 10,
                      length: 35,
                      maxSumDimension: 0,
                      weight: 800,
                      width: 12,
                    },
                    groupItemId: null,
                    id: '2390059',
                    kitItem: [],
                    modal: null,
                    price: 0,
                    quantity: 1,
                    unlimitedQuantity: false,
                  },
                ],
              }),
              listPrice: Schema.Number,
              location: Schema.Struct({
                country: Schema.String,
                deliveryPointId: Schema.NullOr(Schema.String),
                inStore: Schema.Struct({
                  IsCheckedIn: Schema.Boolean,
                  StoreId: Schema.String,
                }).annotate({ jsonSchemaExamples: [{ IsCheckedIn: false, StoreId: '180082' }] }),
                point: Schema.NullOr(Schema.String),
                zipCode: Schema.String,
              }).annotate({
                jsonSchemaExamples: [
                  {
                    country: 'BRA',
                    deliveryPointId: null,
                    inStore: { IsCheckedIn: false, StoreId: '180082' },
                    point: null,
                    zipCode: '22220070',
                  },
                ],
              }),
              pickupStoreInfo: Schema.NullOr(Schema.String),
              promotionalPrice: Schema.Number,
              slaType: Schema.String,
              slaTypeName: Schema.String,
              timeToDockPlusDockTime: Schema.String,
              totalTime: Schema.String,
              transitTime: Schema.String,
              wareHouseId: Schema.String,
              wmsEndPoint: Schema.String,
            }).annotate({
              jsonSchemaExamples: [
                {
                  deliveryWindows: null,
                  dockId: '1_1_1',
                  dockTime: '00:00:00',
                  freightTableId: '11cc4b6',
                  freightTableName: 'Correios PAC',
                  item: {
                    additionalHandlingTime: '00:00:00',
                    dimension: {
                      height: 10,
                      length: 35,
                      maxSumDimension: 0,
                      weight: 800,
                      width: 12,
                    },
                    groupItemId: null,
                    id: '2390059',
                    kitItem: [],
                    modal: null,
                    price: 0,
                    quantity: 1,
                    unlimitedQuantity: false,
                  },
                  listPrice: 10.5,
                  location: {
                    country: 'BRA',
                    deliveryPointId: null,
                    inStore: { IsCheckedIn: false, StoreId: '180082' },
                    point: null,
                    zipCode: '22220070',
                  },
                  pickupStoreInfo: null,
                  promotionalPrice: 10.5,
                  slaType: 'Normal',
                  slaTypeName: 'Normal',
                  timeToDockPlusDockTime: '1.00:00:00',
                  totalTime: '3.00:00:00',
                  transitTime: '2.00:00:00',
                  wareHouseId: '1937054',
                  wmsEndPoint: '',
                },
              ],
            }),
          ).annotate({ description: '' }),
          Status: Schema.Number.check(Schema.isInt32()),
        }).annotate({
          jsonSchemaExamples: [
            {
              AuthorizedDateUtc: '2016-04-15T19:59:20.0397988+00:00',
              CanceledDateUtc: '0001-01-01T00:00:00+00:00',
              ConfirmedDateUtc: '0001-01-01T00:00:00+00:00',
              Errors: [],
              IsSucess: true,
              LastUpdateDateUtc: '2016-04-15T19:59:20.0397988+00:00',
              LockId: '3bfe679d-c0a8-475a-b315-706f84a9deb4',
              MaximumConfirmationDateUtc: '2016-04-15T20:09:20.0397988+00:00',
              PickupPointItemOptions: null,
              ReservationDateUtc: '2016-04-15T19:59:20.0397988+00:00',
              SalesChannel: '2',
              SlaRequest: [
                {
                  deliveryWindows: null,
                  dockId: '1_1_1',
                  dockTime: '00:00:00',
                  freightTableId: '11cc4b6',
                  freightTableName: 'Correios PAC',
                  item: {
                    additionalHandlingTime: '00:00:00',
                    dimension: {
                      height: 10,
                      length: 35,
                      maxSumDimension: 0,
                      weight: 800,
                      width: 12,
                    },
                    groupItemId: null,
                    id: '2390059',
                    kitItem: [],
                    modal: null,
                    price: 0,
                    quantity: 1,
                    unlimitedQuantity: false,
                  },
                  listPrice: 10.5,
                  location: {
                    country: 'BRA',
                    deliveryPointId: null,
                    inStore: { IsCheckedIn: false, StoreId: '180082' },
                    point: null,
                    zipCode: '22220070',
                  },
                  pickupStoreInfo: null,
                  promotionalPrice: 10.5,
                  slaType: 'Normal',
                  slaTypeName: 'Normal',
                  timeToDockPlusDockTime: '1.00:00:00',
                  totalTime: '3.00:00:00',
                  transitTime: '2.00:00:00',
                  wareHouseId: '1937054',
                  wmsEndPoint: '',
                },
              ],
              Status: 1,
            },
          ],
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiLogisticsPvtInventoryReservationsReservationId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ reservationId: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          AuthorizedDateUtc: Schema.optionalKey(
            Schema.String.annotate({ description: 'Authorized date in UTC.' }),
          ),
          CanceledDateUtc: Schema.optionalKey(
            Schema.String.annotate({ description: 'Canceled date in UTC.' }),
          ),
          ConfirmedDateUtc: Schema.optionalKey(
            Schema.String.annotate({ description: 'Confirmed date in UTC.' }),
          ),
          Errors: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'Information on errors, if there are any.',
            }),
          ),
          IsSucess: Schema.optionalKey(Schema.Boolean),
          LastUpdateDateUtc: Schema.optionalKey(
            Schema.String.annotate({ description: 'Date of the last update in UTC.' }),
          ),
          LockId: Schema.optionalKey(Schema.String.annotate({ description: 'Lock ID.' })),
          MaximumConfirmationDateUtc: Schema.optionalKey(
            Schema.String.annotate({ description: 'Maximum confirmation date in UTC.' }),
          ),
          PickupPointItemOptions: Schema.optionalKey(
            Schema.String.annotate({ description: 'Pickup point item options.' }),
          ),
          ReservationDateUtc: Schema.optionalKey(
            Schema.String.annotate({ description: 'Reservation date in UTC.' }),
          ),
          SalesChannel: Schema.optionalKey(
            Schema.String.annotate({ description: 'Sales channel.' }),
          ),
          SlaRequest: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                deliveryWindows: Schema.optionalKey(Schema.NullOr(Schema.String)),
                dockId: Schema.optionalKey(Schema.String),
                dockTime: Schema.optionalKey(Schema.String),
                freightTableId: Schema.optionalKey(Schema.String),
                freightTableName: Schema.optionalKey(Schema.String),
                item: Schema.optionalKey(
                  Schema.Struct({
                    additionalHandlingTime: Schema.String,
                    dimension: Schema.Struct({
                      height: Schema.Number,
                      length: Schema.Number,
                      maxSumDimension: Schema.Number,
                      weight: Schema.Number,
                      width: Schema.Number,
                    }).annotate({
                      jsonSchemaExamples: [
                        { height: 10, length: 35, maxSumDimension: 0, weight: 800, width: 12 },
                      ],
                    }),
                    groupItemId: Schema.NullOr(Schema.String),
                    id: Schema.String,
                    kitItem: Schema.Array(Schema.String).annotate({ description: '' }),
                    modal: Schema.NullOr(Schema.String),
                    price: Schema.Number,
                    quantity: Schema.Number.check(Schema.isInt32()),
                    unlimitedQuantity: Schema.Boolean,
                  }).annotate({
                    jsonSchemaExamples: [
                      {
                        additionalHandlingTime: '00:00:00',
                        dimension: {
                          height: 10,
                          length: 35,
                          maxSumDimension: 0,
                          weight: 800,
                          width: 12,
                        },
                        groupItemId: null,
                        id: '2390059',
                        kitItem: [],
                        modal: null,
                        price: 0,
                        quantity: 1,
                        unlimitedQuantity: false,
                      },
                    ],
                  }),
                ),
                listPrice: Schema.optionalKey(Schema.Number),
                location: Schema.optionalKey(
                  Schema.Struct({
                    country: Schema.String,
                    deliveryPointId: Schema.NullOr(Schema.String),
                    inStore: Schema.Struct({
                      IsCheckedIn: Schema.Boolean,
                      StoreId: Schema.String,
                    }).annotate({
                      jsonSchemaExamples: [{ IsCheckedIn: false, StoreId: '180082' }],
                    }),
                    point: Schema.NullOr(Schema.String),
                    zipCode: Schema.String,
                  }).annotate({
                    jsonSchemaExamples: [
                      {
                        country: 'BRA',
                        deliveryPointId: null,
                        inStore: { IsCheckedIn: false, StoreId: '180082' },
                        point: null,
                        zipCode: '22220070',
                      },
                    ],
                  }),
                ),
                pickupStoreInfo: Schema.optionalKey(Schema.NullOr(Schema.String)),
                promotionalPrice: Schema.optionalKey(Schema.Number),
                slaType: Schema.optionalKey(Schema.String),
                slaTypeName: Schema.optionalKey(Schema.String),
                timeToDockPlusDockTime: Schema.optionalKey(Schema.String),
                totalTime: Schema.optionalKey(Schema.String),
                transitTime: Schema.optionalKey(Schema.String),
                wareHouseId: Schema.optionalKey(Schema.String),
                wmsEndPoint: Schema.optionalKey(Schema.String),
              }),
            ).annotate({ description: 'Information on SLA request.' }),
          ),
          Status: Schema.optionalKey(
            Schema.Number.check(Schema.isInt32()).annotate({
              description:
                'Reservation status, being:\n\r`0`: `NotCommitted`\n\r`1`: `Authorized`\n\r`2`: `Confirmed`\n\r`3`: `Canceled_AbortedCommitted`\n\r`4`: `Canceled_AuthorizationExpired`\n\r`5`: `Canceled_Manually`',
            }),
          ),
        }).annotate({
          jsonSchemaExamples: [
            {
              AuthorizedDateUtc: '2016-04-15T19:59:20.0397988+00:00',
              CanceledDateUtc: '0001-01-01T00:00:00+00:00',
              ConfirmedDateUtc: '0001-01-01T00:00:00+00:00',
              Errors: [],
              IsSucess: true,
              LastUpdateDateUtc: '2016-04-15T19:59:20.0397988+00:00',
              LockId: '3bfe679d-c0a8-475a-b315-706f84a9deb4',
              MaximumConfirmationDateUtc: '2016-04-15T20:09:20.0397988+00:00',
              PickupPointItemOptions: 'PUP 1',
              ReservationDateUtc: '2016-04-15T19:59:20.0397988+00:00',
              SalesChannel: '2',
              SlaRequest: [
                {
                  deliveryWindows: null,
                  dockId: '1_1_1',
                  dockTime: '00:00:00',
                  freightTableId: '11cc4b6',
                  freightTableName: 'Correios PAC',
                  item: {
                    additionalHandlingTime: '00:00:00',
                    dimension: {
                      height: 10,
                      length: 35,
                      maxSumDimension: 0,
                      weight: 800,
                      width: 12,
                    },
                    groupItemId: null,
                    id: '2390059',
                    kitItem: [],
                    modal: null,
                    price: 0,
                    quantity: 1,
                    unlimitedQuantity: false,
                  },
                  listPrice: 10.5,
                  location: {
                    country: 'BRA',
                    deliveryPointId: null,
                    inStore: { IsCheckedIn: false, StoreId: '180082' },
                    point: null,
                    zipCode: '22220070',
                  },
                  pickupStoreInfo: null,
                  promotionalPrice: 10.5,
                  slaType: 'Normal',
                  slaTypeName: 'Normal',
                  timeToDockPlusDockTime: '1.00:00:00',
                  totalTime: '3.00:00:00',
                  transitTime: '2.00:00:00',
                  wareHouseId: '1937054',
                  wmsEndPoint: '',
                },
              ],
              Status: 1,
            },
          ],
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiLogisticsPvtInventoryReservationsReservationIdAcknowledge: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ reservationId: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiLogisticsPvtInventoryReservationsReservationIdCancel: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ reservationId: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiLogisticsPvtInventoryReservationsReservationIdConfirm: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ reservationId: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiLogisticsPvtInventoryReservationsWarehouseIdSkuId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ warehouseId: Schema.String, skuId: Schema.String }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiLogisticsPvtInventorySkusSkuId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ skuId: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          balance: Schema.Array(
            Schema.Struct({
              hasUnlimitedQuantity: Schema.Boolean,
              reservedQuantity: Schema.Number.check(Schema.isInt32()),
              totalQuantity: Schema.Number.check(Schema.isInt32()),
              warehouseId: Schema.String,
              warehouseName: Schema.String,
            }).annotate({
              jsonSchemaExamples: [
                {
                  hasUnlimitedQuantity: false,
                  reservedQuantity: 9,
                  totalQuantity: 101,
                  warehouseId: '1937054',
                  warehouseName: 'Estoque A',
                },
              ],
            }),
          ).annotate({ description: '' }),
          skuId: Schema.String,
        }).annotate({
          jsonSchemaExamples: [
            {
              balance: [
                {
                  hasUnlimitedQuantity: false,
                  reservedQuantity: 9,
                  totalQuantity: 101,
                  warehouseId: '1937054',
                  warehouseName: 'Estoque A',
                },
                {
                  hasUnlimitedQuantity: false,
                  reservedQuantity: 0,
                  totalQuantity: 100,
                  warehouseId: 'avl',
                  warehouseName: 'Estoque InStore',
                },
                {
                  hasUnlimitedQuantity: false,
                  reservedQuantity: 0,
                  totalQuantity: 100,
                  warehouseId: '1448dc2',
                  warehouseName: 'Estoque C',
                },
                {
                  hasUnlimitedQuantity: false,
                  reservedQuantity: 0,
                  totalQuantity: 100,
                  warehouseId: '140ac66',
                  warehouseName: 'Estoque B',
                },
                {
                  hasUnlimitedQuantity: false,
                  reservedQuantity: 0,
                  totalQuantity: 100,
                  warehouseId: 'pickuppoint',
                  warehouseName: 'PickupPoint',
                },
                {
                  hasUnlimitedQuantity: false,
                  reservedQuantity: 0,
                  totalQuantity: 200,
                  warehouseId: 'pickuppoint_2',
                  warehouseName: 'PickupPoint 2',
                },
                {
                  hasUnlimitedQuantity: false,
                  reservedQuantity: 0,
                  totalQuantity: 1011,
                  warehouseId: '15bfc76',
                  warehouseName: 'Estoque Principal',
                },
              ],
              skuId: '2390059',
            },
          ],
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiLogisticsPvtInventorySkusSkuIdWarehousesWarehouseId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          skuId: Schema.String,
          warehouseId: Schema.String,
          dateUtcOnBalanceSystem: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Defines the corresponding moment to the informed warehouse. It is useful due to the liberation of handling order reservations. \r\n\r\nWhen requested as `null`, this value will be the date/time of the request. Its format is `DateTimeOffset`, as in `yyyy-mm-dd-Thh:mm:ss`. For example: `2022-03-15T00:52:16`.',
              jsonSchemaExamples: ['null'],
            }),
          ),
          quantity: Schema.Number.check(Schema.isInt32()),
          'timeToRefill (deprecated)': Schema.String,
          unlimitedQuantity: Schema.Boolean,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiLogisticsPvtShippingPolicies: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.String.annotate({ jsonSchemaExamples: ['page'] }),
          perPage: Schema.String.annotate({ jsonSchemaExamples: ['perPage'] }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiLogisticsPvtShippingPolicies: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          businessHourSettings: Schema.Struct({
            carrierBusinessHours: Schema.Array(
              Schema.Struct({
                closingTime: Schema.String.annotate({
                  description: 'Closing time.',
                  jsonSchemaExamples: ['23:59:59'],
                }),
                dayOfWeek: Schema.Number.check(Schema.isInt()).annotate({
                  description: 'Day of the week, from `0` (sunday) to `6` (saturday).',
                  jsonSchemaExamples: [1],
                }),
                openingTime: Schema.String.annotate({
                  description: 'Opening time.',
                  jsonSchemaExamples: ['00:00:00'],
                }),
              }).annotate({ description: 'Object containing business hour configuration.' }),
            ).annotate({
              description: 'Array containing objects with business hour configurations.',
            }),
            isOpenOutsideBusinessHours: Schema.Boolean.annotate({
              description:
                'Select whether the shipping policy allows deliveries outside business hours.',
              jsonSchemaExamples: [true],
            }),
          }).annotate({
            description: 'Business hour configuration.',
            jsonSchemaExamples: [
              {
                carrierBusinessHours: [
                  { closingTime: '18:59:59', dayOfWeek: 0, openingTime: '09:00:00' },
                ],
                isOpenOutsideBusinessHours: true,
              },
            ],
          }),
          carrierSchedule: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                dayOfWeek: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({
                    description: 'Day of the week, from `0` (sunday) to `6` (saturday).',
                    jsonSchemaExamples: [0],
                  }),
                ),
                timeLimit: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'Time limit.',
                    jsonSchemaExamples: ['time_limit'],
                  }),
                ),
              }),
            ).annotate({
              description: 'Schedule sent by the carrier, to configure Shipping policy',
            }),
          ),
          cubicWeightSettings: Schema.Struct({
            minimunAcceptableVolumetricWeight: Schema.Number.annotate({
              description: '',
              jsonSchemaExamples: [0],
            }),
            volumetricFactor: Schema.Number.annotate({
              description: 'Factor that will be used on the cubic weight calculation.',
              jsonSchemaExamples: [0],
            }),
          }).annotate({
            description: "Measure that accounts package's volume, and not only weight.",
            jsonSchemaExamples: [{ minimunAcceptableVolumetricWeight: 5, volumetricFactor: 3 }],
          }),
          deliveryScheduleSettings: Schema.Struct({
            dayOfWeekForDelivery: Schema.Array(
              Schema.Struct({
                dayOfWeek: Schema.Number.check(Schema.isInt()).annotate({
                  description: 'Day of the week, from `0` (sunday) to `6` (saturday).',
                  jsonSchemaExamples: [2],
                }),
                deliveryRanges: Schema.Array(
                  Schema.Struct({
                    deliveryCapacity: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          capacityType: Schema.String.annotate({
                            description:
                              'Defines how the delivery capacity is measured for this reservation window, by maximum number of orders (`"ORDERS_QUANTITY"`) or SKUs (`"SKUS_QUANTITY"`).',
                            jsonSchemaExamples: ['ORDERS_QUANTITY'],
                          }),
                          maxValue: Schema.Number.annotate({
                            description:
                              'Maximum number of orders or SKUs that the store is capable of fulfilling.',
                            jsonSchemaExamples: [0],
                          }),
                        }).annotate({
                          jsonSchemaExamples: [{ capacityType: 'ORDERS_QUANTITY', maxValue: 55 }],
                        }),
                      ).annotate({
                        description:
                          'Sets maximum delivery capacity for a given reservation window for scheduled delivery.',
                      }),
                    ),
                    endTime: Schema.String.annotate({
                      description: 'End time for day of the week.',
                      jsonSchemaExamples: ['12:30:00'],
                    }),
                    listPrice: Schema.Number.annotate({
                      description: 'List price for day of the week.',
                      jsonSchemaExamples: [0],
                    }),
                    startTime: Schema.String.annotate({
                      description: 'Start time for day of the week.',
                      jsonSchemaExamples: ['11:00:00'],
                    }),
                  }),
                ).annotate({ description: 'Reservation windows for scheduled delivery.' }),
              }),
            ).annotate({
              description:
                'Select the chosen days for delivery. Values for each day of the week are: 0 = sunday, 1 = monday, 2 = tuesday, 3 = wednesday, 4 = thursday, 5 = friday, 6 = saturday. Make sure to add the available hours for the chosen days, following the example.',
              jsonSchemaExamples: [
                [
                  {
                    dayOfWeek: 2,
                    deliveryRanges: [
                      { endTime: '12:00:00', listPrice: 10, startTime: '08:00:00' },
                      { endTime: '18:00:00', listPrice: 10, startTime: '12:01:00' },
                    ],
                    maxRangeDelivery: 5,
                  },
                ],
              ],
            }),
            maxRangeDelivery: Schema.Number.annotate({
              description:
                "Range of days available within a delivery window, for the customer to choose the scheduled delivery. For example, if the configured maxRangeDelivery is equal 7, and the customer buys something on a Tuesday, the options for scheduled delivery will be shown until the following Tuesday (7 days from the purchase day). If no options are available within the maxRangeDelivery set, this shipping policy won't be shown on the checkout.",
              jsonSchemaExamples: [0],
            }),
            useDeliverySchedule: Schema.Boolean.annotate({
              description: 'Select the Scheduled Delivery configuration.',
              jsonSchemaExamples: [true],
            }),
          }).annotate({
            description: 'Settings for the Scheduled Delivery feature.',
            jsonSchemaExamples: [
              {
                dayOfWeekForDelivery: [
                  {
                    dayOfWeek: 2,
                    deliveryRanges: [
                      { endTime: '12:00:00', listPrice: 5, startTime: '08:00:00' },
                      { endTime: '18:00:00', listPrice: 10, startTime: '12:01:00' },
                    ],
                  },
                ],
                maxRangeDelivery: 5,
                useDeliverySchedule: true,
              },
            ],
          }),
          id: Schema.String.annotate({
            description: 'ID of the shipping policy.',
            jsonSchemaExamples: ['123'],
          }),
          isActive: Schema.Boolean.annotate({
            description: 'Indicates whether shipping policy is active or not.',
            jsonSchemaExamples: [false],
          }),
          maxDimension: Schema.Struct({
            largestMeasure: Schema.Number.annotate({
              description: 'Largest measure of the package.',
              jsonSchemaExamples: [0],
            }),
            maxMeasureSum: Schema.Number.annotate({
              description: 'Sum of all maximum measures of the package.',
              jsonSchemaExamples: [0],
            }),
          }).annotate({
            description:
              'Object containing attributes of maximum dimension permitted by the shipping policy (carrier).',
            jsonSchemaExamples: [{ largestMeasure: 15, maxMeasureSum: 25 }],
          }),
          maximumValueAceptable: Schema.Number.annotate({
            description: 'Maximum value accepted by the carrier, to realize the shipping.',
            jsonSchemaExamples: [0],
          }),
          minimumValueAceptable: Schema.Number.annotate({
            description: 'Minimum value accepted by the carrier, to realize the shipping.',
            jsonSchemaExamples: [0],
          }),
          modalSettings: Schema.Struct({
            modals: Schema.Array(Schema.Unknown).annotate({
              description: 'Type of special freight.',
              jsonSchemaExamples: [['Modal1']],
            }),
            useOnlyItemsWithDefinedModal: Schema.Boolean.annotate({
              description:
                "When set as `true`, the modal's configurations will apply only for items with a defined modal.",
              jsonSchemaExamples: [false],
            }),
          }).annotate({
            description:
              'Configurations for the [modal](https://help.vtex.com/en/tutorial/how-does-the-modal-work--tutorials_125), which is the attachement of a specific product to a carrier specialized in delivering that type of product.',
            jsonSchemaExamples: [{ modals: ['Modal1'], useOnlyItemsWithDefinedModal: false }],
          }),
          name: Schema.String.annotate({
            description: 'Name of the shipping policy.',
            jsonSchemaExamples: ['Normal'],
          }),
          numberOfItemsPerShipment: Schema.Number.check(Schema.isInt()).annotate({
            description:
              "Capacity of your store's logistics of shipment, determines number of items permitted per shipment.",
            jsonSchemaExamples: [5],
          }),
          pickupPointsSettings: Schema.Struct({
            pickupPointIds: Schema.Array(Schema.Unknown).annotate({
              description: 'Insert the IDs for pickup points previously configured in your store.',
              jsonSchemaExamples: [['Id1', 'Id2']],
            }),
            pickupPointTags: Schema.Array(Schema.Unknown).annotate({
              description: 'Insert the tags for pickup points previously configured in your store.',
              jsonSchemaExamples: [['Tag1', 'Tag2']],
            }),
            sellers: Schema.Array(Schema.Unknown).annotate({
              description:
                'Sellers that will be associated with the [pickup points](https://help.vtex.com/en/tutorial/pickup-points--2fljn6wLjn8M4lJHA6HP3R) of the shipping policy being created.',
              jsonSchemaExamples: [['Seller1']],
            }),
          }).annotate({
            description: 'Configuration for Pickup Points.',
            jsonSchemaExamples: [
              { pickupPointIds: ['null'], pickupPointTags: ['null'], sellers: ['cosmetics2'] },
            ],
          }),
          shippingMethod: Schema.String.annotate({
            description:
              'Type of shipping available for this shipping policy (carrier). Options shown on freight simulation',
            jsonSchemaExamples: ['Normal'],
          }),
          weekendAndHolidays: Schema.Struct({
            holiday: Schema.Boolean.annotate({
              description: 'Does the shipping policy allow deliveries onholidays?',
              jsonSchemaExamples: [false],
            }),
            saturday: Schema.Boolean.annotate({
              description: 'Does the shipping policy allow deliveries on saturdays?',
              jsonSchemaExamples: [false],
            }),
            sunday: Schema.Boolean.annotate({
              description: 'Does the shipping policy allow deliveries on sundays?',
              jsonSchemaExamples: [false],
            }),
          }).annotate({
            description: 'If the shipping policy includes deliveries on weekends and holidays.',
            jsonSchemaExamples: [{ holiday: false, saturday: false, sunday: false }],
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiLogisticsPvtShippingPoliciesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String.annotate({ jsonSchemaExamples: ['id'] }) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiLogisticsPvtShippingPoliciesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ jsonSchemaExamples: ['shippingpolicyid1'] }),
          deliveryOnWeekends: Schema.Boolean.annotate({
            description: 'If the shipping policy (carrier) delivers on weekends',
            jsonSchemaExamples: [false],
          }),
          deliveryScheduleSettings: Schema.optionalKey(
            Schema.Struct({
              dayOfWeekForDelivery: Schema.Array(
                Schema.Struct({
                  dayOfWeek: Schema.Number.check(Schema.isInt()).annotate({
                    description: 'Day of the week, from `0` (sunday) to `6` (saturday).',
                    jsonSchemaExamples: [2],
                  }),
                  deliveryRanges: Schema.Array(
                    Schema.Struct({
                      deliveryCapacity: Schema.optionalKey(
                        Schema.Array(
                          Schema.Struct({
                            capacityType: Schema.String.annotate({
                              description:
                                'Defines how the delivery capacity is measured for this reservation window, by maximum number of orders (`"ORDERS_QUANTITY"`) or SKUs (`"SKUS_QUANTITY"`).',
                              jsonSchemaExamples: ['ORDERS_QUANTITY'],
                            }),
                            maxValue: Schema.Number.annotate({
                              description:
                                'Maximum number of orders or SKUs that the store is capable of fulfilling.',
                              jsonSchemaExamples: [0],
                            }),
                          }).annotate({
                            jsonSchemaExamples: [{ capacityType: 'ORDERS_QUANTITY', maxValue: 55 }],
                          }),
                        ).annotate({
                          description:
                            'Sets maximum delivery capacity for a given reservation window for scheduled delivery.',
                        }),
                      ),
                      endTime: Schema.String.annotate({
                        description: 'End time for day of the week.',
                        jsonSchemaExamples: ['12:30:00'],
                      }),
                      listPrice: Schema.Number.annotate({
                        description: 'List price for day of the week.',
                        jsonSchemaExamples: [0],
                      }),
                      startTime: Schema.String.annotate({
                        description: 'Start time for day of the week.',
                        jsonSchemaExamples: ['11:00:00'],
                      }),
                    }),
                  ).annotate({ description: 'Reservation windows for scheduled delivery.' }),
                }),
              ).annotate({
                description:
                  'Select the chosen days for delivery. Values for each day of the week are: 0 = sunday, 1 = monday, 2 = tuesday, 3 = wednesday, 4 = thursday, 5 = friday, 6 = saturday. Make sure to add the available hours for the chosen days, following the example.',
              }),
              maxRangeDelivery: Schema.Number.annotate({
                description:
                  "Range of days available within a delivery window, for the customer to choose the scheduled delivery. For example, if the configured maxRangeDelivery is equal 7, and the customer buys something on a Tuesday, the options for scheduled delivery will be shown until the following Tuesday (7 days from the purchase day). If no options are available within the maxRangeDelivery set, this shipping policy won't be shown on the checkout.",
                jsonSchemaExamples: [0],
              }),
              useDeliverySchedule: Schema.Boolean.annotate({
                description: 'Select the Scheduled Delivery configuration.',
                jsonSchemaExamples: [true],
              }),
            }).annotate({ description: 'Settings for the Scheduled Delivery feature.' }),
          ),
          isActive: Schema.Boolean.annotate({
            description: 'If the shipping policy is active or not.',
            jsonSchemaExamples: [true],
          }),
          maxDimension: Schema.Struct({
            largestMeasure: Schema.Number.annotate({
              description: 'Largest measure of the package.',
              jsonSchemaExamples: [0],
            }),
            maxMeasureSum: Schema.Number.annotate({
              description: 'Sum of all maximum measures of the package.',
              jsonSchemaExamples: [0],
            }),
          }).annotate({
            description:
              'Object containing attributes of maximum dimension permitted by the shipping policy (carrier).',
            jsonSchemaExamples: [{ largestMeasure: 10, maxMeasureSum: 30 }],
          }),
          name: Schema.String.annotate({
            description: 'Name of the shipping policy',
            jsonSchemaExamples: ['Correios PAC'],
          }),
          shippingMethod: Schema.String.annotate({
            description:
              'Type of shipping available for this shipping policy (carrier). Options shown on freight simulation.',
            jsonSchemaExamples: ['Normal'],
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiLogisticsPvtShippingPoliciesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String.annotate({ jsonSchemaExamples: ['id'] }) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiLogisticsPvtShippingCalculate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Array(
          Schema.Struct({
            items: Schema.Array(
              Schema.Struct({
                additionalHandlingTime: Schema.String,
                dimension: Schema.Struct({
                  height: Schema.Number.check(Schema.isInt32()),
                  length: Schema.Number.check(Schema.isInt32()),
                  weight: Schema.Number.check(Schema.isInt32()),
                  width: Schema.Number.check(Schema.isInt32()),
                }).annotate({
                  jsonSchemaExamples: [{ height: 1, length: 1, weight: 150, width: 1 }],
                }),
                groupItemId: Schema.NullOr(Schema.String),
                id: Schema.String,
                kitItem: Schema.Array(
                  Schema.Struct({
                    additionalHandlingTime: Schema.String,
                    dimension: Schema.Struct({
                      height: Schema.Number.check(Schema.isInt32()),
                      length: Schema.Number.check(Schema.isInt32()),
                      weight: Schema.Number.check(Schema.isInt32()),
                      width: Schema.Number.check(Schema.isInt32()),
                    }).annotate({
                      jsonSchemaExamples: [{ height: 1, length: 1, weight: 150, width: 1 }],
                    }),
                    groupItemId: Schema.NullOr(Schema.String),
                    id: Schema.String,
                    kitItem: Schema.Array(Schema.String).annotate({ description: '' }),
                    price: Schema.Number.check(Schema.isInt32()),
                    quantity: Schema.Number.check(Schema.isInt32()),
                  }).annotate({
                    jsonSchemaExamples: [
                      {
                        additionalHandlingTime: '00:00:00',
                        dimension: { height: 5, length: 17, weight: 150, width: 17 },
                        groupItemId: null,
                        id: '2000042',
                        kitItem: [],
                        price: 0,
                        quantity: 1,
                      },
                    ],
                  }),
                ).annotate({ description: '' }),
                price: Schema.Number.check(Schema.isInt32()),
                quantity: Schema.Number.check(Schema.isInt32()),
              }).annotate({
                jsonSchemaExamples: [
                  {
                    additionalHandlingTime: '00:00:00',
                    dimension: { height: 5, length: 17, weight: 150, width: 17 },
                    groupItemId: null,
                    id: '1',
                    kitItem: [
                      {
                        additionalHandlingTime: '00:00:00',
                        dimension: { height: 5, length: 17, weight: 150, width: 17 },
                        groupItemId: null,
                        id: '2000042',
                        kitItem: [],
                        price: 0,
                        quantity: 1,
                      },
                      {
                        additionalHandlingTime: '00:00:00',
                        dimension: { height: 5, length: 17, weight: 150, width: 17 },
                        groupItemId: null,
                        id: '2390059',
                        kitItem: [],
                        price: 0,
                        quantity: 1,
                      },
                    ],
                    price: 0,
                    quantity: 1,
                  },
                ],
              }),
            ).annotate({ description: '' }),
            location: Schema.Struct({
              country: Schema.String,
              point: Schema.Array(Schema.Number).annotate({ description: '' }),
              zipCode: Schema.String,
            }).annotate({
              jsonSchemaExamples: [
                { country: 'BRA', point: [-43.32475950000003, -22.9999575], zipCode: '22780084' },
              ],
            }),
            salesChannel: Schema.String,
          }).annotate({
            jsonSchemaExamples: [
              {
                items: [
                  {
                    additionalHandlingTime: '00:00:00',
                    dimension: { height: 5, length: 17, weight: 150, width: 17 },
                    groupItemId: null,
                    id: '1',
                    kitItem: [
                      {
                        additionalHandlingTime: '00:00:00',
                        dimension: { height: 5, length: 17, weight: 150, width: 17 },
                        groupItemId: null,
                        id: '2000042',
                        kitItem: [],
                        price: 0,
                        quantity: 1,
                      },
                      {
                        additionalHandlingTime: '00:00:00',
                        dimension: { height: 5, length: 17, weight: 150, width: 17 },
                        groupItemId: null,
                        id: '2390059',
                        kitItem: [],
                        price: 0,
                        quantity: 1,
                      },
                    ],
                    price: 0,
                    quantity: 1,
                  },
                ],
                location: {
                  country: 'BRA',
                  point: [-43.32475950000003, -22.9999575],
                  zipCode: '22780084',
                },
                salesChannel: '1',
              },
            ],
          }),
        ).annotate({ description: '' }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(
          Schema.Array(
            Schema.Struct({
              aditionalTimeBlockedDays: Schema.String,
              availabilityQuantity: Schema.Number.check(Schema.isInt32()),
              carrierSchedule: Schema.Array(Schema.String).annotate({ description: '' }),
              coordinates: Schema.NullOr(Schema.String),
              deliveryOnWeekends: Schema.Boolean,
              deliveryWindows: Schema.Array(
                Schema.Struct({
                  endDateUtc: Schema.optionalKey(Schema.String),
                  listPrice: Schema.optionalKey(Schema.Number),
                  startDateUtc: Schema.optionalKey(Schema.String),
                }).annotate({
                  jsonSchemaExamples: [
                    {
                      endDateUtc: '2016-04-20T12:00:00+00:00',
                      listPrice: 10,
                      startDateUtc: '2016-04-20T08:00:00+00:00',
                    },
                  ],
                }),
              ).annotate({ description: '' }),
              dockId: Schema.String,
              dockTime: Schema.String,
              freightTableId: Schema.String,
              freightTableName: Schema.String,
              itemId: Schema.String,
              listPrice: Schema.Number,
              location: Schema.Struct({
                country: Schema.String,
                deliveryPointId: Schema.NullOr(Schema.String),
                inStore: Schema.Struct({
                  IsCheckedIn: Schema.Boolean,
                  StoreId: Schema.String,
                }).annotate({ jsonSchemaExamples: [{ IsCheckedIn: false, StoreId: '180082' }] }),
                point: Schema.NullOr(Schema.String),
                zipCode: Schema.String,
              }).annotate({
                jsonSchemaExamples: [
                  {
                    country: 'BRA',
                    deliveryPointId: null,
                    inStore: { IsCheckedIn: false, StoreId: '180082' },
                    point: null,
                    zipCode: '22220070',
                  },
                ],
              }),
              pickupStoreInfo: Schema.NullOr(Schema.String),
              quantity: Schema.Number.check(Schema.isInt32()),
              restrictedFreight: Schema.NullOr(Schema.String),
              salesChannel: Schema.String,
              slaType: Schema.String,
              slaTypeName: Schema.String,
              timeToDockPlusDockTime: Schema.String,
              totalTime: Schema.String,
              transitTime: Schema.String,
              wareHouseId: Schema.String,
            }).annotate({
              jsonSchemaExamples: [
                {
                  aditionalTimeBlockedDays: '00:00:00',
                  availabilityQuantity: 500,
                  carrierSchedule: [],
                  coordinates: null,
                  deliveryOnWeekends: false,
                  deliveryWindows: [
                    {
                      endDateUtc: '2016-04-20T12:00:00+00:00',
                      listPrice: 10,
                      startDateUtc: '2016-04-20T08:00:00+00:00',
                    },
                    {
                      endDateUtc: '2016-04-20T18:00:00+00:00',
                      listPrice: 10,
                      startDateUtc: '2016-04-20T12:01:00+00:00',
                    },
                    {
                      endDateUtc: '2016-04-21T12:00:00+00:00',
                      listPrice: 10,
                      startDateUtc: '2016-04-21T08:00:00+00:00',
                    },
                    {
                      endDateUtc: '2016-04-21T18:00:00+00:00',
                      listPrice: 10,
                      startDateUtc: '2016-04-21T12:01:00+00:00',
                    },
                    {
                      endDateUtc: '2016-04-22T12:00:00+00:00',
                      listPrice: 10,
                      startDateUtc: '2016-04-22T08:00:00+00:00',
                    },
                    {
                      endDateUtc: '2016-04-22T18:00:00+00:00',
                      listPrice: 10,
                      startDateUtc: '2016-04-22T12:01:00+00:00',
                    },
                    {
                      endDateUtc: '2016-04-23T12:00:00+00:00',
                      listPrice: 10,
                      startDateUtc: '2016-04-23T08:00:00+00:00',
                    },
                    {
                      endDateUtc: '2016-04-23T18:00:00+00:00',
                      listPrice: 10,
                      startDateUtc: '2016-04-23T12:01:00+00:00',
                    },
                    {
                      endDateUtc: '2016-04-24T12:00:00+00:00',
                      listPrice: 10,
                      startDateUtc: '2016-04-24T08:00:00+00:00',
                    },
                    {
                      endDateUtc: '2016-04-24T18:00:00+00:00',
                      listPrice: 10,
                      startDateUtc: '2016-04-24T12:01:00+00:00',
                    },
                    {
                      endDateUtc: '2016-04-25T12:00:00+00:00',
                      listPrice: 10,
                      startDateUtc: '2016-04-25T08:00:00+00:00',
                    },
                    {
                      endDateUtc: '2016-04-25T18:00:00+00:00',
                      listPrice: 10,
                      startDateUtc: '2016-04-25T12:01:00+00:00',
                    },
                    {
                      endDateUtc: '2016-04-26T12:00:00+00:00',
                      listPrice: 10,
                      startDateUtc: '2016-04-26T08:00:00+00:00',
                    },
                    {
                      endDateUtc: '2016-04-26T18:00:00+00:00',
                      listPrice: 10,
                      startDateUtc: '2016-04-26T12:01:00+00:00',
                    },
                  ],
                  dockId: '1_1_1',
                  dockTime: '00:00:00',
                  freightTableId: 'teste1',
                  freightTableName: 'Entrega Agendada',
                  itemId: '2389945',
                  listPrice: 5.25,
                  location: {
                    country: 'BRA',
                    deliveryPointId: null,
                    inStore: { IsCheckedIn: false, StoreId: '180082' },
                    point: null,
                    zipCode: '22220070',
                  },
                  pickupStoreInfo: null,
                  quantity: 1,
                  restrictedFreight: null,
                  salesChannel: '1',
                  slaType: 'Entrega Agendada',
                  slaTypeName: 'Entrega Agendada',
                  timeToDockPlusDockTime: '1.00:00:00',
                  totalTime: '3.00:00:00',
                  transitTime: '2.00:00:00',
                  wareHouseId: '1937054',
                },
              ],
            }),
          ),
        ),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
