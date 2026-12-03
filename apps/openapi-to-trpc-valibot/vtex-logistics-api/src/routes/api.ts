import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const apiRouter = t.router({
  getApiLogisticsCapacityResourcesCarrierCapacityTypeShippingPolicyIdTimeFrames: t.procedure
    .input(
      v.object({
        capacityType: v.pipe(v.string(), v.metadata({ examples: ['{{capacityType}}'] })),
        shippingPolicyId: v.pipe(v.string(), v.metadata({ examples: ['{{shippingPolicyId}}'] })),
        rangeStart: v.pipe(v.string(), v.metadata({ examples: ['yyyy-mm-dd'] })),
        rangeEnd: v.pipe(v.string(), v.metadata({ examples: ['yyyy-mm-dd'] })),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiLogisticsCapacityResourcesCarrierCapacityTypeShippingPolicyIdTimeFramesWindowDayFWindowStartTimeTWindowEndTime:
    t.procedure
      .input(
        v.object({
          capacityType: v.pipe(v.string(), v.metadata({ examples: ['{{capacityType}}'] })),
          shippingPolicyId: v.pipe(v.string(), v.metadata({ examples: ['{{shippingPolicyId}}'] })),
          windowDay: v.pipe(v.string(), v.metadata({ examples: ['yyyy-mm-dd'] })),
          windowStartTime: v.pipe(v.string(), v.metadata({ examples: ['hhmm'] })),
          windowEndTime: v.pipe(v.string(), v.metadata({ examples: ['hhmm'] })),
        }),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postApiLogisticsPvtConfigurationCarriersCarrierIdAdddayofweekblocked: t.procedure
    .input(
      v.object({
        carrierId: v.string(),
        body: v.pipe(v.string(), v.metadata({ examples: ['"2016-08-09T08:00:00"'] })),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiLogisticsPvtConfigurationCarriersCarrierIdGetdayofweekblocked: t.procedure
    .input(v.object({ carrierId: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiLogisticsPvtConfigurationCarriersCarrierIdRemovedayofweekblocked: t.procedure
    .input(
      v.object({
        carrierId: v.string(),
        body: v.pipe(v.string(), v.metadata({ examples: ['"2016-08-09T08:00:00"'] })),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiLogisticsPvtConfigurationDocks: t.procedure
    .output(
      v.array(
        v.pipe(
          v.object({
            dockTimeFake: v.string(),
            freightTableIds: v.pipe(v.array(v.string()), v.description('')),
            id: v.string(),
            name: v.string(),
            pickupStoreInfo: v.pipe(
              v.object({
                additionalInfo: v.nullable(v.string()),
                address: v.nullable(v.string()),
                dockId: v.nullable(v.string()),
                friendlyName: v.nullable(v.string()),
                isPickupStore: v.boolean(),
                storeId: v.nullable(v.string()),
              }),
              v.metadata({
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
            ),
            priority: v.pipe(
              v.number(),
              v.integer(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            salesChannel: v.nullable(v.string()),
            salesChannels: v.pipe(v.array(v.string()), v.description('')),
            timeFakeOverhead: v.string(),
            wmsEndPoint: v.string(),
          }),
          v.metadata({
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
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiLogisticsPvtConfigurationDocks: t.procedure
    .input(
      v.pipe(
        v.object({
          address: v.pipe(
            v.object({
              city: v.string(),
              complement: v.string(),
              coordinates: v.array(v.array(v.number())),
              country: v.pipe(
                v.object({ acronym: v.string(), name: v.string() }),
                v.metadata({ examples: [{ acronym: 'BRA', name: 'Brazil' }] }),
              ),
              neighborhood: v.string(),
              number: v.string(),
              postalCode: v.string(),
              state: v.string(),
              street: v.string(),
            }),
            v.metadata({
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
          ),
          dockTimeFake: v.string(),
          freightTableIds: v.pipe(v.array(v.string()), v.description('')),
          id: v.string(),
          name: v.string(),
          priority: v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          salesChannel: v.nullable(v.string()),
          salesChannels: v.pipe(v.array(v.string()), v.description('')),
          timeFakeOverhead: v.string(),
          wmsEndPoint: v.string(),
        }),
        v.metadata({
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
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiLogisticsPvtConfigurationDocksDockId: t.procedure
    .input(v.object({ dockId: v.string() }))
    .output(
      v.pipe(
        v.object({
          dockTimeFake: v.string(),
          freightTableIds: v.pipe(v.array(v.string()), v.description('')),
          id: v.string(),
          name: v.string(),
          pickupStoreInfo: v.pipe(
            v.object({
              additionalInfo: v.nullable(v.string()),
              address: v.nullable(v.string()),
              dockId: v.nullable(v.string()),
              friendlyName: v.nullable(v.string()),
              isPickupStore: v.boolean(),
              storeId: v.nullable(v.string()),
            }),
            v.metadata({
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
          ),
          priority: v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          salesChannel: v.nullable(v.string()),
          salesChannels: v.pipe(v.array(v.string()), v.description('')),
          timeFakeOverhead: v.string(),
          wmsEndPoint: v.string(),
        }),
        v.metadata({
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
  deleteApiLogisticsPvtConfigurationDocksDockId: t.procedure
    .input(v.object({ dockId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiLogisticsPvtConfigurationDocksDockIdActivation: t.procedure
    .input(v.object({ dockId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiLogisticsPvtConfigurationDocksDockIdDeactivation: t.procedure
    .input(v.object({ dockId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiLogisticsPvtConfigurationFreightsCarrierIdValuesUpdate: t.procedure
    .input(
      v.object({
        carrierId: v.pipe(v.string(), v.metadata({ examples: ['carrier123'] })),
        body: v.pipe(
          v.array(
            v.object({
              absoluteMoneyCost: v.pipe(
                v.string(),
                v.description('Fixed shipping cost to be charged in a decimal number.'),
                v.metadata({ examples: ['1.00'] }),
              ),
              country: v.pipe(
                v.string(),
                v.description(
                  'Three letter ISO code for the country where the delivery will take place.',
                ),
                v.metadata({ examples: ['BRA'] }),
              ),
              maxVolume: v.pipe(
                v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
                v.description('Maximum volume that can be transported by the carrier in cm³.'),
                v.metadata({ examples: [1000000000] }),
              ),
              operationType: v.pipe(
                v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
                v.description(
                  'Indicates desired action for the object. Possible values are `1` (Insert), `2` (Update) or `3`(Delete).',
                ),
                v.metadata({ examples: [1] }),
              ),
              polygon: v.pipe(
                v.string(),
                v.description(
                  'Polygon ID, according to the [geolocation](https://help.vtex.com/en/tutorial/registering-geolocation/) feature.',
                ),
                v.metadata({ examples: ['polygon2'] }),
              ),
              pricePercent: v.pipe(
                v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
                v.description(
                  '[Price-based additional shipping charge](https://help.vtex.com/en/tutorial/additional-shipping-costs--2vqGwMn0LabkOHY6zSHYNV), calculated based on the total price of the order, in decimal number. You must fill in this field with a percentage value. For example, for an additional charge of 10%, fill in the table with 10.',
                ),
                v.metadata({ examples: [10] }),
              ),
              pricePercentByWeight: v.pipe(
                v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
                v.description(
                  '[Weight-based additional shipping charge](https://help.vtex.com/en/tutorial/additional-shipping-costs--2vqGwMn0LabkOHY6zSHYNV), calculated based on the total weight of the order.',
                ),
                v.metadata({ examples: [0] }),
              ),
              timeCost: v.pipe(
                v.string(),
                v.description(
                  'Delivery time frame informed by the carrier, in the format DD.HH:MM:SS.',
                ),
                v.metadata({ examples: ['2.00:00:00'] }),
              ),
              weightEnd: v.pipe(
                v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
                v.description('Maximum weight allowed.'),
                v.metadata({ examples: [1000] }),
              ),
              weightStart: v.pipe(
                v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
                v.description('Minimum weight allowed'),
                v.metadata({ examples: [1] }),
              ),
              zipCodeEnd: v.pipe(
                v.string(),
                v.description('End of postal code interval.'),
                v.metadata({ examples: ['1234500'] }),
              ),
              zipCodeStart: v.pipe(
                v.string(),
                v.description('Start of postal code interval.'),
                v.metadata({ examples: ['1000000'] }),
              ),
            }),
          ),
          v.description(
            'Array of objects, each containing information on a specific freight interval.',
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiLogisticsPvtConfigurationFreightsCarrierIdCepValues: t.procedure
    .input(
      v.object({
        carrierId: v.pipe(v.string(), v.metadata({ examples: ['carrier-123'] })),
        cep: v.pipe(v.string(), v.metadata({ examples: ['12345000'] })),
      }),
    )
    .output(
      v.array(
        v.pipe(
          v.object({
            absoluteMoneyCost: v.number(),
            country: v.string(),
            maxVolume: v.number(),
            minimumValueInsurance: v.number(),
            operationType: v.pipe(
              v.number(),
              v.integer(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            polygon: v.string(),
            pricePercent: v.number(),
            pricePercentByWeight: v.number(),
            restrictedFreights: v.pipe(v.array(v.string()), v.description('')),
            timeCost: v.string(),
            weightEnd: v.number(),
            weightStart: v.number(),
            zipCodeEnd: v.string(),
            zipCodeStart: v.string(),
          }),
          v.metadata({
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
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiLogisticsPvtConfigurationGeoshape: t.procedure
    .input(
      v.object({
        page: v.pipe(v.string(), v.metadata({ examples: ['{{page}}'] })),
        perPage: v.pipe(v.string(), v.metadata({ examples: ['{{perPage}}'] })),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiLogisticsPvtConfigurationGeoshape: t.procedure
    .input(
      v.object({
        geoShape: v.object({ coordinates: v.array(v.array(v.number())) }),
        name: v.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiLogisticsPvtConfigurationGeoshapePolygonName: t.procedure
    .input(v.object({ polygonName: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiLogisticsPvtConfigurationGeoshapePolygonName: t.procedure
    .input(v.object({ polygonName: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiLogisticsPvtConfigurationHolidays: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiLogisticsPvtConfigurationHolidaysHolidayId: t.procedure
    .input(v.object({ holidayId: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiLogisticsPvtConfigurationHolidaysHolidayId: t.procedure
    .input(v.object({ holidayId: v.string(), name: v.string(), startDate: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiLogisticsPvtConfigurationHolidaysHolidayId: t.procedure
    .input(v.object({ holidayId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiLogisticsPvtConfigurationPickuppoints: t.procedure
    .output(
      v.pipe(
        v.array(
          v.pipe(
            v.partial(
              v.object({
                accountGroupId: v.pipe(v.string(), v.description('Account group ID.')),
                accountOwnerId: v.pipe(v.string(), v.description('Account owner ID.')),
                accountOwnerName: v.pipe(v.string(), v.description('Account owner name.')),
                address: v.partial(
                  v.object({
                    city: v.pipe(v.string(), v.description('City.')),
                    complement: v.pipe(v.string(), v.description('Address complement.')),
                    country: v.pipe(
                      v.partial(
                        v.object({
                          acronym: v.pipe(v.string(), v.description('Three letter ISO code.')),
                          name: v.pipe(v.string(), v.description('Country name.')),
                        }),
                      ),
                      v.metadata({ examples: [{ acronym: 'BRA', name: 'Brazil' }] }),
                    ),
                    location: v.pipe(
                      v.partial(
                        v.object({
                          latitude: v.pipe(v.number(), v.description('Latitude.')),
                          longitude: v.pipe(v.number(), v.description('Longitude.')),
                        }),
                      ),
                      v.description('Geolocation properties.'),
                      v.metadata({
                        examples: [
                          { latitude: -22.974477767944336, longitude: -43.18672561645508 },
                        ],
                      }),
                    ),
                    neighborhood: v.pipe(v.string(), v.description('Neighborhood.')),
                    number: v.pipe(v.string(), v.description('Pickup point address number.')),
                    postalCode: v.pipe(v.string(), v.description('Postal code.')),
                    state: v.pipe(v.string(), v.description('State.')),
                    street: v.pipe(v.string(), v.description('Street name.')),
                  }),
                ),
                businessHours: v.pipe(
                  v.array(
                    v.pipe(
                      v.partial(
                        v.object({
                          closingTime: v.pipe(
                            v.string(),
                            v.description('Closing time in `hh:mm:ss`.'),
                          ),
                          dayOfWeek: v.pipe(
                            v.pipe(v.number(), v.integer()),
                            v.description('Day of the week, from `0` (sunday) to `6` (saturday).'),
                          ),
                          openingTime: v.pipe(
                            v.string(),
                            v.description('Opening time in `hh:mm:ss`.'),
                          ),
                        }),
                      ),
                      v.metadata({
                        examples: [
                          { closingTime: '20:00:00', dayOfWeek: 1, openingTime: '08:00:00' },
                        ],
                      }),
                    ),
                  ),
                  v.description('Business hours information for each day of the week.'),
                ),
                description: v.pipe(v.string(), v.description('Pickup point description.')),
                distance: v.pipe(v.number(), v.description('Distance.')),
                formatted_address: v.pipe(v.string(), v.description('Formated address.')),
                id: v.pipe(v.string(), v.description('Pickup point ID.')),
                instructions: v.pipe(v.string(), v.description('Instructions.')),
                isActive: v.pipe(
                  v.boolean(),
                  v.description('Indicates whether pickup point is active.'),
                ),
                isThirdPartyPickup: v.pipe(
                  v.boolean(),
                  v.description('Indicates whether pickup point is third party.'),
                ),
                name: v.pipe(v.string(), v.description('Pickup point name.')),
                originalId: v.pipe(v.string(), v.description('Original ID.')),
                parentAccountName: v.pipe(v.string(), v.description('Parent account name.')),
                pickupHolidays: v.pipe(
                  v.array(v.pipe(v.string(), v.description('Holliday date.'))),
                  v.description('Holidays which apply for pickup point.'),
                ),
                seller: v.pipe(v.string(), v.description('Seller corresponding to pickup point.')),
                tagsLabel: v.pipe(
                  v.array(v.pipe(v.string(), v.description('Tag'))),
                  v.description('List of tags.'),
                ),
              }),
            ),
            v.metadata({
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
          ),
        ),
        v.metadata({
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
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiLogisticsPvtConfigurationPickuppointsSearch: t.procedure
    .input(
      v.object({
        page: v.pipe(v.string(), v.metadata({ examples: ['{{pageNumber}}'] })),
        pageSize: v.pipe(v.string(), v.metadata({ examples: ['{{pageSize}}'] })),
        keyword: v.pipe(v.string(), v.metadata({ examples: [''] })),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiLogisticsPvtConfigurationPickuppointsPickupPointId: t.procedure
    .input(v.object({ pickupPointId: v.string() }))
    .output(
      v.pipe(
        v.object({
          address: v.pipe(
            v.object({
              city: v.string(),
              complement: v.string(),
              country: v.pipe(
                v.object({ acronym: v.string(), name: v.string() }),
                v.metadata({ examples: [{ acronym: 'BRA', name: 'Brazil' }] }),
              ),
              location: v.pipe(
                v.object({ latitude: v.number(), longitude: v.number() }),
                v.metadata({
                  examples: [{ latitude: -22.974477767944336, longitude: -43.18672561645508 }],
                }),
              ),
              neighborhood: v.string(),
              number: v.string(),
              postalCode: v.string(),
              state: v.string(),
              street: v.string(),
            }),
            v.metadata({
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
          ),
          businessHours: v.pipe(
            v.array(
              v.pipe(
                v.object({
                  closingTime: v.string(),
                  dayOfWeek: v.pipe(
                    v.number(),
                    v.integer(),
                    v.minValue(-2147483648),
                    v.maxValue(2147483647),
                  ),
                  openingTime: v.string(),
                }),
                v.metadata({
                  examples: [{ closingTime: '20:00:00', dayOfWeek: 1, openingTime: '08:00:00' }],
                }),
              ),
            ),
            v.description(''),
          ),
          description: v.string(),
          formatted_address: v.string(),
          id: v.string(),
          instructions: v.string(),
          isActive: v.boolean(),
          name: v.string(),
          warehouseId: v.nullable(v.string()),
        }),
        v.metadata({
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
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiLogisticsPvtConfigurationPickuppointsPickupPointId: t.procedure
    .input(
      v.object({
        pickupPointId: v.pipe(v.string(), v.metadata({ examples: ['123456789'] })),
        address: v.pipe(
          v.object({
            city: v.pipe(
              v.string(),
              v.description('Address city.'),
              v.metadata({ examples: ['Rio de Janeiro'] }),
            ),
            complement: v.pipe(
              v.string(),
              v.description('Address complement.'),
              v.metadata({ examples: ['3rd floor'] }),
            ),
            country: v.object({
              acronym: v.pipe(
                v.string(),
                v.description('Three letter ISO code of the address country.'),
                v.metadata({ examples: ['BRA'] }),
              ),
              name: v.pipe(
                v.string(),
                v.description('Address country name.'),
                v.metadata({ examples: ['Brasil'] }),
              ),
            }),
            location: v.object({
              latitude: v.pipe(
                v.number(),
                v.description('latitude'),
                v.metadata({ examples: [-22.974477767944336] }),
              ),
              longitude: v.pipe(
                v.number(),
                v.description('longitude'),
                v.metadata({ examples: [-43.18672561645508] }),
              ),
            }),
            neighborhood: v.pipe(
              v.string(),
              v.description('Address neighborhood.'),
              v.metadata({ examples: ['Botafogo'] }),
            ),
            number: v.pipe(
              v.string(),
              v.description('Address street number.'),
              v.metadata({ examples: ['200'] }),
            ),
            postalCode: v.pipe(v.string(), v.description('Postal code.')),
            reference: v.pipe(
              v.string(),
              v.description(
                'Complement that might help locate the shipping address more precisely in case of delivery.',
              ),
              v.metadata({ examples: ['Grey building'] }),
            ),
            state: v.pipe(
              v.string(),
              v.description('Address state.'),
              v.metadata({ examples: ['RJ'] }),
            ),
            street: v.pipe(
              v.string(),
              v.description('Address street name.'),
              v.metadata({ examples: ['Praia de botafogo.'] }),
            ),
          }),
          v.metadata({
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
        ),
        businessHours: v.pipe(
          v.array(
            v.pipe(
              v.object({
                closingTime: v.string(),
                dayOfWeek: v.pipe(
                  v.number(),
                  v.integer(),
                  v.minValue(-2147483648),
                  v.maxValue(2147483647),
                ),
                openingTime: v.string(),
              }),
              v.metadata({
                examples: [{ closingTime: '20:00:00', dayOfWeek: 1, openingTime: '08:00:00' }],
              }),
            ),
          ),
          v.description(''),
        ),
        description: v.pipe(
          v.string(),
          v.description('Pickup point description.'),
          v.metadata({ examples: ['Pickup your items in our store.'] }),
        ),
        formatted_address: v.pipe(v.string(), v.description('Formated address.')),
        id: v.pipe(
          v.string(),
          v.description('Pickup Point ID. Cannot contain spaces.'),
          v.metadata({ examples: ['123456789'] }),
        ),
        instructions: v.pipe(
          v.string(),
          v.description('Pickup point instructions.'),
          v.metadata({ examples: ['Bring your ID in order to pickup your order.'] }),
        ),
        isActive: v.boolean(),
        isThirdPartyPickup: v.optional(v.boolean()),
        name: v.pipe(
          v.string(),
          v.description('Pickup point name.'),
          v.metadata({ examples: ['Pickup store.'] }),
        ),
        tagsLabel: v.pipe(v.array(v.string()), v.description('')),
      }),
    )
    .output(
      v.pipe(
        v.object({
          address: v.pipe(
            v.object({
              city: v.string(),
              complement: v.string(),
              country: v.pipe(
                v.object({ acronym: v.string(), name: v.string() }),
                v.metadata({ examples: [{ acronym: 'BRA', name: 'Brazil' }] }),
              ),
              location: v.pipe(
                v.object({ latitude: v.number(), longitude: v.number() }),
                v.metadata({
                  examples: [{ latitude: -22.974477767944336, longitude: -43.18672561645508 }],
                }),
              ),
              neighborhood: v.string(),
              number: v.string(),
              postalCode: v.string(),
              reference: v.nullable(v.string()),
              state: v.string(),
              street: v.string(),
            }),
            v.metadata({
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
          ),
          businessHours: v.pipe(
            v.array(
              v.pipe(
                v.object({
                  closingTime: v.string(),
                  dayOfWeek: v.pipe(
                    v.number(),
                    v.integer(),
                    v.minValue(-2147483648),
                    v.maxValue(2147483647),
                  ),
                  openingTime: v.string(),
                }),
                v.metadata({
                  examples: [{ closingTime: '20:00:00', dayOfWeek: 1, openingTime: '08:00:00' }],
                }),
              ),
            ),
            v.description(''),
          ),
          description: v.string(),
          formatted_address: v.string(),
          id: v.string(),
          instructions: v.string(),
          isActive: v.boolean(),
          name: v.string(),
          pickupHolidays: v.pipe(v.array(v.string()), v.description('')),
          tagsLabel: v.pipe(v.array(v.string()), v.description('')),
        }),
        v.metadata({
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
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiLogisticsPvtConfigurationPickuppointsPickupPointId: t.procedure
    .input(v.object({ pickupPointId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiLogisticsPvtConfigurationWarehouses: t.procedure
    .output(
      v.array(
        v.pipe(
          v.object({
            id: v.pipe(
              v.string(),
              v.description('Code that identifies a warehouse.'),
              v.metadata({ examples: ['warehouse123'] }),
            ),
            isActive: v.pipe(
              v.boolean(),
              v.description('Shows if the warehouse is active (`true`) or inactive (`false`).'),
              v.metadata({ examples: [true] }),
            ),
            name: v.pipe(
              v.string(),
              v.description('Name of the warehouse.'),
              v.metadata({ examples: ['Main Warehouse'] }),
            ),
            pickupPointIds: v.pipe(
              v.array(v.any()),
              v.description(
                "This field returns a list of the [pickup points' IDs](https://help.vtex.com/en/tutorial/pickup-points--2fljn6wLjn8M4lJHA6HP3R) associated with the given warehouse.",
              ),
              v.metadata({ examples: [['NameId1']] }),
            ),
            priority: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description(
                'If the warehouse was configured as a priority. When no priority was set, the value returns`0`.',
              ),
              v.metadata({ examples: [0] }),
            ),
            warehouseDocks: v.pipe(
              v.array(
                v.pipe(
                  v.object({
                    cost: v.pipe(
                      v.number(),
                      v.description(
                        'Extra charges added to the shipping rate when **Additional shipping costs** are configured.',
                      ),
                      v.metadata({ examples: [1] }),
                    ),
                    dockId: v.pipe(
                      v.string(),
                      v.description('Code that identifies a dock.'),
                      v.metadata({ examples: ['dock1'] }),
                    ),
                    time: v.pipe(
                      v.string(),
                      v.description(
                        "This field returns the dock's processing time in days and hours. If none is configured, the request returns `00:00:00`.",
                      ),
                      v.metadata({ examples: ['00:00:00'] }),
                    ),
                  }),
                  v.description(
                    'Information related to the docks available for the given warehouse.',
                  ),
                  v.metadata({ examples: [{ cost: 0, dockId: '1_1_1', time: '1.00:00:00' }] }),
                ),
              ),
              v.description('Information related to the docks available for the warehouses.'),
            ),
          }),
          v.metadata({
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
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiLogisticsPvtConfigurationWarehouses: t.procedure
    .input(
      v.pipe(
        v.object({
          id: v.string(),
          name: v.string(),
          warehouseDocks: v.pipe(
            v.array(
              v.pipe(
                v.object({
                  cost: v.string(),
                  costToDisplay: v.string(),
                  dockId: v.string(),
                  name: v.string(),
                  time: v.string(),
                  translateDays: v.string(),
                }),
                v.metadata({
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
              ),
            ),
            v.description(''),
          ),
        }),
        v.metadata({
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
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiLogisticsPvtConfigurationWarehousesWarehouseId: t.procedure
    .input(v.object({ warehouseId: v.string() }))
    .output(
      v.pipe(
        v.partial(
          v.object({
            id: v.string(),
            isActive: v.pipe(
              v.boolean(),
              v.description('Shows if the warehouse is active (`true`) or inactive (`false`).'),
              v.metadata({ examples: [true] }),
            ),
            name: v.string(),
            pickupPointIds: v.pipe(
              v.array(v.any()),
              v.description(
                "This field returns a list of the [pickup points' IDs](https://help.vtex.com/en/tutorial/pickup-points--2fljn6wLjn8M4lJHA6HP3R) associated with the given warehouse.",
              ),
              v.metadata({ examples: [['NameId1']] }),
            ),
            priority: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description(
                'If the warehouse was configured as a priority. When no priority was set, the value returns`0`.',
              ),
              v.metadata({ examples: [0] }),
            ),
            warehouseDocks: v.pipe(
              v.array(
                v.pipe(
                  v.object({ cost: v.number(), dockId: v.string(), time: v.string() }),
                  v.metadata({ examples: [{ cost: 0, dockId: '1_1_1', time: '1.00:00:00' }] }),
                ),
              ),
              v.description(''),
            ),
          }),
        ),
        v.metadata({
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
  deleteApiLogisticsPvtConfigurationWarehousesWarehouseId: t.procedure
    .input(v.object({ warehouseId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiLogisticsPvtConfigurationWarehousesWarehouseIdActivation: t.procedure
    .input(v.object({ warehouseId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiLogisticsPvtConfigurationWarehousesWarehouseIdDeactivation: t.procedure
    .input(v.object({ warehouseId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiLogisticsPvtInventoryItemsItemIdWarehousesWarehouseIdDispatched: t.procedure
    .input(v.object({ itemId: v.string(), warehouseId: v.string() }))
    .output(
      v.pipe(
        v.array(
          v.partial(
            v.object({
              availableQuantity: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('Available quantity.'),
              ),
              dispatchedReservationsQuantity: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('Dispatched reservations quantity.'),
              ),
              isUnlimitedQuantity: v.pipe(
                v.boolean(),
                v.description(
                  'Indicates whether the SKU\'s availability is unlimited ("infinite inventory").',
                ),
              ),
              quantity: v.pipe(v.pipe(v.number(), v.integer()), v.description('SKU quantity.')),
              skuId: v.pipe(v.string(), v.description('SKU ID.')),
              totalReservedQuantity: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('Total reserved quantity of the SKU.'),
              ),
              warehouseId: v.pipe(v.string(), v.description('Warehouse ID.')),
            }),
          ),
        ),
        v.metadata({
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
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiLogisticsPvtInventoryItemsSkuIdDocksDockId: t.procedure
    .input(v.object({ skuId: v.string(), dockId: v.string() }))
    .output(
      v.pipe(
        v.array(
          v.partial(
            v.object({
              availableQuantity: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description(
                  'Amount of items available for sale. Difference between total quantity and reserved quantity.',
                ),
              ),
              dateOfSupplyUtc: v.pipe(v.string(), v.description('Date of supply lot in UTC.')),
              deliveryChannel: v.pipe(
                v.array(v.string()),
                v.description('List of delivery channels available.'),
              ),
              dockId: v.pipe(v.string(), v.description('Dock ID.')),
              isUnlimited: v.pipe(
                v.boolean(),
                v.description(
                  'Indicates whether the SKU\'s availability is unlimited ("infinite inventory").',
                ),
              ),
              keepSellingAfterExpiration: v.pipe(
                v.boolean(),
                v.description(
                  'Indicates whether SKU can continue to be sold after the available quantity gets to 0.',
                ),
              ),
              reservedQuantity: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('Reserved quantity of the SKU.'),
              ),
              salesChannel: v.pipe(
                v.array(v.string()),
                v.description('List of sales channels associated.'),
              ),
              skuId: v.pipe(v.string(), v.description('SKU ID.')),
              timeToRefill: v.pipe(v.string(), v.description('Time to refill (deprecated).')),
              totalQuantity: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('Total quantity of SKU.'),
              ),
              transfer: v.pipe(v.string(), v.description('Transfer.')),
              warehouseId: v.pipe(v.string(), v.description('Warehouse ID.')),
            }),
          ),
        ),
        v.metadata({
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
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiLogisticsPvtInventoryItemsSkuIdDocksDockIdWarehousesWarehouseId: t.procedure
    .input(v.object({ skuId: v.string(), dockId: v.string(), warehouseId: v.string() }))
    .output(
      v.pipe(
        v.array(
          v.partial(
            v.object({
              availableQuantity: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description(
                  'Amount of items available for sale. Difference between total quantity and reserved quantity.',
                ),
              ),
              dateOfSupplyUtc: v.pipe(v.string(), v.description('Date of supply lot in UTC.')),
              deliveryChannel: v.pipe(
                v.array(v.string()),
                v.description('List of delivery channels available.'),
              ),
              dockId: v.pipe(v.string(), v.description('Dock ID.')),
              isUnlimited: v.pipe(
                v.boolean(),
                v.description(
                  'Indicates whether the SKU\'s availability is unlimited ("infinite inventory").',
                ),
              ),
              keepSellingAfterExpiration: v.pipe(
                v.boolean(),
                v.description(
                  'Indicates whether SKU can continue to be sold after the available quantity gets to 0.',
                ),
              ),
              reservedQuantity: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('Reserved quantity of the SKU.'),
              ),
              salesChannel: v.pipe(
                v.array(v.string()),
                v.description('List of sales channels associated.'),
              ),
              skuId: v.pipe(v.string(), v.description('SKU ID.')),
              timeToRefill: v.pipe(v.string(), v.description('Time to refill (deprecated).')),
              totalQuantity: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('Total quantity of SKU.'),
              ),
              transfer: v.pipe(v.string(), v.description('Transfer.')),
              warehouseId: v.pipe(v.string(), v.description('Warehouse ID.')),
            }),
          ),
        ),
        v.metadata({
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
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiLogisticsPvtInventoryItemsSkuIdWarehousesWarehouseId: t.procedure
    .input(v.object({ skuId: v.string(), warehouseId: v.string() }))
    .output(
      v.pipe(
        v.array(
          v.partial(
            v.object({
              availableQuantity: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description(
                  'Amount of items available for sale. Difference between total quantity and reserved quantity.',
                ),
              ),
              dateOfSupplyUtc: v.pipe(v.string(), v.description('Date of supply lot in UTC.')),
              deliveryChannel: v.pipe(
                v.array(v.string()),
                v.description('List of delivery channels available.'),
              ),
              dockId: v.pipe(v.string(), v.description('Dock ID.')),
              isUnlimited: v.pipe(
                v.boolean(),
                v.description(
                  'Indicates whether the SKU\'s availability is unlimited ("infinite inventory").',
                ),
              ),
              keepSellingAfterExpiration: v.pipe(
                v.boolean(),
                v.description(
                  'Indicates whether SKU can continue to be sold after the available quantity gets to 0.',
                ),
              ),
              reservedQuantity: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('Reserved quantity of the SKU.'),
              ),
              salesChannel: v.pipe(
                v.array(v.string()),
                v.description('List of sales channels associated.'),
              ),
              skuId: v.pipe(v.string(), v.description('SKU ID.')),
              timeToRefill: v.pipe(v.string(), v.description('Time to refill (deprecated).')),
              totalQuantity: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('Total quantity of SKU.'),
              ),
              transfer: v.pipe(v.string(), v.description('Transfer.')),
              warehouseId: v.pipe(v.string(), v.description('Warehouse ID.')),
            }),
          ),
        ),
        v.metadata({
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
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiLogisticsPvtInventoryItemsSkuIdWarehousesWarehouseIdSupplyLots: t.procedure
    .input(v.object({ skuId: v.string(), warehouseId: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiLogisticsPvtInventoryItemsSkuIdWarehousesWarehouseIdSupplyLotsSupplyLotId: t.procedure
    .input(
      v.object({
        skuId: v.string(),
        warehouseId: v.string(),
        supplyLotId: v.string(),
        dateOfSupplyUtc: v.string(),
        keepSellingAfterExpiration: v.boolean(),
        quantity: v.number(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiLogisticsPvtInventoryItemsSkuIdWarehousesWarehouseIdSupplyLotsSupplyLotIdTransfer:
    t.procedure
      .input(v.object({ skuId: v.string(), warehouseId: v.string(), supplyLotId: v.string() }))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postApiLogisticsPvtInventoryReservations: t.procedure
    .input(
      v.pipe(
        v.object({
          autorizationExpirationTTL: v.string(),
          deliveryItemOptions: v.pipe(
            v.array(
              v.pipe(
                v.object({
                  aditionalTimeBlockedDays: v.string(),
                  deliveryWindows: v.pipe(v.array(v.string()), v.description('')),
                  dockId: v.string(),
                  dockTime: v.string(),
                  item: v.pipe(
                    v.object({
                      additionalHandlingTime: v.string(),
                      dimension: v.pipe(
                        v.object({
                          height: v.pipe(
                            v.number(),
                            v.integer(),
                            v.minValue(-2147483648),
                            v.maxValue(2147483647),
                          ),
                          length: v.pipe(
                            v.number(),
                            v.integer(),
                            v.minValue(-2147483648),
                            v.maxValue(2147483647),
                          ),
                          weight: v.pipe(
                            v.number(),
                            v.integer(),
                            v.minValue(-2147483648),
                            v.maxValue(2147483647),
                          ),
                          width: v.pipe(
                            v.number(),
                            v.integer(),
                            v.minValue(-2147483648),
                            v.maxValue(2147483647),
                          ),
                        }),
                        v.metadata({ examples: [{ height: 1, length: 1, weight: 150, width: 1 }] }),
                      ),
                      groupItemId: v.nullable(v.string()),
                      id: v.string(),
                      kitItem: v.pipe(v.array(v.string()), v.description('')),
                      price: v.pipe(
                        v.number(),
                        v.integer(),
                        v.minValue(-2147483648),
                        v.maxValue(2147483647),
                      ),
                      quantity: v.pipe(
                        v.number(),
                        v.integer(),
                        v.minValue(-2147483648),
                        v.maxValue(2147483647),
                      ),
                    }),
                    v.metadata({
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
                  ),
                  listPrice: v.number(),
                  location: v.pipe(
                    v.object({
                      country: v.string(),
                      inStore: v.pipe(
                        v.object({ IsCheckedIn: v.boolean(), StoreId: v.nullable(v.string()) }),
                        v.metadata({ examples: [{ IsCheckedIn: false, StoreId: null }] }),
                      ),
                      zipCode: v.string(),
                    }),
                    v.metadata({
                      examples: [
                        {
                          country: 'BRA',
                          inStore: { IsCheckedIn: false, StoreId: null },
                          zipCode: '22220070',
                        },
                      ],
                    }),
                  ),
                  promotionalPrice: v.number(),
                  slaType: v.string(),
                  slaTypeName: v.string(),
                  timeToDockPlusDockTime: v.string(),
                  totalTime: v.string(),
                  transitTime: v.string(),
                  wareHouseId: v.nullable(v.string()),
                }),
                v.metadata({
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
              ),
            ),
            v.description(''),
          ),
          lockId: v.nullable(v.string()),
          salesChannel: v.string(),
        }),
        v.metadata({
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
      ),
    )
    .output(
      v.pipe(
        v.object({
          AuthorizedDateUtc: v.string(),
          CanceledDateUtc: v.string(),
          ConfirmedDateUtc: v.string(),
          Errors: v.pipe(v.array(v.string()), v.description('')),
          IsSucess: v.boolean(),
          LastUpdateDateUtc: v.string(),
          LockId: v.string(),
          MaximumConfirmationDateUtc: v.string(),
          PickupPointItemOptions: v.nullable(v.string()),
          ReservationDateUtc: v.string(),
          SalesChannel: v.string(),
          SlaRequest: v.pipe(
            v.array(
              v.pipe(
                v.object({
                  deliveryWindows: v.nullable(v.string()),
                  dockId: v.string(),
                  dockTime: v.string(),
                  freightTableId: v.string(),
                  freightTableName: v.string(),
                  item: v.pipe(
                    v.object({
                      additionalHandlingTime: v.string(),
                      dimension: v.pipe(
                        v.object({
                          height: v.number(),
                          length: v.number(),
                          maxSumDimension: v.number(),
                          weight: v.number(),
                          width: v.number(),
                        }),
                        v.metadata({
                          examples: [
                            { height: 10, length: 35, maxSumDimension: 0, weight: 800, width: 12 },
                          ],
                        }),
                      ),
                      groupItemId: v.nullable(v.string()),
                      id: v.string(),
                      kitItem: v.pipe(v.array(v.string()), v.description('')),
                      modal: v.nullable(v.string()),
                      price: v.number(),
                      quantity: v.pipe(
                        v.number(),
                        v.integer(),
                        v.minValue(-2147483648),
                        v.maxValue(2147483647),
                      ),
                      unlimitedQuantity: v.boolean(),
                    }),
                    v.metadata({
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
                  ),
                  listPrice: v.number(),
                  location: v.pipe(
                    v.object({
                      country: v.string(),
                      deliveryPointId: v.nullable(v.string()),
                      inStore: v.pipe(
                        v.object({ IsCheckedIn: v.boolean(), StoreId: v.string() }),
                        v.metadata({ examples: [{ IsCheckedIn: false, StoreId: '180082' }] }),
                      ),
                      point: v.nullable(v.string()),
                      zipCode: v.string(),
                    }),
                    v.metadata({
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
                  ),
                  pickupStoreInfo: v.nullable(v.string()),
                  promotionalPrice: v.number(),
                  slaType: v.string(),
                  slaTypeName: v.string(),
                  timeToDockPlusDockTime: v.string(),
                  totalTime: v.string(),
                  transitTime: v.string(),
                  wareHouseId: v.string(),
                  wmsEndPoint: v.string(),
                }),
                v.metadata({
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
              ),
            ),
            v.description(''),
          ),
          Status: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        }),
        v.metadata({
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
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiLogisticsPvtInventoryReservationsReservationId: t.procedure
    .input(v.object({ reservationId: v.string() }))
    .output(
      v.pipe(
        v.partial(
          v.object({
            AuthorizedDateUtc: v.pipe(v.string(), v.description('Authorized date in UTC.')),
            CanceledDateUtc: v.pipe(v.string(), v.description('Canceled date in UTC.')),
            ConfirmedDateUtc: v.pipe(v.string(), v.description('Confirmed date in UTC.')),
            Errors: v.pipe(
              v.array(v.string()),
              v.description('Information on errors, if there are any.'),
            ),
            IsSucess: v.boolean(),
            LastUpdateDateUtc: v.pipe(v.string(), v.description('Date of the last update in UTC.')),
            LockId: v.pipe(v.string(), v.description('Lock ID.')),
            MaximumConfirmationDateUtc: v.pipe(
              v.string(),
              v.description('Maximum confirmation date in UTC.'),
            ),
            PickupPointItemOptions: v.pipe(v.string(), v.description('Pickup point item options.')),
            ReservationDateUtc: v.pipe(v.string(), v.description('Reservation date in UTC.')),
            SalesChannel: v.pipe(v.string(), v.description('Sales channel.')),
            SlaRequest: v.pipe(
              v.array(
                v.partial(
                  v.object({
                    deliveryWindows: v.nullable(v.string()),
                    dockId: v.string(),
                    dockTime: v.string(),
                    freightTableId: v.string(),
                    freightTableName: v.string(),
                    item: v.pipe(
                      v.object({
                        additionalHandlingTime: v.string(),
                        dimension: v.pipe(
                          v.object({
                            height: v.number(),
                            length: v.number(),
                            maxSumDimension: v.number(),
                            weight: v.number(),
                            width: v.number(),
                          }),
                          v.metadata({
                            examples: [
                              {
                                height: 10,
                                length: 35,
                                maxSumDimension: 0,
                                weight: 800,
                                width: 12,
                              },
                            ],
                          }),
                        ),
                        groupItemId: v.nullable(v.string()),
                        id: v.string(),
                        kitItem: v.pipe(v.array(v.string()), v.description('')),
                        modal: v.nullable(v.string()),
                        price: v.number(),
                        quantity: v.pipe(
                          v.number(),
                          v.integer(),
                          v.minValue(-2147483648),
                          v.maxValue(2147483647),
                        ),
                        unlimitedQuantity: v.boolean(),
                      }),
                      v.metadata({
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
                    ),
                    listPrice: v.number(),
                    location: v.pipe(
                      v.object({
                        country: v.string(),
                        deliveryPointId: v.nullable(v.string()),
                        inStore: v.pipe(
                          v.object({ IsCheckedIn: v.boolean(), StoreId: v.string() }),
                          v.metadata({ examples: [{ IsCheckedIn: false, StoreId: '180082' }] }),
                        ),
                        point: v.nullable(v.string()),
                        zipCode: v.string(),
                      }),
                      v.metadata({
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
                    ),
                    pickupStoreInfo: v.nullable(v.string()),
                    promotionalPrice: v.number(),
                    slaType: v.string(),
                    slaTypeName: v.string(),
                    timeToDockPlusDockTime: v.string(),
                    totalTime: v.string(),
                    transitTime: v.string(),
                    wareHouseId: v.string(),
                    wmsEndPoint: v.string(),
                  }),
                ),
              ),
              v.description('Information on SLA request.'),
            ),
            Status: v.pipe(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              v.description(
                'Reservation status, being:\n\r`0`: `NotCommitted`\n\r`1`: `Authorized`\n\r`2`: `Confirmed`\n\r`3`: `Canceled_AbortedCommitted`\n\r`4`: `Canceled_AuthorizationExpired`\n\r`5`: `Canceled_Manually`',
              ),
            ),
          }),
        ),
        v.metadata({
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
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiLogisticsPvtInventoryReservationsReservationIdAcknowledge: t.procedure
    .input(v.object({ reservationId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiLogisticsPvtInventoryReservationsReservationIdCancel: t.procedure
    .input(v.object({ reservationId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiLogisticsPvtInventoryReservationsReservationIdConfirm: t.procedure
    .input(v.object({ reservationId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiLogisticsPvtInventoryReservationsWarehouseIdSkuId: t.procedure
    .input(v.object({ warehouseId: v.string(), skuId: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiLogisticsPvtInventorySkusSkuId: t.procedure
    .input(v.object({ skuId: v.string() }))
    .output(
      v.pipe(
        v.object({
          balance: v.pipe(
            v.array(
              v.pipe(
                v.object({
                  hasUnlimitedQuantity: v.boolean(),
                  reservedQuantity: v.pipe(
                    v.number(),
                    v.integer(),
                    v.minValue(-2147483648),
                    v.maxValue(2147483647),
                  ),
                  totalQuantity: v.pipe(
                    v.number(),
                    v.integer(),
                    v.minValue(-2147483648),
                    v.maxValue(2147483647),
                  ),
                  warehouseId: v.string(),
                  warehouseName: v.string(),
                }),
                v.metadata({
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
              ),
            ),
            v.description(''),
          ),
          skuId: v.string(),
        }),
        v.metadata({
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
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiLogisticsPvtInventorySkusSkuIdWarehousesWarehouseId: t.procedure
    .input(
      v.object({
        skuId: v.string(),
        warehouseId: v.string(),
        dateUtcOnBalanceSystem: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Defines the corresponding moment to the informed warehouse. It is useful due to the liberation of handling order reservations. \r\n\r\nWhen requested as `null`, this value will be the date/time of the request. Its format is `DateTimeOffset`, as in `yyyy-mm-dd-Thh:mm:ss`. For example: `2022-03-15T00:52:16`.',
            ),
            v.metadata({ examples: ['null'] }),
          ),
        ),
        quantity: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        'timeToRefill (deprecated)': v.string(),
        unlimitedQuantity: v.boolean(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiLogisticsPvtShippingPolicies: t.procedure
    .input(
      v.object({
        page: v.pipe(v.string(), v.metadata({ examples: ['page'] })),
        perPage: v.pipe(v.string(), v.metadata({ examples: ['perPage'] })),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiLogisticsPvtShippingPolicies: t.procedure
    .input(
      v.object({
        businessHourSettings: v.pipe(
          v.object({
            carrierBusinessHours: v.pipe(
              v.array(
                v.pipe(
                  v.object({
                    closingTime: v.pipe(
                      v.string(),
                      v.description('Closing time.'),
                      v.metadata({ examples: ['23:59:59'] }),
                    ),
                    dayOfWeek: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description('Day of the week, from `0` (sunday) to `6` (saturday).'),
                      v.metadata({ examples: [1] }),
                    ),
                    openingTime: v.pipe(
                      v.string(),
                      v.description('Opening time.'),
                      v.metadata({ examples: ['00:00:00'] }),
                    ),
                  }),
                  v.description('Object containing business hour configuration.'),
                ),
              ),
              v.description('Array containing objects with business hour configurations.'),
            ),
            isOpenOutsideBusinessHours: v.pipe(
              v.boolean(),
              v.description(
                'Select whether the shipping policy allows deliveries outside business hours.',
              ),
              v.metadata({ examples: [true] }),
            ),
          }),
          v.description('Business hour configuration.'),
          v.metadata({
            examples: [
              {
                carrierBusinessHours: [
                  { closingTime: '18:59:59', dayOfWeek: 0, openingTime: '09:00:00' },
                ],
                isOpenOutsideBusinessHours: true,
              },
            ],
          }),
        ),
        carrierSchedule: v.optional(
          v.pipe(
            v.array(
              v.partial(
                v.object({
                  dayOfWeek: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('Day of the week, from `0` (sunday) to `6` (saturday).'),
                    v.metadata({ examples: [0] }),
                  ),
                  timeLimit: v.pipe(
                    v.string(),
                    v.description('Time limit.'),
                    v.metadata({ examples: ['time_limit'] }),
                  ),
                }),
              ),
            ),
            v.description('Schedule sent by the carrier, to configure Shipping policy'),
          ),
        ),
        cubicWeightSettings: v.pipe(
          v.object({
            minimunAcceptableVolumetricWeight: v.pipe(
              v.number(),
              v.description(''),
              v.metadata({ examples: [0] }),
            ),
            volumetricFactor: v.pipe(
              v.number(),
              v.description('Factor that will be used on the cubic weight calculation.'),
              v.metadata({ examples: [0] }),
            ),
          }),
          v.description("Measure that accounts package's volume, and not only weight."),
          v.metadata({ examples: [{ minimunAcceptableVolumetricWeight: 5, volumetricFactor: 3 }] }),
        ),
        deliveryScheduleSettings: v.pipe(
          v.object({
            dayOfWeekForDelivery: v.pipe(
              v.array(
                v.object({
                  dayOfWeek: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('Day of the week, from `0` (sunday) to `6` (saturday).'),
                    v.metadata({ examples: [2] }),
                  ),
                  deliveryRanges: v.pipe(
                    v.array(
                      v.object({
                        deliveryCapacity: v.optional(
                          v.pipe(
                            v.array(
                              v.pipe(
                                v.object({
                                  capacityType: v.pipe(
                                    v.string(),
                                    v.description(
                                      'Defines how the delivery capacity is measured for this reservation window, by maximum number of orders (`"ORDERS_QUANTITY"`) or SKUs (`"SKUS_QUANTITY"`).',
                                    ),
                                    v.metadata({ examples: ['ORDERS_QUANTITY'] }),
                                  ),
                                  maxValue: v.pipe(
                                    v.number(),
                                    v.description(
                                      'Maximum number of orders or SKUs that the store is capable of fulfilling.',
                                    ),
                                    v.metadata({ examples: [0] }),
                                  ),
                                }),
                                v.metadata({
                                  examples: [{ capacityType: 'ORDERS_QUANTITY', maxValue: 55 }],
                                }),
                              ),
                            ),
                            v.description(
                              'Sets maximum delivery capacity for a given reservation window for scheduled delivery.',
                            ),
                          ),
                        ),
                        endTime: v.pipe(
                          v.string(),
                          v.description('End time for day of the week.'),
                          v.metadata({ examples: ['12:30:00'] }),
                        ),
                        listPrice: v.pipe(
                          v.number(),
                          v.description('List price for day of the week.'),
                          v.metadata({ examples: [0] }),
                        ),
                        startTime: v.pipe(
                          v.string(),
                          v.description('Start time for day of the week.'),
                          v.metadata({ examples: ['11:00:00'] }),
                        ),
                      }),
                    ),
                    v.description('Reservation windows for scheduled delivery.'),
                  ),
                }),
              ),
              v.description(
                'Select the chosen days for delivery. Values for each day of the week are: 0 = sunday, 1 = monday, 2 = tuesday, 3 = wednesday, 4 = thursday, 5 = friday, 6 = saturday. Make sure to add the available hours for the chosen days, following the example.',
              ),
              v.metadata({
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
            ),
            maxRangeDelivery: v.pipe(
              v.number(),
              v.description(
                "Range of days available within a delivery window, for the customer to choose the scheduled delivery. For example, if the configured maxRangeDelivery is equal 7, and the customer buys something on a Tuesday, the options for scheduled delivery will be shown until the following Tuesday (7 days from the purchase day). If no options are available within the maxRangeDelivery set, this shipping policy won't be shown on the checkout.",
              ),
              v.metadata({ examples: [0] }),
            ),
            useDeliverySchedule: v.pipe(
              v.boolean(),
              v.description('Select the Scheduled Delivery configuration.'),
              v.metadata({ examples: [true] }),
            ),
          }),
          v.description('Settings for the Scheduled Delivery feature.'),
          v.metadata({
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
        ),
        id: v.pipe(
          v.string(),
          v.description('ID of the shipping policy.'),
          v.metadata({ examples: ['123'] }),
        ),
        isActive: v.pipe(
          v.boolean(),
          v.description('Indicates whether shipping policy is active or not.'),
          v.metadata({ examples: [false] }),
        ),
        maxDimension: v.pipe(
          v.object({
            largestMeasure: v.pipe(
              v.number(),
              v.description('Largest measure of the package.'),
              v.metadata({ examples: [0] }),
            ),
            maxMeasureSum: v.pipe(
              v.number(),
              v.description('Sum of all maximum measures of the package.'),
              v.metadata({ examples: [0] }),
            ),
          }),
          v.description(
            'Object containing attributes of maximum dimension permitted by the shipping policy (carrier).',
          ),
          v.metadata({ examples: [{ largestMeasure: 15, maxMeasureSum: 25 }] }),
        ),
        maximumValueAceptable: v.pipe(
          v.number(),
          v.description('Maximum value accepted by the carrier, to realize the shipping.'),
          v.metadata({ examples: [0] }),
        ),
        minimumValueAceptable: v.pipe(
          v.number(),
          v.description('Minimum value accepted by the carrier, to realize the shipping.'),
          v.metadata({ examples: [0] }),
        ),
        modalSettings: v.pipe(
          v.object({
            modals: v.pipe(
              v.array(v.any()),
              v.description('Type of special freight.'),
              v.metadata({ examples: [['Modal1']] }),
            ),
            useOnlyItemsWithDefinedModal: v.pipe(
              v.boolean(),
              v.description(
                "When set as `true`, the modal's configurations will apply only for items with a defined modal.",
              ),
              v.metadata({ examples: [false] }),
            ),
          }),
          v.description(
            'Configurations for the [modal](https://help.vtex.com/en/tutorial/how-does-the-modal-work--tutorials_125), which is the attachement of a specific product to a carrier specialized in delivering that type of product.',
          ),
          v.metadata({ examples: [{ modals: ['Modal1'], useOnlyItemsWithDefinedModal: false }] }),
        ),
        name: v.pipe(
          v.string(),
          v.description('Name of the shipping policy.'),
          v.metadata({ examples: ['Normal'] }),
        ),
        numberOfItemsPerShipment: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            "Capacity of your store's logistics of shipment, determines number of items permitted per shipment.",
          ),
          v.metadata({ examples: [5] }),
        ),
        pickupPointsSettings: v.pipe(
          v.object({
            pickupPointIds: v.pipe(
              v.array(v.any()),
              v.description(
                'Insert the IDs for pickup points previously configured in your store.',
              ),
              v.metadata({ examples: [['Id1', 'Id2']] }),
            ),
            pickupPointTags: v.pipe(
              v.array(v.any()),
              v.description(
                'Insert the tags for pickup points previously configured in your store.',
              ),
              v.metadata({ examples: [['Tag1', 'Tag2']] }),
            ),
            sellers: v.pipe(
              v.array(v.any()),
              v.description(
                'Sellers that will be associated with the [pickup points](https://help.vtex.com/en/tutorial/pickup-points--2fljn6wLjn8M4lJHA6HP3R) of the shipping policy being created.',
              ),
              v.metadata({ examples: [['Seller1']] }),
            ),
          }),
          v.description('Configuration for Pickup Points.'),
          v.metadata({
            examples: [
              { pickupPointIds: ['null'], pickupPointTags: ['null'], sellers: ['cosmetics2'] },
            ],
          }),
        ),
        shippingMethod: v.pipe(
          v.string(),
          v.description(
            'Type of shipping available for this shipping policy (carrier). Options shown on freight simulation',
          ),
          v.metadata({ examples: ['Normal'] }),
        ),
        weekendAndHolidays: v.pipe(
          v.object({
            holiday: v.pipe(
              v.boolean(),
              v.description('Does the shipping policy allow deliveries onholidays?'),
              v.metadata({ examples: [false] }),
            ),
            saturday: v.pipe(
              v.boolean(),
              v.description('Does the shipping policy allow deliveries on saturdays?'),
              v.metadata({ examples: [false] }),
            ),
            sunday: v.pipe(
              v.boolean(),
              v.description('Does the shipping policy allow deliveries on sundays?'),
              v.metadata({ examples: [false] }),
            ),
          }),
          v.description('If the shipping policy includes deliveries on weekends and holidays.'),
          v.metadata({ examples: [{ holiday: false, saturday: false, sunday: false }] }),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiLogisticsPvtShippingPoliciesId: t.procedure
    .input(v.object({ id: v.pipe(v.string(), v.metadata({ examples: ['id'] })) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiLogisticsPvtShippingPoliciesId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['shippingpolicyid1'] })),
        deliveryOnWeekends: v.pipe(
          v.boolean(),
          v.description('If the shipping policy (carrier) delivers on weekends'),
          v.metadata({ examples: [false] }),
        ),
        deliveryScheduleSettings: v.optional(
          v.pipe(
            v.object({
              dayOfWeekForDelivery: v.pipe(
                v.array(
                  v.object({
                    dayOfWeek: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description('Day of the week, from `0` (sunday) to `6` (saturday).'),
                      v.metadata({ examples: [2] }),
                    ),
                    deliveryRanges: v.pipe(
                      v.array(
                        v.object({
                          deliveryCapacity: v.optional(
                            v.pipe(
                              v.array(
                                v.pipe(
                                  v.object({
                                    capacityType: v.pipe(
                                      v.string(),
                                      v.description(
                                        'Defines how the delivery capacity is measured for this reservation window, by maximum number of orders (`"ORDERS_QUANTITY"`) or SKUs (`"SKUS_QUANTITY"`).',
                                      ),
                                      v.metadata({ examples: ['ORDERS_QUANTITY'] }),
                                    ),
                                    maxValue: v.pipe(
                                      v.number(),
                                      v.description(
                                        'Maximum number of orders or SKUs that the store is capable of fulfilling.',
                                      ),
                                      v.metadata({ examples: [0] }),
                                    ),
                                  }),
                                  v.metadata({
                                    examples: [{ capacityType: 'ORDERS_QUANTITY', maxValue: 55 }],
                                  }),
                                ),
                              ),
                              v.description(
                                'Sets maximum delivery capacity for a given reservation window for scheduled delivery.',
                              ),
                            ),
                          ),
                          endTime: v.pipe(
                            v.string(),
                            v.description('End time for day of the week.'),
                            v.metadata({ examples: ['12:30:00'] }),
                          ),
                          listPrice: v.pipe(
                            v.number(),
                            v.description('List price for day of the week.'),
                            v.metadata({ examples: [0] }),
                          ),
                          startTime: v.pipe(
                            v.string(),
                            v.description('Start time for day of the week.'),
                            v.metadata({ examples: ['11:00:00'] }),
                          ),
                        }),
                      ),
                      v.description('Reservation windows for scheduled delivery.'),
                    ),
                  }),
                ),
                v.description(
                  'Select the chosen days for delivery. Values for each day of the week are: 0 = sunday, 1 = monday, 2 = tuesday, 3 = wednesday, 4 = thursday, 5 = friday, 6 = saturday. Make sure to add the available hours for the chosen days, following the example.',
                ),
              ),
              maxRangeDelivery: v.pipe(
                v.number(),
                v.description(
                  "Range of days available within a delivery window, for the customer to choose the scheduled delivery. For example, if the configured maxRangeDelivery is equal 7, and the customer buys something on a Tuesday, the options for scheduled delivery will be shown until the following Tuesday (7 days from the purchase day). If no options are available within the maxRangeDelivery set, this shipping policy won't be shown on the checkout.",
                ),
                v.metadata({ examples: [0] }),
              ),
              useDeliverySchedule: v.pipe(
                v.boolean(),
                v.description('Select the Scheduled Delivery configuration.'),
                v.metadata({ examples: [true] }),
              ),
            }),
            v.description('Settings for the Scheduled Delivery feature.'),
          ),
        ),
        isActive: v.pipe(
          v.boolean(),
          v.description('If the shipping policy is active or not.'),
          v.metadata({ examples: [true] }),
        ),
        maxDimension: v.pipe(
          v.object({
            largestMeasure: v.pipe(
              v.number(),
              v.description('Largest measure of the package.'),
              v.metadata({ examples: [0] }),
            ),
            maxMeasureSum: v.pipe(
              v.number(),
              v.description('Sum of all maximum measures of the package.'),
              v.metadata({ examples: [0] }),
            ),
          }),
          v.description(
            'Object containing attributes of maximum dimension permitted by the shipping policy (carrier).',
          ),
          v.metadata({ examples: [{ largestMeasure: 10, maxMeasureSum: 30 }] }),
        ),
        name: v.pipe(
          v.string(),
          v.description('Name of the shipping policy'),
          v.metadata({ examples: ['Correios PAC'] }),
        ),
        shippingMethod: v.pipe(
          v.string(),
          v.description(
            'Type of shipping available for this shipping policy (carrier). Options shown on freight simulation.',
          ),
          v.metadata({ examples: ['Normal'] }),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiLogisticsPvtShippingPoliciesId: t.procedure
    .input(v.object({ id: v.pipe(v.string(), v.metadata({ examples: ['id'] })) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiLogisticsPvtShippingCalculate: t.procedure
    .input(
      v.pipe(
        v.array(
          v.pipe(
            v.object({
              items: v.pipe(
                v.array(
                  v.pipe(
                    v.object({
                      additionalHandlingTime: v.string(),
                      dimension: v.pipe(
                        v.object({
                          height: v.pipe(
                            v.number(),
                            v.integer(),
                            v.minValue(-2147483648),
                            v.maxValue(2147483647),
                          ),
                          length: v.pipe(
                            v.number(),
                            v.integer(),
                            v.minValue(-2147483648),
                            v.maxValue(2147483647),
                          ),
                          weight: v.pipe(
                            v.number(),
                            v.integer(),
                            v.minValue(-2147483648),
                            v.maxValue(2147483647),
                          ),
                          width: v.pipe(
                            v.number(),
                            v.integer(),
                            v.minValue(-2147483648),
                            v.maxValue(2147483647),
                          ),
                        }),
                        v.metadata({ examples: [{ height: 1, length: 1, weight: 150, width: 1 }] }),
                      ),
                      groupItemId: v.nullable(v.string()),
                      id: v.string(),
                      kitItem: v.pipe(
                        v.array(
                          v.pipe(
                            v.object({
                              additionalHandlingTime: v.string(),
                              dimension: v.pipe(
                                v.object({
                                  height: v.pipe(
                                    v.number(),
                                    v.integer(),
                                    v.minValue(-2147483648),
                                    v.maxValue(2147483647),
                                  ),
                                  length: v.pipe(
                                    v.number(),
                                    v.integer(),
                                    v.minValue(-2147483648),
                                    v.maxValue(2147483647),
                                  ),
                                  weight: v.pipe(
                                    v.number(),
                                    v.integer(),
                                    v.minValue(-2147483648),
                                    v.maxValue(2147483647),
                                  ),
                                  width: v.pipe(
                                    v.number(),
                                    v.integer(),
                                    v.minValue(-2147483648),
                                    v.maxValue(2147483647),
                                  ),
                                }),
                                v.metadata({
                                  examples: [{ height: 1, length: 1, weight: 150, width: 1 }],
                                }),
                              ),
                              groupItemId: v.nullable(v.string()),
                              id: v.string(),
                              kitItem: v.pipe(v.array(v.string()), v.description('')),
                              price: v.pipe(
                                v.number(),
                                v.integer(),
                                v.minValue(-2147483648),
                                v.maxValue(2147483647),
                              ),
                              quantity: v.pipe(
                                v.number(),
                                v.integer(),
                                v.minValue(-2147483648),
                                v.maxValue(2147483647),
                              ),
                            }),
                            v.metadata({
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
                          ),
                        ),
                        v.description(''),
                      ),
                      price: v.pipe(
                        v.number(),
                        v.integer(),
                        v.minValue(-2147483648),
                        v.maxValue(2147483647),
                      ),
                      quantity: v.pipe(
                        v.number(),
                        v.integer(),
                        v.minValue(-2147483648),
                        v.maxValue(2147483647),
                      ),
                    }),
                    v.metadata({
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
                  ),
                ),
                v.description(''),
              ),
              location: v.pipe(
                v.object({
                  country: v.string(),
                  point: v.pipe(v.array(v.number()), v.description('')),
                  zipCode: v.string(),
                }),
                v.metadata({
                  examples: [
                    {
                      country: 'BRA',
                      point: [-43.32475950000003, -22.9999575],
                      zipCode: '22780084',
                    },
                  ],
                }),
              ),
              salesChannel: v.string(),
            }),
            v.metadata({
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
          ),
        ),
        v.description(''),
      ),
    )
    .output(
      v.array(
        v.array(
          v.pipe(
            v.object({
              aditionalTimeBlockedDays: v.string(),
              availabilityQuantity: v.pipe(
                v.number(),
                v.integer(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              carrierSchedule: v.pipe(v.array(v.string()), v.description('')),
              coordinates: v.nullable(v.string()),
              deliveryOnWeekends: v.boolean(),
              deliveryWindows: v.pipe(
                v.array(
                  v.pipe(
                    v.partial(
                      v.object({
                        endDateUtc: v.string(),
                        listPrice: v.number(),
                        startDateUtc: v.string(),
                      }),
                    ),
                    v.metadata({
                      examples: [
                        {
                          endDateUtc: '2016-04-20T12:00:00+00:00',
                          listPrice: 10,
                          startDateUtc: '2016-04-20T08:00:00+00:00',
                        },
                      ],
                    }),
                  ),
                ),
                v.description(''),
              ),
              dockId: v.string(),
              dockTime: v.string(),
              freightTableId: v.string(),
              freightTableName: v.string(),
              itemId: v.string(),
              listPrice: v.number(),
              location: v.pipe(
                v.object({
                  country: v.string(),
                  deliveryPointId: v.nullable(v.string()),
                  inStore: v.pipe(
                    v.object({ IsCheckedIn: v.boolean(), StoreId: v.string() }),
                    v.metadata({ examples: [{ IsCheckedIn: false, StoreId: '180082' }] }),
                  ),
                  point: v.nullable(v.string()),
                  zipCode: v.string(),
                }),
                v.metadata({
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
              ),
              pickupStoreInfo: v.nullable(v.string()),
              quantity: v.pipe(
                v.number(),
                v.integer(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              restrictedFreight: v.nullable(v.string()),
              salesChannel: v.string(),
              slaType: v.string(),
              slaTypeName: v.string(),
              timeToDockPlusDockTime: v.string(),
              totalTime: v.string(),
              transitTime: v.string(),
              wareHouseId: v.string(),
            }),
            v.metadata({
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
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
