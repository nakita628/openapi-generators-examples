import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const apiRouter = t.router({
  getApiLogisticsCapacityResourcesCarrierCapacityTypeShippingPolicyIdTimeFrames: t.procedure
    .input(
      z.object({
        capacityType: z.string().meta({ examples: ['{{capacityType}}'] }),
        shippingPolicyId: z.string().meta({ examples: ['{{shippingPolicyId}}'] }),
        rangeStart: z.string().meta({ examples: ['yyyy-mm-dd'] }),
        rangeEnd: z.string().meta({ examples: ['yyyy-mm-dd'] }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiLogisticsCapacityResourcesCarrierCapacityTypeShippingPolicyIdTimeFramesWindowDayFWindowStartTimeTWindowEndTime:
    t.procedure
      .input(
        z.object({
          capacityType: z.string().meta({ examples: ['{{capacityType}}'] }),
          shippingPolicyId: z.string().meta({ examples: ['{{shippingPolicyId}}'] }),
          windowDay: z.string().meta({ examples: ['yyyy-mm-dd'] }),
          windowStartTime: z.string().meta({ examples: ['hhmm'] }),
          windowEndTime: z.string().meta({ examples: ['hhmm'] }),
        }),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postApiLogisticsPvtConfigurationCarriersCarrierIdAdddayofweekblocked: t.procedure
    .input(
      z.object({
        carrierId: z.string(),
        body: z.string().meta({ examples: ['"2016-08-09T08:00:00"'] }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiLogisticsPvtConfigurationCarriersCarrierIdGetdayofweekblocked: t.procedure
    .input(z.object({ carrierId: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiLogisticsPvtConfigurationCarriersCarrierIdRemovedayofweekblocked: t.procedure
    .input(
      z.object({
        carrierId: z.string(),
        body: z.string().meta({ examples: ['"2016-08-09T08:00:00"'] }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiLogisticsPvtConfigurationDocks: t.procedure
    .output(
      z.array(
        z
          .object({
            dockTimeFake: z.string(),
            freightTableIds: z.array(z.string()).meta({ description: '' }),
            id: z.string(),
            name: z.string(),
            pickupStoreInfo: z
              .object({
                additionalInfo: z.string().nullable(),
                address: z.string().nullable(),
                dockId: z.string().nullable(),
                friendlyName: z.string().nullable(),
                isPickupStore: z.boolean(),
                storeId: z.string().nullable(),
              })
              .meta({
                examples: [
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
            priority: z.int32(),
            salesChannel: z.string().nullable(),
            salesChannels: z.array(z.string()).meta({ description: '' }),
            timeFakeOverhead: z.string(),
            wmsEndPoint: z.string(),
          })
          .meta({
            examples: [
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
  postApiLogisticsPvtConfigurationDocks: t.procedure
    .input(
      z
        .object({
          address: z
            .object({
              city: z.string(),
              complement: z.string(),
              coordinates: z.array(z.array(z.number())),
              country: z
                .object({ acronym: z.string(), name: z.string() })
                .meta({ examples: [{ acronym: 'BRA', name: 'Brazil' }] }),
              neighborhood: z.string(),
              number: z.string(),
              postalCode: z.string(),
              state: z.string(),
              street: z.string(),
            })
            .meta({
              examples: [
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
          dockTimeFake: z.string(),
          freightTableIds: z.array(z.string()).meta({ description: '' }),
          id: z.string(),
          name: z.string(),
          priority: z.int32(),
          salesChannel: z.string().nullable(),
          salesChannels: z.array(z.string()).meta({ description: '' }),
          timeFakeOverhead: z.string(),
          wmsEndPoint: z.string(),
        })
        .meta({
          examples: [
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiLogisticsPvtConfigurationDocksDockId: t.procedure
    .input(z.object({ dockId: z.string() }))
    .output(
      z
        .object({
          dockTimeFake: z.string(),
          freightTableIds: z.array(z.string()).meta({ description: '' }),
          id: z.string(),
          name: z.string(),
          pickupStoreInfo: z
            .object({
              additionalInfo: z.string().nullable(),
              address: z.string().nullable(),
              dockId: z.string().nullable(),
              friendlyName: z.string().nullable(),
              isPickupStore: z.boolean(),
              storeId: z.string().nullable(),
            })
            .meta({
              examples: [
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
          priority: z.int32(),
          salesChannel: z.string().nullable(),
          salesChannels: z.array(z.string()).meta({ description: '' }),
          timeFakeOverhead: z.string(),
          wmsEndPoint: z.string(),
        })
        .meta({
          examples: [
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiLogisticsPvtConfigurationDocksDockId: t.procedure
    .input(z.object({ dockId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiLogisticsPvtConfigurationDocksDockIdActivation: t.procedure
    .input(z.object({ dockId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiLogisticsPvtConfigurationDocksDockIdDeactivation: t.procedure
    .input(z.object({ dockId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiLogisticsPvtConfigurationFreightsCarrierIdValuesUpdate: t.procedure
    .input(
      z.object({
        carrierId: z.string().meta({ examples: ['carrier123'] }),
        body: z
          .array(
            z.object({
              absoluteMoneyCost: z
                .string()
                .meta({
                  description: 'Fixed shipping cost to be charged in a decimal number.',
                  examples: ['1.00'],
                }),
              country: z
                .string()
                .meta({
                  description:
                    'Three letter ISO code for the country where the delivery will take place.',
                  examples: ['BRA'],
                }),
              maxVolume: z
                .int32()
                .meta({
                  description: 'Maximum volume that can be transported by the carrier in cm³.',
                  examples: [1000000000],
                }),
              operationType: z
                .int32()
                .meta({
                  description:
                    'Indicates desired action for the object. Possible values are `1` (Insert), `2` (Update) or `3`(Delete).',
                  examples: [1],
                }),
              polygon: z
                .string()
                .meta({
                  description:
                    'Polygon ID, according to the [geolocation](https://help.vtex.com/en/tutorial/registering-geolocation/) feature.',
                  examples: ['polygon2'],
                }),
              pricePercent: z
                .int32()
                .meta({
                  description:
                    '[Price-based additional shipping charge](https://help.vtex.com/en/tutorial/additional-shipping-costs--2vqGwMn0LabkOHY6zSHYNV), calculated based on the total price of the order, in decimal number. You must fill in this field with a percentage value. For example, for an additional charge of 10%, fill in the table with 10.',
                  examples: [10],
                }),
              pricePercentByWeight: z
                .int32()
                .meta({
                  description:
                    '[Weight-based additional shipping charge](https://help.vtex.com/en/tutorial/additional-shipping-costs--2vqGwMn0LabkOHY6zSHYNV), calculated based on the total weight of the order.',
                  examples: [0],
                }),
              timeCost: z
                .string()
                .meta({
                  description:
                    'Delivery time frame informed by the carrier, in the format DD.HH:MM:SS.',
                  examples: ['2.00:00:00'],
                }),
              weightEnd: z
                .int32()
                .meta({ description: 'Maximum weight allowed.', examples: [1000] }),
              weightStart: z.int32().meta({ description: 'Minimum weight allowed', examples: [1] }),
              zipCodeEnd: z
                .string()
                .meta({ description: 'End of postal code interval.', examples: ['1234500'] }),
              zipCodeStart: z
                .string()
                .meta({ description: 'Start of postal code interval.', examples: ['1000000'] }),
            }),
          )
          .meta({
            description:
              'Array of objects, each containing information on a specific freight interval.',
          }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiLogisticsPvtConfigurationFreightsCarrierIdCepValues: t.procedure
    .input(
      z.object({
        carrierId: z.string().meta({ examples: ['carrier-123'] }),
        cep: z.string().meta({ examples: ['12345000'] }),
      }),
    )
    .output(
      z.array(
        z
          .object({
            absoluteMoneyCost: z.number(),
            country: z.string(),
            maxVolume: z.number(),
            minimumValueInsurance: z.number(),
            operationType: z.int32(),
            polygon: z.string(),
            pricePercent: z.number(),
            pricePercentByWeight: z.number(),
            restrictedFreights: z.array(z.string()).meta({ description: '' }),
            timeCost: z.string(),
            weightEnd: z.number(),
            weightStart: z.number(),
            zipCodeEnd: z.string(),
            zipCodeStart: z.string(),
          })
          .meta({
            examples: [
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiLogisticsPvtConfigurationGeoshape: t.procedure
    .input(
      z.object({
        page: z.string().meta({ examples: ['{{page}}'] }),
        perPage: z.string().meta({ examples: ['{{perPage}}'] }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiLogisticsPvtConfigurationGeoshape: t.procedure
    .input(
      z.object({
        geoShape: z.object({ coordinates: z.array(z.array(z.number())) }),
        name: z.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiLogisticsPvtConfigurationGeoshapePolygonName: t.procedure
    .input(z.object({ polygonName: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiLogisticsPvtConfigurationGeoshapePolygonName: t.procedure
    .input(z.object({ polygonName: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiLogisticsPvtConfigurationHolidays: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiLogisticsPvtConfigurationHolidaysHolidayId: t.procedure
    .input(z.object({ holidayId: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiLogisticsPvtConfigurationHolidaysHolidayId: t.procedure
    .input(z.object({ holidayId: z.string(), name: z.string(), startDate: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiLogisticsPvtConfigurationHolidaysHolidayId: t.procedure
    .input(z.object({ holidayId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiLogisticsPvtConfigurationPickuppoints: t.procedure
    .output(
      z
        .array(
          z
            .object({
              accountGroupId: z.string().meta({ description: 'Account group ID.' }).exactOptional(),
              accountOwnerId: z.string().meta({ description: 'Account owner ID.' }).exactOptional(),
              accountOwnerName: z
                .string()
                .meta({ description: 'Account owner name.' })
                .exactOptional(),
              address: z
                .object({
                  city: z.string().meta({ description: 'City.' }).exactOptional(),
                  complement: z
                    .string()
                    .meta({ description: 'Address complement.' })
                    .exactOptional(),
                  country: z
                    .object({
                      acronym: z
                        .string()
                        .meta({ description: 'Three letter ISO code.' })
                        .exactOptional(),
                      name: z.string().meta({ description: 'Country name.' }).exactOptional(),
                    })
                    .meta({ examples: [{ acronym: 'BRA', name: 'Brazil' }] })
                    .exactOptional(),
                  location: z
                    .object({
                      latitude: z.number().meta({ description: 'Latitude.' }).exactOptional(),
                      longitude: z.number().meta({ description: 'Longitude.' }).exactOptional(),
                    })
                    .meta({
                      description: 'Geolocation properties.',
                      examples: [{ latitude: -22.974477767944336, longitude: -43.18672561645508 }],
                    })
                    .exactOptional(),
                  neighborhood: z.string().meta({ description: 'Neighborhood.' }).exactOptional(),
                  number: z
                    .string()
                    .meta({ description: 'Pickup point address number.' })
                    .exactOptional(),
                  postalCode: z.string().meta({ description: 'Postal code.' }).exactOptional(),
                  state: z.string().meta({ description: 'State.' }).exactOptional(),
                  street: z.string().meta({ description: 'Street name.' }).exactOptional(),
                })
                .exactOptional(),
              businessHours: z
                .array(
                  z
                    .object({
                      closingTime: z
                        .string()
                        .meta({ description: 'Closing time in `hh:mm:ss`.' })
                        .exactOptional(),
                      dayOfWeek: z
                        .int()
                        .meta({
                          description: 'Day of the week, from `0` (sunday) to `6` (saturday).',
                        })
                        .exactOptional(),
                      openingTime: z
                        .string()
                        .meta({ description: 'Opening time in `hh:mm:ss`.' })
                        .exactOptional(),
                    })
                    .meta({
                      examples: [
                        { closingTime: '20:00:00', dayOfWeek: 1, openingTime: '08:00:00' },
                      ],
                    }),
                )
                .meta({ description: 'Business hours information for each day of the week.' })
                .exactOptional(),
              description: z
                .string()
                .meta({ description: 'Pickup point description.' })
                .exactOptional(),
              distance: z.number().meta({ description: 'Distance.' }).exactOptional(),
              formatted_address: z
                .string()
                .meta({ description: 'Formated address.' })
                .exactOptional(),
              id: z.string().meta({ description: 'Pickup point ID.' }).exactOptional(),
              instructions: z.string().meta({ description: 'Instructions.' }).exactOptional(),
              isActive: z
                .boolean()
                .meta({ description: 'Indicates whether pickup point is active.' })
                .exactOptional(),
              isThirdPartyPickup: z
                .boolean()
                .meta({ description: 'Indicates whether pickup point is third party.' })
                .exactOptional(),
              name: z.string().meta({ description: 'Pickup point name.' }).exactOptional(),
              originalId: z.string().meta({ description: 'Original ID.' }).exactOptional(),
              parentAccountName: z
                .string()
                .meta({ description: 'Parent account name.' })
                .exactOptional(),
              pickupHolidays: z
                .array(z.string().meta({ description: 'Holliday date.' }))
                .meta({ description: 'Holidays which apply for pickup point.' })
                .exactOptional(),
              seller: z
                .string()
                .meta({ description: 'Seller corresponding to pickup point.' })
                .exactOptional(),
              tagsLabel: z
                .array(z.string().meta({ description: 'Tag' }))
                .meta({ description: 'List of tags.' })
                .exactOptional(),
            })
            .meta({
              examples: [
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
        )
        .meta({
          examples: [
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiLogisticsPvtConfigurationPickuppointsSearch: t.procedure
    .input(
      z.object({
        page: z.string().meta({ examples: ['{{pageNumber}}'] }),
        pageSize: z.string().meta({ examples: ['{{pageSize}}'] }),
        keyword: z.string().meta({ examples: [''] }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiLogisticsPvtConfigurationPickuppointsPickupPointId: t.procedure
    .input(z.object({ pickupPointId: z.string() }))
    .output(
      z
        .object({
          address: z
            .object({
              city: z.string(),
              complement: z.string(),
              country: z
                .object({ acronym: z.string(), name: z.string() })
                .meta({ examples: [{ acronym: 'BRA', name: 'Brazil' }] }),
              location: z
                .object({ latitude: z.number(), longitude: z.number() })
                .meta({
                  examples: [{ latitude: -22.974477767944336, longitude: -43.18672561645508 }],
                }),
              neighborhood: z.string(),
              number: z.string(),
              postalCode: z.string(),
              state: z.string(),
              street: z.string(),
            })
            .meta({
              examples: [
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
          businessHours: z
            .array(
              z
                .object({ closingTime: z.string(), dayOfWeek: z.int32(), openingTime: z.string() })
                .meta({
                  examples: [{ closingTime: '20:00:00', dayOfWeek: 1, openingTime: '08:00:00' }],
                }),
            )
            .meta({ description: '' }),
          description: z.string(),
          formatted_address: z.string(),
          id: z.string(),
          instructions: z.string(),
          isActive: z.boolean(),
          name: z.string(),
          warehouseId: z.string().nullable(),
        })
        .meta({
          examples: [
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiLogisticsPvtConfigurationPickuppointsPickupPointId: t.procedure
    .input(
      z.object({
        pickupPointId: z.string().meta({ examples: ['123456789'] }),
        address: z
          .object({
            city: z.string().meta({ description: 'Address city.', examples: ['Rio de Janeiro'] }),
            complement: z
              .string()
              .meta({ description: 'Address complement.', examples: ['3rd floor'] }),
            country: z.object({
              acronym: z
                .string()
                .meta({
                  description: 'Three letter ISO code of the address country.',
                  examples: ['BRA'],
                }),
              name: z.string().meta({ description: 'Address country name.', examples: ['Brasil'] }),
            }),
            location: z.object({
              latitude: z
                .number()
                .meta({ description: 'latitude', examples: [-22.974477767944336] }),
              longitude: z
                .number()
                .meta({ description: 'longitude', examples: [-43.18672561645508] }),
            }),
            neighborhood: z
              .string()
              .meta({ description: 'Address neighborhood.', examples: ['Botafogo'] }),
            number: z.string().meta({ description: 'Address street number.', examples: ['200'] }),
            postalCode: z.string().meta({ description: 'Postal code.' }),
            reference: z
              .string()
              .meta({
                description:
                  'Complement that might help locate the shipping address more precisely in case of delivery.',
                examples: ['Grey building'],
              }),
            state: z.string().meta({ description: 'Address state.', examples: ['RJ'] }),
            street: z
              .string()
              .meta({ description: 'Address street name.', examples: ['Praia de botafogo.'] }),
          })
          .meta({
            examples: [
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
        businessHours: z
          .array(
            z
              .object({ closingTime: z.string(), dayOfWeek: z.int32(), openingTime: z.string() })
              .meta({
                examples: [{ closingTime: '20:00:00', dayOfWeek: 1, openingTime: '08:00:00' }],
              }),
          )
          .meta({ description: '' }),
        description: z
          .string()
          .meta({
            description: 'Pickup point description.',
            examples: ['Pickup your items in our store.'],
          }),
        formatted_address: z.string().meta({ description: 'Formated address.' }),
        id: z
          .string()
          .meta({
            description: 'Pickup Point ID. Cannot contain spaces.',
            examples: ['123456789'],
          }),
        instructions: z
          .string()
          .meta({
            description: 'Pickup point instructions.',
            examples: ['Bring your ID in order to pickup your order.'],
          }),
        isActive: z.boolean(),
        isThirdPartyPickup: z.boolean().exactOptional(),
        name: z.string().meta({ description: 'Pickup point name.', examples: ['Pickup store.'] }),
        tagsLabel: z.array(z.string()).meta({ description: '' }),
      }),
    )
    .output(
      z
        .object({
          address: z
            .object({
              city: z.string(),
              complement: z.string(),
              country: z
                .object({ acronym: z.string(), name: z.string() })
                .meta({ examples: [{ acronym: 'BRA', name: 'Brazil' }] }),
              location: z
                .object({ latitude: z.number(), longitude: z.number() })
                .meta({
                  examples: [{ latitude: -22.974477767944336, longitude: -43.18672561645508 }],
                }),
              neighborhood: z.string(),
              number: z.string(),
              postalCode: z.string(),
              reference: z.string().nullable(),
              state: z.string(),
              street: z.string(),
            })
            .meta({
              examples: [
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
          businessHours: z
            .array(
              z
                .object({ closingTime: z.string(), dayOfWeek: z.int32(), openingTime: z.string() })
                .meta({
                  examples: [{ closingTime: '20:00:00', dayOfWeek: 1, openingTime: '08:00:00' }],
                }),
            )
            .meta({ description: '' }),
          description: z.string(),
          formatted_address: z.string(),
          id: z.string(),
          instructions: z.string(),
          isActive: z.boolean(),
          name: z.string(),
          pickupHolidays: z.array(z.string()).meta({ description: '' }),
          tagsLabel: z.array(z.string()).meta({ description: '' }),
        })
        .meta({
          examples: [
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiLogisticsPvtConfigurationPickuppointsPickupPointId: t.procedure
    .input(z.object({ pickupPointId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiLogisticsPvtConfigurationWarehouses: t.procedure
    .output(
      z.array(
        z
          .object({
            id: z
              .string()
              .meta({
                description: 'Code that identifies a warehouse.',
                examples: ['warehouse123'],
              }),
            isActive: z
              .boolean()
              .meta({
                description: 'Shows if the warehouse is active (`true`) or inactive (`false`).',
                examples: [true],
              }),
            name: z
              .string()
              .meta({ description: 'Name of the warehouse.', examples: ['Main Warehouse'] }),
            pickupPointIds: z
              .array(z.any())
              .meta({
                description:
                  "This field returns a list of the [pickup points' IDs](https://help.vtex.com/en/tutorial/pickup-points--2fljn6wLjn8M4lJHA6HP3R) associated with the given warehouse.",
                examples: [['NameId1']],
              }),
            priority: z
              .int()
              .meta({
                description:
                  'If the warehouse was configured as a priority. When no priority was set, the value returns`0`.',
                examples: [0],
              }),
            warehouseDocks: z
              .array(
                z
                  .object({
                    cost: z
                      .number()
                      .meta({
                        description:
                          'Extra charges added to the shipping rate when **Additional shipping costs** are configured.',
                        examples: [1],
                      }),
                    dockId: z
                      .string()
                      .meta({ description: 'Code that identifies a dock.', examples: ['dock1'] }),
                    time: z
                      .string()
                      .meta({
                        description:
                          "This field returns the dock's processing time in days and hours. If none is configured, the request returns `00:00:00`.",
                        examples: ['00:00:00'],
                      }),
                  })
                  .meta({
                    description:
                      'Information related to the docks available for the given warehouse.',
                    examples: [{ cost: 0, dockId: '1_1_1', time: '1.00:00:00' }],
                  }),
              )
              .meta({
                description: 'Information related to the docks available for the warehouses.',
              }),
          })
          .meta({
            examples: [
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
  postApiLogisticsPvtConfigurationWarehouses: t.procedure
    .input(
      z
        .object({
          id: z.string(),
          name: z.string(),
          warehouseDocks: z
            .array(
              z
                .object({
                  cost: z.string(),
                  costToDisplay: z.string(),
                  dockId: z.string(),
                  name: z.string(),
                  time: z.string(),
                  translateDays: z.string(),
                })
                .meta({
                  examples: [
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
            )
            .meta({ description: '' }),
        })
        .meta({
          examples: [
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiLogisticsPvtConfigurationWarehousesWarehouseId: t.procedure
    .input(z.object({ warehouseId: z.string() }))
    .output(
      z
        .object({
          id: z.string().exactOptional(),
          isActive: z
            .boolean()
            .meta({
              description: 'Shows if the warehouse is active (`true`) or inactive (`false`).',
              examples: [true],
            })
            .exactOptional(),
          name: z.string().exactOptional(),
          pickupPointIds: z
            .array(z.any())
            .meta({
              description:
                "This field returns a list of the [pickup points' IDs](https://help.vtex.com/en/tutorial/pickup-points--2fljn6wLjn8M4lJHA6HP3R) associated with the given warehouse.",
              examples: [['NameId1']],
            })
            .exactOptional(),
          priority: z
            .int()
            .meta({
              description:
                'If the warehouse was configured as a priority. When no priority was set, the value returns`0`.',
              examples: [0],
            })
            .exactOptional(),
          warehouseDocks: z
            .array(
              z
                .object({ cost: z.number(), dockId: z.string(), time: z.string() })
                .meta({ examples: [{ cost: 0, dockId: '1_1_1', time: '1.00:00:00' }] }),
            )
            .meta({ description: '' })
            .exactOptional(),
        })
        .meta({
          examples: [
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiLogisticsPvtConfigurationWarehousesWarehouseId: t.procedure
    .input(z.object({ warehouseId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiLogisticsPvtConfigurationWarehousesWarehouseIdActivation: t.procedure
    .input(z.object({ warehouseId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiLogisticsPvtConfigurationWarehousesWarehouseIdDeactivation: t.procedure
    .input(z.object({ warehouseId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiLogisticsPvtInventoryItemsItemIdWarehousesWarehouseIdDispatched: t.procedure
    .input(z.object({ itemId: z.string(), warehouseId: z.string() }))
    .output(
      z
        .array(
          z.object({
            availableQuantity: z.int().meta({ description: 'Available quantity.' }).exactOptional(),
            dispatchedReservationsQuantity: z
              .int()
              .meta({ description: 'Dispatched reservations quantity.' })
              .exactOptional(),
            isUnlimitedQuantity: z
              .boolean()
              .meta({
                description:
                  'Indicates whether the SKU\'s availability is unlimited ("infinite inventory").',
              })
              .exactOptional(),
            quantity: z.int().meta({ description: 'SKU quantity.' }).exactOptional(),
            skuId: z.string().meta({ description: 'SKU ID.' }).exactOptional(),
            totalReservedQuantity: z
              .int()
              .meta({ description: 'Total reserved quantity of the SKU.' })
              .exactOptional(),
            warehouseId: z.string().meta({ description: 'Warehouse ID.' }).exactOptional(),
          }),
        )
        .meta({
          examples: [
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiLogisticsPvtInventoryItemsSkuIdDocksDockId: t.procedure
    .input(z.object({ skuId: z.string(), dockId: z.string() }))
    .output(
      z
        .array(
          z.object({
            availableQuantity: z
              .int()
              .meta({
                description:
                  'Amount of items available for sale. Difference between total quantity and reserved quantity.',
              })
              .exactOptional(),
            dateOfSupplyUtc: z
              .string()
              .meta({ description: 'Date of supply lot in UTC.' })
              .exactOptional(),
            deliveryChannel: z
              .array(z.string())
              .meta({ description: 'List of delivery channels available.' })
              .exactOptional(),
            dockId: z.string().meta({ description: 'Dock ID.' }).exactOptional(),
            isUnlimited: z
              .boolean()
              .meta({
                description:
                  'Indicates whether the SKU\'s availability is unlimited ("infinite inventory").',
              })
              .exactOptional(),
            keepSellingAfterExpiration: z
              .boolean()
              .meta({
                description:
                  'Indicates whether SKU can continue to be sold after the available quantity gets to 0.',
              })
              .exactOptional(),
            reservedQuantity: z
              .int()
              .meta({ description: 'Reserved quantity of the SKU.' })
              .exactOptional(),
            salesChannel: z
              .array(z.string())
              .meta({ description: 'List of sales channels associated.' })
              .exactOptional(),
            skuId: z.string().meta({ description: 'SKU ID.' }).exactOptional(),
            timeToRefill: z
              .string()
              .meta({ description: 'Time to refill (deprecated).' })
              .exactOptional(),
            totalQuantity: z.int().meta({ description: 'Total quantity of SKU.' }).exactOptional(),
            transfer: z.string().meta({ description: 'Transfer.' }).exactOptional(),
            warehouseId: z.string().meta({ description: 'Warehouse ID.' }).exactOptional(),
          }),
        )
        .meta({
          examples: [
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiLogisticsPvtInventoryItemsSkuIdDocksDockIdWarehousesWarehouseId: t.procedure
    .input(z.object({ skuId: z.string(), dockId: z.string(), warehouseId: z.string() }))
    .output(
      z
        .array(
          z.object({
            availableQuantity: z
              .int()
              .meta({
                description:
                  'Amount of items available for sale. Difference between total quantity and reserved quantity.',
              })
              .exactOptional(),
            dateOfSupplyUtc: z
              .string()
              .meta({ description: 'Date of supply lot in UTC.' })
              .exactOptional(),
            deliveryChannel: z
              .array(z.string())
              .meta({ description: 'List of delivery channels available.' })
              .exactOptional(),
            dockId: z.string().meta({ description: 'Dock ID.' }).exactOptional(),
            isUnlimited: z
              .boolean()
              .meta({
                description:
                  'Indicates whether the SKU\'s availability is unlimited ("infinite inventory").',
              })
              .exactOptional(),
            keepSellingAfterExpiration: z
              .boolean()
              .meta({
                description:
                  'Indicates whether SKU can continue to be sold after the available quantity gets to 0.',
              })
              .exactOptional(),
            reservedQuantity: z
              .int()
              .meta({ description: 'Reserved quantity of the SKU.' })
              .exactOptional(),
            salesChannel: z
              .array(z.string())
              .meta({ description: 'List of sales channels associated.' })
              .exactOptional(),
            skuId: z.string().meta({ description: 'SKU ID.' }).exactOptional(),
            timeToRefill: z
              .string()
              .meta({ description: 'Time to refill (deprecated).' })
              .exactOptional(),
            totalQuantity: z.int().meta({ description: 'Total quantity of SKU.' }).exactOptional(),
            transfer: z.string().meta({ description: 'Transfer.' }).exactOptional(),
            warehouseId: z.string().meta({ description: 'Warehouse ID.' }).exactOptional(),
          }),
        )
        .meta({
          examples: [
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiLogisticsPvtInventoryItemsSkuIdWarehousesWarehouseId: t.procedure
    .input(z.object({ skuId: z.string(), warehouseId: z.string() }))
    .output(
      z
        .array(
          z.object({
            availableQuantity: z
              .int()
              .meta({
                description:
                  'Amount of items available for sale. Difference between total quantity and reserved quantity.',
              })
              .exactOptional(),
            dateOfSupplyUtc: z
              .string()
              .meta({ description: 'Date of supply lot in UTC.' })
              .exactOptional(),
            deliveryChannel: z
              .array(z.string())
              .meta({ description: 'List of delivery channels available.' })
              .exactOptional(),
            dockId: z.string().meta({ description: 'Dock ID.' }).exactOptional(),
            isUnlimited: z
              .boolean()
              .meta({
                description:
                  'Indicates whether the SKU\'s availability is unlimited ("infinite inventory").',
              })
              .exactOptional(),
            keepSellingAfterExpiration: z
              .boolean()
              .meta({
                description:
                  'Indicates whether SKU can continue to be sold after the available quantity gets to 0.',
              })
              .exactOptional(),
            reservedQuantity: z
              .int()
              .meta({ description: 'Reserved quantity of the SKU.' })
              .exactOptional(),
            salesChannel: z
              .array(z.string())
              .meta({ description: 'List of sales channels associated.' })
              .exactOptional(),
            skuId: z.string().meta({ description: 'SKU ID.' }).exactOptional(),
            timeToRefill: z
              .string()
              .meta({ description: 'Time to refill (deprecated).' })
              .exactOptional(),
            totalQuantity: z.int().meta({ description: 'Total quantity of SKU.' }).exactOptional(),
            transfer: z.string().meta({ description: 'Transfer.' }).exactOptional(),
            warehouseId: z.string().meta({ description: 'Warehouse ID.' }).exactOptional(),
          }),
        )
        .meta({
          examples: [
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiLogisticsPvtInventoryItemsSkuIdWarehousesWarehouseIdSupplyLots: t.procedure
    .input(z.object({ skuId: z.string(), warehouseId: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiLogisticsPvtInventoryItemsSkuIdWarehousesWarehouseIdSupplyLotsSupplyLotId: t.procedure
    .input(
      z.object({
        skuId: z.string(),
        warehouseId: z.string(),
        supplyLotId: z.string(),
        dateOfSupplyUtc: z.string(),
        keepSellingAfterExpiration: z.boolean(),
        quantity: z.number(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiLogisticsPvtInventoryItemsSkuIdWarehousesWarehouseIdSupplyLotsSupplyLotIdTransfer:
    t.procedure
      .input(z.object({ skuId: z.string(), warehouseId: z.string(), supplyLotId: z.string() }))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postApiLogisticsPvtInventoryReservations: t.procedure
    .input(
      z
        .object({
          autorizationExpirationTTL: z.string(),
          deliveryItemOptions: z
            .array(
              z
                .object({
                  aditionalTimeBlockedDays: z.string(),
                  deliveryWindows: z.array(z.string()).meta({ description: '' }),
                  dockId: z.string(),
                  dockTime: z.string(),
                  item: z
                    .object({
                      additionalHandlingTime: z.string(),
                      dimension: z
                        .object({
                          height: z.int32(),
                          length: z.int32(),
                          weight: z.int32(),
                          width: z.int32(),
                        })
                        .meta({ examples: [{ height: 1, length: 1, weight: 150, width: 1 }] }),
                      groupItemId: z.string().nullable(),
                      id: z.string(),
                      kitItem: z.array(z.string()).meta({ description: '' }),
                      price: z.int32(),
                      quantity: z.int32(),
                    })
                    .meta({
                      examples: [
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
                  listPrice: z.number(),
                  location: z
                    .object({
                      country: z.string(),
                      inStore: z
                        .object({ IsCheckedIn: z.boolean(), StoreId: z.string().nullable() })
                        .meta({ examples: [{ IsCheckedIn: false, StoreId: null }] }),
                      zipCode: z.string(),
                    })
                    .meta({
                      examples: [
                        {
                          country: 'BRA',
                          inStore: { IsCheckedIn: false, StoreId: null },
                          zipCode: '22220070',
                        },
                      ],
                    }),
                  promotionalPrice: z.number(),
                  slaType: z.string(),
                  slaTypeName: z.string(),
                  timeToDockPlusDockTime: z.string(),
                  totalTime: z.string(),
                  transitTime: z.string(),
                  wareHouseId: z.string().nullable(),
                })
                .meta({
                  examples: [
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
            )
            .meta({ description: '' }),
          lockId: z.string().nullable(),
          salesChannel: z.string(),
        })
        .meta({
          examples: [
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
    )
    .output(
      z
        .object({
          AuthorizedDateUtc: z.string(),
          CanceledDateUtc: z.string(),
          ConfirmedDateUtc: z.string(),
          Errors: z.array(z.string()).meta({ description: '' }),
          IsSucess: z.boolean(),
          LastUpdateDateUtc: z.string(),
          LockId: z.string(),
          MaximumConfirmationDateUtc: z.string(),
          PickupPointItemOptions: z.string().nullable(),
          ReservationDateUtc: z.string(),
          SalesChannel: z.string(),
          SlaRequest: z
            .array(
              z
                .object({
                  deliveryWindows: z.string().nullable(),
                  dockId: z.string(),
                  dockTime: z.string(),
                  freightTableId: z.string(),
                  freightTableName: z.string(),
                  item: z
                    .object({
                      additionalHandlingTime: z.string(),
                      dimension: z
                        .object({
                          height: z.number(),
                          length: z.number(),
                          maxSumDimension: z.number(),
                          weight: z.number(),
                          width: z.number(),
                        })
                        .meta({
                          examples: [
                            { height: 10, length: 35, maxSumDimension: 0, weight: 800, width: 12 },
                          ],
                        }),
                      groupItemId: z.string().nullable(),
                      id: z.string(),
                      kitItem: z.array(z.string()).meta({ description: '' }),
                      modal: z.string().nullable(),
                      price: z.number(),
                      quantity: z.int32(),
                      unlimitedQuantity: z.boolean(),
                    })
                    .meta({
                      examples: [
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
                  listPrice: z.number(),
                  location: z
                    .object({
                      country: z.string(),
                      deliveryPointId: z.string().nullable(),
                      inStore: z
                        .object({ IsCheckedIn: z.boolean(), StoreId: z.string() })
                        .meta({ examples: [{ IsCheckedIn: false, StoreId: '180082' }] }),
                      point: z.string().nullable(),
                      zipCode: z.string(),
                    })
                    .meta({
                      examples: [
                        {
                          country: 'BRA',
                          deliveryPointId: null,
                          inStore: { IsCheckedIn: false, StoreId: '180082' },
                          point: null,
                          zipCode: '22220070',
                        },
                      ],
                    }),
                  pickupStoreInfo: z.string().nullable(),
                  promotionalPrice: z.number(),
                  slaType: z.string(),
                  slaTypeName: z.string(),
                  timeToDockPlusDockTime: z.string(),
                  totalTime: z.string(),
                  transitTime: z.string(),
                  wareHouseId: z.string(),
                  wmsEndPoint: z.string(),
                })
                .meta({
                  examples: [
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
            )
            .meta({ description: '' }),
          Status: z.int32(),
        })
        .meta({
          examples: [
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiLogisticsPvtInventoryReservationsReservationId: t.procedure
    .input(z.object({ reservationId: z.string() }))
    .output(
      z
        .object({
          AuthorizedDateUtc: z
            .string()
            .meta({ description: 'Authorized date in UTC.' })
            .exactOptional(),
          CanceledDateUtc: z
            .string()
            .meta({ description: 'Canceled date in UTC.' })
            .exactOptional(),
          ConfirmedDateUtc: z
            .string()
            .meta({ description: 'Confirmed date in UTC.' })
            .exactOptional(),
          Errors: z
            .array(z.string())
            .meta({ description: 'Information on errors, if there are any.' })
            .exactOptional(),
          IsSucess: z.boolean().exactOptional(),
          LastUpdateDateUtc: z
            .string()
            .meta({ description: 'Date of the last update in UTC.' })
            .exactOptional(),
          LockId: z.string().meta({ description: 'Lock ID.' }).exactOptional(),
          MaximumConfirmationDateUtc: z
            .string()
            .meta({ description: 'Maximum confirmation date in UTC.' })
            .exactOptional(),
          PickupPointItemOptions: z
            .string()
            .meta({ description: 'Pickup point item options.' })
            .exactOptional(),
          ReservationDateUtc: z
            .string()
            .meta({ description: 'Reservation date in UTC.' })
            .exactOptional(),
          SalesChannel: z.string().meta({ description: 'Sales channel.' }).exactOptional(),
          SlaRequest: z
            .array(
              z.object({
                deliveryWindows: z.string().nullable().exactOptional(),
                dockId: z.string().exactOptional(),
                dockTime: z.string().exactOptional(),
                freightTableId: z.string().exactOptional(),
                freightTableName: z.string().exactOptional(),
                item: z
                  .object({
                    additionalHandlingTime: z.string(),
                    dimension: z
                      .object({
                        height: z.number(),
                        length: z.number(),
                        maxSumDimension: z.number(),
                        weight: z.number(),
                        width: z.number(),
                      })
                      .meta({
                        examples: [
                          { height: 10, length: 35, maxSumDimension: 0, weight: 800, width: 12 },
                        ],
                      }),
                    groupItemId: z.string().nullable(),
                    id: z.string(),
                    kitItem: z.array(z.string()).meta({ description: '' }),
                    modal: z.string().nullable(),
                    price: z.number(),
                    quantity: z.int32(),
                    unlimitedQuantity: z.boolean(),
                  })
                  .meta({
                    examples: [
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
                  })
                  .exactOptional(),
                listPrice: z.number().exactOptional(),
                location: z
                  .object({
                    country: z.string(),
                    deliveryPointId: z.string().nullable(),
                    inStore: z
                      .object({ IsCheckedIn: z.boolean(), StoreId: z.string() })
                      .meta({ examples: [{ IsCheckedIn: false, StoreId: '180082' }] }),
                    point: z.string().nullable(),
                    zipCode: z.string(),
                  })
                  .meta({
                    examples: [
                      {
                        country: 'BRA',
                        deliveryPointId: null,
                        inStore: { IsCheckedIn: false, StoreId: '180082' },
                        point: null,
                        zipCode: '22220070',
                      },
                    ],
                  })
                  .exactOptional(),
                pickupStoreInfo: z.string().nullable().exactOptional(),
                promotionalPrice: z.number().exactOptional(),
                slaType: z.string().exactOptional(),
                slaTypeName: z.string().exactOptional(),
                timeToDockPlusDockTime: z.string().exactOptional(),
                totalTime: z.string().exactOptional(),
                transitTime: z.string().exactOptional(),
                wareHouseId: z.string().exactOptional(),
                wmsEndPoint: z.string().exactOptional(),
              }),
            )
            .meta({ description: 'Information on SLA request.' })
            .exactOptional(),
          Status: z
            .int32()
            .meta({
              description:
                'Reservation status, being:\n\r`0`: `NotCommitted`\n\r`1`: `Authorized`\n\r`2`: `Confirmed`\n\r`3`: `Canceled_AbortedCommitted`\n\r`4`: `Canceled_AuthorizationExpired`\n\r`5`: `Canceled_Manually`',
            })
            .exactOptional(),
        })
        .meta({
          examples: [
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiLogisticsPvtInventoryReservationsReservationIdAcknowledge: t.procedure
    .input(z.object({ reservationId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiLogisticsPvtInventoryReservationsReservationIdCancel: t.procedure
    .input(z.object({ reservationId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiLogisticsPvtInventoryReservationsReservationIdConfirm: t.procedure
    .input(z.object({ reservationId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiLogisticsPvtInventoryReservationsWarehouseIdSkuId: t.procedure
    .input(z.object({ warehouseId: z.string(), skuId: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiLogisticsPvtInventorySkusSkuId: t.procedure
    .input(z.object({ skuId: z.string() }))
    .output(
      z
        .object({
          balance: z
            .array(
              z
                .object({
                  hasUnlimitedQuantity: z.boolean(),
                  reservedQuantity: z.int32(),
                  totalQuantity: z.int32(),
                  warehouseId: z.string(),
                  warehouseName: z.string(),
                })
                .meta({
                  examples: [
                    {
                      hasUnlimitedQuantity: false,
                      reservedQuantity: 9,
                      totalQuantity: 101,
                      warehouseId: '1937054',
                      warehouseName: 'Estoque A',
                    },
                  ],
                }),
            )
            .meta({ description: '' }),
          skuId: z.string(),
        })
        .meta({
          examples: [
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiLogisticsPvtInventorySkusSkuIdWarehousesWarehouseId: t.procedure
    .input(
      z.object({
        skuId: z.string(),
        warehouseId: z.string(),
        dateUtcOnBalanceSystem: z
          .string()
          .meta({
            description:
              'Defines the corresponding moment to the informed warehouse. It is useful due to the liberation of handling order reservations. \r\n\r\nWhen requested as `null`, this value will be the date/time of the request. Its format is `DateTimeOffset`, as in `yyyy-mm-dd-Thh:mm:ss`. For example: `2022-03-15T00:52:16`.',
            examples: ['null'],
          })
          .exactOptional(),
        quantity: z.int32(),
        'timeToRefill (deprecated)': z.string(),
        unlimitedQuantity: z.boolean(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiLogisticsPvtShippingPolicies: t.procedure
    .input(
      z.object({
        page: z.string().meta({ examples: ['page'] }),
        perPage: z.string().meta({ examples: ['perPage'] }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiLogisticsPvtShippingPolicies: t.procedure
    .input(
      z.object({
        businessHourSettings: z
          .object({
            carrierBusinessHours: z
              .array(
                z
                  .object({
                    closingTime: z
                      .string()
                      .meta({ description: 'Closing time.', examples: ['23:59:59'] }),
                    dayOfWeek: z
                      .int()
                      .meta({
                        description: 'Day of the week, from `0` (sunday) to `6` (saturday).',
                        examples: [1],
                      }),
                    openingTime: z
                      .string()
                      .meta({ description: 'Opening time.', examples: ['00:00:00'] }),
                  })
                  .meta({ description: 'Object containing business hour configuration.' }),
              )
              .meta({ description: 'Array containing objects with business hour configurations.' }),
            isOpenOutsideBusinessHours: z
              .boolean()
              .meta({
                description:
                  'Select whether the shipping policy allows deliveries outside business hours.',
                examples: [true],
              }),
          })
          .meta({
            description: 'Business hour configuration.',
            examples: [
              {
                carrierBusinessHours: [
                  { closingTime: '18:59:59', dayOfWeek: 0, openingTime: '09:00:00' },
                ],
                isOpenOutsideBusinessHours: true,
              },
            ],
          }),
        carrierSchedule: z
          .array(
            z.object({
              dayOfWeek: z
                .int()
                .meta({
                  description: 'Day of the week, from `0` (sunday) to `6` (saturday).',
                  examples: [0],
                })
                .exactOptional(),
              timeLimit: z
                .string()
                .meta({ description: 'Time limit.', examples: ['time_limit'] })
                .exactOptional(),
            }),
          )
          .meta({ description: 'Schedule sent by the carrier, to configure Shipping policy' })
          .exactOptional(),
        cubicWeightSettings: z
          .object({
            minimunAcceptableVolumetricWeight: z.number().meta({ description: '', examples: [0] }),
            volumetricFactor: z
              .number()
              .meta({
                description: 'Factor that will be used on the cubic weight calculation.',
                examples: [0],
              }),
          })
          .meta({
            description: "Measure that accounts package's volume, and not only weight.",
            examples: [{ minimunAcceptableVolumetricWeight: 5, volumetricFactor: 3 }],
          }),
        deliveryScheduleSettings: z
          .object({
            dayOfWeekForDelivery: z
              .array(
                z.object({
                  dayOfWeek: z
                    .int()
                    .meta({
                      description: 'Day of the week, from `0` (sunday) to `6` (saturday).',
                      examples: [2],
                    }),
                  deliveryRanges: z
                    .array(
                      z.object({
                        deliveryCapacity: z
                          .array(
                            z
                              .object({
                                capacityType: z
                                  .string()
                                  .meta({
                                    description:
                                      'Defines how the delivery capacity is measured for this reservation window, by maximum number of orders (`"ORDERS_QUANTITY"`) or SKUs (`"SKUS_QUANTITY"`).',
                                    examples: ['ORDERS_QUANTITY'],
                                  }),
                                maxValue: z
                                  .number()
                                  .meta({
                                    description:
                                      'Maximum number of orders or SKUs that the store is capable of fulfilling.',
                                    examples: [0],
                                  }),
                              })
                              .meta({
                                examples: [{ capacityType: 'ORDERS_QUANTITY', maxValue: 55 }],
                              }),
                          )
                          .meta({
                            description:
                              'Sets maximum delivery capacity for a given reservation window for scheduled delivery.',
                          })
                          .exactOptional(),
                        endTime: z
                          .string()
                          .meta({
                            description: 'End time for day of the week.',
                            examples: ['12:30:00'],
                          }),
                        listPrice: z
                          .number()
                          .meta({ description: 'List price for day of the week.', examples: [0] }),
                        startTime: z
                          .string()
                          .meta({
                            description: 'Start time for day of the week.',
                            examples: ['11:00:00'],
                          }),
                      }),
                    )
                    .meta({ description: 'Reservation windows for scheduled delivery.' }),
                }),
              )
              .meta({
                description:
                  'Select the chosen days for delivery. Values for each day of the week are: 0 = sunday, 1 = monday, 2 = tuesday, 3 = wednesday, 4 = thursday, 5 = friday, 6 = saturday. Make sure to add the available hours for the chosen days, following the example.',
                examples: [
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
            maxRangeDelivery: z
              .number()
              .meta({
                description:
                  "Range of days available within a delivery window, for the customer to choose the scheduled delivery. For example, if the configured maxRangeDelivery is equal 7, and the customer buys something on a Tuesday, the options for scheduled delivery will be shown until the following Tuesday (7 days from the purchase day). If no options are available within the maxRangeDelivery set, this shipping policy won't be shown on the checkout.",
                examples: [0],
              }),
            useDeliverySchedule: z
              .boolean()
              .meta({
                description: 'Select the Scheduled Delivery configuration.',
                examples: [true],
              }),
          })
          .meta({
            description: 'Settings for the Scheduled Delivery feature.',
            examples: [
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
        id: z.string().meta({ description: 'ID of the shipping policy.', examples: ['123'] }),
        isActive: z
          .boolean()
          .meta({
            description: 'Indicates whether shipping policy is active or not.',
            examples: [false],
          }),
        maxDimension: z
          .object({
            largestMeasure: z
              .number()
              .meta({ description: 'Largest measure of the package.', examples: [0] }),
            maxMeasureSum: z
              .number()
              .meta({ description: 'Sum of all maximum measures of the package.', examples: [0] }),
          })
          .meta({
            description:
              'Object containing attributes of maximum dimension permitted by the shipping policy (carrier).',
            examples: [{ largestMeasure: 15, maxMeasureSum: 25 }],
          }),
        maximumValueAceptable: z
          .number()
          .meta({
            description: 'Maximum value accepted by the carrier, to realize the shipping.',
            examples: [0],
          }),
        minimumValueAceptable: z
          .number()
          .meta({
            description: 'Minimum value accepted by the carrier, to realize the shipping.',
            examples: [0],
          }),
        modalSettings: z
          .object({
            modals: z
              .array(z.any())
              .meta({ description: 'Type of special freight.', examples: [['Modal1']] }),
            useOnlyItemsWithDefinedModal: z
              .boolean()
              .meta({
                description:
                  "When set as `true`, the modal's configurations will apply only for items with a defined modal.",
                examples: [false],
              }),
          })
          .meta({
            description:
              'Configurations for the [modal](https://help.vtex.com/en/tutorial/how-does-the-modal-work--tutorials_125), which is the attachement of a specific product to a carrier specialized in delivering that type of product.',
            examples: [{ modals: ['Modal1'], useOnlyItemsWithDefinedModal: false }],
          }),
        name: z
          .string()
          .meta({ description: 'Name of the shipping policy.', examples: ['Normal'] }),
        numberOfItemsPerShipment: z
          .int()
          .meta({
            description:
              "Capacity of your store's logistics of shipment, determines number of items permitted per shipment.",
            examples: [5],
          }),
        pickupPointsSettings: z
          .object({
            pickupPointIds: z
              .array(z.any())
              .meta({
                description:
                  'Insert the IDs for pickup points previously configured in your store.',
                examples: [['Id1', 'Id2']],
              }),
            pickupPointTags: z
              .array(z.any())
              .meta({
                description:
                  'Insert the tags for pickup points previously configured in your store.',
                examples: [['Tag1', 'Tag2']],
              }),
            sellers: z
              .array(z.any())
              .meta({
                description:
                  'Sellers that will be associated with the [pickup points](https://help.vtex.com/en/tutorial/pickup-points--2fljn6wLjn8M4lJHA6HP3R) of the shipping policy being created.',
                examples: [['Seller1']],
              }),
          })
          .meta({
            description: 'Configuration for Pickup Points.',
            examples: [
              { pickupPointIds: ['null'], pickupPointTags: ['null'], sellers: ['cosmetics2'] },
            ],
          }),
        shippingMethod: z
          .string()
          .meta({
            description:
              'Type of shipping available for this shipping policy (carrier). Options shown on freight simulation',
            examples: ['Normal'],
          }),
        weekendAndHolidays: z
          .object({
            holiday: z
              .boolean()
              .meta({
                description: 'Does the shipping policy allow deliveries onholidays?',
                examples: [false],
              }),
            saturday: z
              .boolean()
              .meta({
                description: 'Does the shipping policy allow deliveries on saturdays?',
                examples: [false],
              }),
            sunday: z
              .boolean()
              .meta({
                description: 'Does the shipping policy allow deliveries on sundays?',
                examples: [false],
              }),
          })
          .meta({
            description: 'If the shipping policy includes deliveries on weekends and holidays.',
            examples: [{ holiday: false, saturday: false, sunday: false }],
          }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiLogisticsPvtShippingPoliciesId: t.procedure
    .input(z.object({ id: z.string().meta({ examples: ['id'] }) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiLogisticsPvtShippingPoliciesId: t.procedure
    .input(
      z.object({
        id: z.string().meta({ examples: ['shippingpolicyid1'] }),
        deliveryOnWeekends: z
          .boolean()
          .meta({
            description: 'If the shipping policy (carrier) delivers on weekends',
            examples: [false],
          }),
        deliveryScheduleSettings: z
          .object({
            dayOfWeekForDelivery: z
              .array(
                z.object({
                  dayOfWeek: z
                    .int()
                    .meta({
                      description: 'Day of the week, from `0` (sunday) to `6` (saturday).',
                      examples: [2],
                    }),
                  deliveryRanges: z
                    .array(
                      z.object({
                        deliveryCapacity: z
                          .array(
                            z
                              .object({
                                capacityType: z
                                  .string()
                                  .meta({
                                    description:
                                      'Defines how the delivery capacity is measured for this reservation window, by maximum number of orders (`"ORDERS_QUANTITY"`) or SKUs (`"SKUS_QUANTITY"`).',
                                    examples: ['ORDERS_QUANTITY'],
                                  }),
                                maxValue: z
                                  .number()
                                  .meta({
                                    description:
                                      'Maximum number of orders or SKUs that the store is capable of fulfilling.',
                                    examples: [0],
                                  }),
                              })
                              .meta({
                                examples: [{ capacityType: 'ORDERS_QUANTITY', maxValue: 55 }],
                              }),
                          )
                          .meta({
                            description:
                              'Sets maximum delivery capacity for a given reservation window for scheduled delivery.',
                          })
                          .exactOptional(),
                        endTime: z
                          .string()
                          .meta({
                            description: 'End time for day of the week.',
                            examples: ['12:30:00'],
                          }),
                        listPrice: z
                          .number()
                          .meta({ description: 'List price for day of the week.', examples: [0] }),
                        startTime: z
                          .string()
                          .meta({
                            description: 'Start time for day of the week.',
                            examples: ['11:00:00'],
                          }),
                      }),
                    )
                    .meta({ description: 'Reservation windows for scheduled delivery.' }),
                }),
              )
              .meta({
                description:
                  'Select the chosen days for delivery. Values for each day of the week are: 0 = sunday, 1 = monday, 2 = tuesday, 3 = wednesday, 4 = thursday, 5 = friday, 6 = saturday. Make sure to add the available hours for the chosen days, following the example.',
              }),
            maxRangeDelivery: z
              .number()
              .meta({
                description:
                  "Range of days available within a delivery window, for the customer to choose the scheduled delivery. For example, if the configured maxRangeDelivery is equal 7, and the customer buys something on a Tuesday, the options for scheduled delivery will be shown until the following Tuesday (7 days from the purchase day). If no options are available within the maxRangeDelivery set, this shipping policy won't be shown on the checkout.",
                examples: [0],
              }),
            useDeliverySchedule: z
              .boolean()
              .meta({
                description: 'Select the Scheduled Delivery configuration.',
                examples: [true],
              }),
          })
          .meta({ description: 'Settings for the Scheduled Delivery feature.' })
          .exactOptional(),
        isActive: z
          .boolean()
          .meta({ description: 'If the shipping policy is active or not.', examples: [true] }),
        maxDimension: z
          .object({
            largestMeasure: z
              .number()
              .meta({ description: 'Largest measure of the package.', examples: [0] }),
            maxMeasureSum: z
              .number()
              .meta({ description: 'Sum of all maximum measures of the package.', examples: [0] }),
          })
          .meta({
            description:
              'Object containing attributes of maximum dimension permitted by the shipping policy (carrier).',
            examples: [{ largestMeasure: 10, maxMeasureSum: 30 }],
          }),
        name: z
          .string()
          .meta({ description: 'Name of the shipping policy', examples: ['Correios PAC'] }),
        shippingMethod: z
          .string()
          .meta({
            description:
              'Type of shipping available for this shipping policy (carrier). Options shown on freight simulation.',
            examples: ['Normal'],
          }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiLogisticsPvtShippingPoliciesId: t.procedure
    .input(z.object({ id: z.string().meta({ examples: ['id'] }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiLogisticsPvtShippingCalculate: t.procedure
    .input(
      z
        .array(
          z
            .object({
              items: z
                .array(
                  z
                    .object({
                      additionalHandlingTime: z.string(),
                      dimension: z
                        .object({
                          height: z.int32(),
                          length: z.int32(),
                          weight: z.int32(),
                          width: z.int32(),
                        })
                        .meta({ examples: [{ height: 1, length: 1, weight: 150, width: 1 }] }),
                      groupItemId: z.string().nullable(),
                      id: z.string(),
                      kitItem: z
                        .array(
                          z
                            .object({
                              additionalHandlingTime: z.string(),
                              dimension: z
                                .object({
                                  height: z.int32(),
                                  length: z.int32(),
                                  weight: z.int32(),
                                  width: z.int32(),
                                })
                                .meta({
                                  examples: [{ height: 1, length: 1, weight: 150, width: 1 }],
                                }),
                              groupItemId: z.string().nullable(),
                              id: z.string(),
                              kitItem: z.array(z.string()).meta({ description: '' }),
                              price: z.int32(),
                              quantity: z.int32(),
                            })
                            .meta({
                              examples: [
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
                        )
                        .meta({ description: '' }),
                      price: z.int32(),
                      quantity: z.int32(),
                    })
                    .meta({
                      examples: [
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
                )
                .meta({ description: '' }),
              location: z
                .object({
                  country: z.string(),
                  point: z.array(z.number()).meta({ description: '' }),
                  zipCode: z.string(),
                })
                .meta({
                  examples: [
                    {
                      country: 'BRA',
                      point: [-43.32475950000003, -22.9999575],
                      zipCode: '22780084',
                    },
                  ],
                }),
              salesChannel: z.string(),
            })
            .meta({
              examples: [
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
        )
        .meta({ description: '' }),
    )
    .output(
      z.array(
        z.array(
          z
            .object({
              aditionalTimeBlockedDays: z.string(),
              availabilityQuantity: z.int32(),
              carrierSchedule: z.array(z.string()).meta({ description: '' }),
              coordinates: z.string().nullable(),
              deliveryOnWeekends: z.boolean(),
              deliveryWindows: z
                .array(
                  z
                    .object({
                      endDateUtc: z.string().exactOptional(),
                      listPrice: z.number().exactOptional(),
                      startDateUtc: z.string().exactOptional(),
                    })
                    .meta({
                      examples: [
                        {
                          endDateUtc: '2016-04-20T12:00:00+00:00',
                          listPrice: 10,
                          startDateUtc: '2016-04-20T08:00:00+00:00',
                        },
                      ],
                    }),
                )
                .meta({ description: '' }),
              dockId: z.string(),
              dockTime: z.string(),
              freightTableId: z.string(),
              freightTableName: z.string(),
              itemId: z.string(),
              listPrice: z.number(),
              location: z
                .object({
                  country: z.string(),
                  deliveryPointId: z.string().nullable(),
                  inStore: z
                    .object({ IsCheckedIn: z.boolean(), StoreId: z.string() })
                    .meta({ examples: [{ IsCheckedIn: false, StoreId: '180082' }] }),
                  point: z.string().nullable(),
                  zipCode: z.string(),
                })
                .meta({
                  examples: [
                    {
                      country: 'BRA',
                      deliveryPointId: null,
                      inStore: { IsCheckedIn: false, StoreId: '180082' },
                      point: null,
                      zipCode: '22220070',
                    },
                  ],
                }),
              pickupStoreInfo: z.string().nullable(),
              quantity: z.int32(),
              restrictedFreight: z.string().nullable(),
              salesChannel: z.string(),
              slaType: z.string(),
              slaTypeName: z.string(),
              timeToDockPlusDockTime: z.string(),
              totalTime: z.string(),
              transitTime: z.string(),
              wareHouseId: z.string(),
            })
            .meta({
              examples: [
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
