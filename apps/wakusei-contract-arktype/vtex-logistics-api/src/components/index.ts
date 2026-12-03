import { type } from 'arktype'

export const AddressSchema = type({
  city: 'string',
  complement: 'string',
  coordinates: 'string | null',
  country: type({ acronym: 'string', name: 'string' }),
  neighborhood: 'string',
  number: 'string',
  postalCode: 'string',
  state: 'string',
  street: 'string',
})

export type AddressSchema = typeof AddressSchema.infer

export const Address1Schema = type({
  city: 'string',
  complement: 'string',
  coordinates: 'number[][]',
  country: type({ acronym: 'string', name: 'string' }),
  neighborhood: 'string',
  number: 'string',
  postalCode: 'string',
  state: 'string',
  street: 'string',
})

export type Address1Schema = typeof Address1Schema.infer

export const Address2Schema = type({
  city: 'string',
  complement: 'string',
  country: type({ acronym: 'string', name: 'string' }),
  location: type({ latitude: 'number', longitude: 'number' }),
  neighborhood: 'string',
  number: 'string',
  postalCode: 'string',
  reference: 'string | null',
  state: 'string',
  street: 'string',
})

export type Address2Schema = typeof Address2Schema.infer

export const Address4Schema = type({
  city: 'string',
  complement: 'string',
  country: type({ acronym: 'string', name: 'string' }),
  location: type({ latitude: 'number', longitude: 'number' }),
  neighborhood: 'string',
  number: 'string',
  postalCode: 'string',
  state: 'string',
  street: 'string',
})

export type Address4Schema = typeof Address4Schema.infer

export const BalanceSchema = type({
  hasUnlimitedQuantity: 'boolean',
  reservedQuantity: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  totalQuantity: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  warehouseId: 'string',
  warehouseName: 'string',
})

export type BalanceSchema = typeof BalanceSchema.infer

export const BusinessHourSchema = type({
  closingTime: 'string',
  dayOfWeek: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  openingTime: 'string',
})

export type BusinessHourSchema = typeof BusinessHourSchema.infer

export const CalculateSLARequestSchema = type({
  items: type(
    type({
      additionalHandlingTime: 'string',
      dimension: type({
        height: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        length: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        weight: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        width: 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
      groupItemId: 'string | null',
      id: 'string',
      kitItem: type(
        type({
          additionalHandlingTime: 'string',
          dimension: type({
            height: 'number.integer >= -2147483648 & number.integer <= 2147483647',
            length: 'number.integer >= -2147483648 & number.integer <= 2147483647',
            weight: 'number.integer >= -2147483648 & number.integer <= 2147483647',
            width: 'number.integer >= -2147483648 & number.integer <= 2147483647',
          }),
          groupItemId: 'string | null',
          id: 'string',
          kitItem: type('string[]').describe(''),
          price: 'number.integer >= -2147483648 & number.integer <= 2147483647',
          quantity: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        }),
      )
        .array()
        .describe(''),
      price: 'number.integer >= -2147483648 & number.integer <= 2147483647',
      quantity: 'number.integer >= -2147483648 & number.integer <= 2147483647',
    }),
  )
    .array()
    .describe(''),
  location: type({ country: 'string', point: type('number[]').describe(''), zipCode: 'string' }),
  salesChannel: 'string',
})

export type CalculateSLARequestSchema = typeof CalculateSLARequestSchema.infer

export const CountrySchema = type({ acronym: 'string', name: 'string' })

export type CountrySchema = typeof CountrySchema.infer

export const CreateReservationSchema = type({
  AuthorizedDateUtc: 'string',
  CanceledDateUtc: 'string',
  ConfirmedDateUtc: 'string',
  Errors: type('string[]').describe(''),
  IsSucess: 'boolean',
  LastUpdateDateUtc: 'string',
  LockId: 'string',
  MaximumConfirmationDateUtc: 'string',
  PickupPointItemOptions: 'string | null',
  ReservationDateUtc: 'string',
  SalesChannel: 'string',
  SlaRequest: type(
    type({
      deliveryWindows: 'string | null',
      dockId: 'string',
      dockTime: 'string',
      freightTableId: 'string',
      freightTableName: 'string',
      item: type({
        additionalHandlingTime: 'string',
        dimension: type({
          height: 'number',
          length: 'number',
          maxSumDimension: 'number',
          weight: 'number',
          width: 'number',
        }),
        groupItemId: 'string | null',
        id: 'string',
        kitItem: type('string[]').describe(''),
        modal: 'string | null',
        price: 'number',
        quantity: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        unlimitedQuantity: 'boolean',
      }),
      listPrice: 'number',
      location: type({
        country: 'string',
        deliveryPointId: 'string | null',
        inStore: type({ IsCheckedIn: 'boolean', StoreId: 'string' }),
        point: 'string | null',
        zipCode: 'string',
      }),
      pickupStoreInfo: 'string | null',
      promotionalPrice: 'number',
      slaType: 'string',
      slaTypeName: 'string',
      timeToDockPlusDockTime: 'string',
      totalTime: 'string',
      transitTime: 'string',
      wareHouseId: 'string',
      wmsEndPoint: 'string',
    }),
  )
    .array()
    .describe(''),
  Status: 'number.integer >= -2147483648 & number.integer <= 2147483647',
})

export type CreateReservationSchema = typeof CreateReservationSchema.infer

export const CreateReservationRequestSchema = type({
  autorizationExpirationTTL: 'string',
  deliveryItemOptions: type(
    type({
      aditionalTimeBlockedDays: 'string',
      deliveryWindows: type('string[]').describe(''),
      dockId: 'string',
      dockTime: 'string',
      item: type({
        additionalHandlingTime: 'string',
        dimension: type({
          height: 'number.integer >= -2147483648 & number.integer <= 2147483647',
          length: 'number.integer >= -2147483648 & number.integer <= 2147483647',
          weight: 'number.integer >= -2147483648 & number.integer <= 2147483647',
          width: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        }),
        groupItemId: 'string | null',
        id: 'string',
        kitItem: type('string[]').describe(''),
        price: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        quantity: 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
      listPrice: 'number',
      location: type({
        country: 'string',
        inStore: type({ IsCheckedIn: 'boolean', StoreId: 'string | null' }),
        zipCode: 'string',
      }),
      promotionalPrice: 'number',
      slaType: 'string',
      slaTypeName: 'string',
      timeToDockPlusDockTime: 'string',
      totalTime: 'string',
      transitTime: 'string',
      wareHouseId: 'string | null',
    }),
  )
    .array()
    .describe(''),
  lockId: 'string | null',
  salesChannel: 'string',
})

export type CreateReservationRequestSchema = typeof CreateReservationRequestSchema.infer

export const CreateUpdateSchema = type({
  address: type({
    city: 'string',
    complement: 'string',
    country: type({ acronym: 'string', name: 'string' }),
    location: type({ latitude: 'number', longitude: 'number' }),
    neighborhood: 'string',
    number: 'string',
    postalCode: 'string',
    reference: 'string | null',
    state: 'string',
    street: 'string',
  }),
  businessHours: type(
    type({
      closingTime: 'string',
      dayOfWeek: 'number.integer >= -2147483648 & number.integer <= 2147483647',
      openingTime: 'string',
    }),
  )
    .array()
    .describe(''),
  description: 'string',
  formatted_address: 'string',
  id: 'string',
  instructions: 'string',
  isActive: 'boolean',
  name: 'string',
  pickupHolidays: type('string[]').describe(''),
  tagsLabel: type('string[]').describe(''),
})

export type CreateUpdateSchema = typeof CreateUpdateSchema.infer

export const CreateUpdateCarrierDeliveryWindowsRequestSchema = type({
  carrierSchedule: type('string[]').describe(''),
  dayOfWeekForDelivery: type(
    type({
      dayOfWeek: type('number.integer').describe(
        'Day of the week, from `0` (sunday) to `6` (saturday).',
      ),
      deliveryRanges: type(
        type({
          'deliveryCapacity?': type(
            type({
              capacityType: type('string').describe(
                'Defines how the delivery capacity is measured for this reservation window, by maximum number of orders (`"ORDERS_QUANTITY"`) or SKUs (`"SKUS_QUANTITY"`).',
              ),
              maxValue: type('number').describe(
                'Maximum number of orders or SKUs that the store is capable of fulfilling.',
              ),
            }),
          )
            .array()
            .describe(
              'Sets maximum delivery capacity for a given reservation window for scheduled delivery.',
            ),
          endTime: type('string').describe('End time for day of the week.'),
          listPrice: type('number').describe('List price for day of the week.'),
          startTime: type('string').describe('Start time for day of the week.'),
        }),
      )
        .array()
        .describe('Reservation windows for scheduled delivery.'),
    }),
  )
    .array()
    .describe(
      'Select the chosen days for delivery. Values for each day of the week are: 0 = sunday, 1 = monday, 2 = tuesday, 3 = wednesday, 4 = thursday, 5 = friday, 6 = saturday. Make sure to add the available hours for the chosen days, following the example.',
    ),
  deliveryOnWeekends: 'boolean',
  factorCubicWeight: 'string | null',
  id: 'string',
  maxDimension: type({
    height: 'string | null',
    length: 'string | null',
    maxSumDimension: 'string | null',
  }),
  maxRangeDelivery: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  minimunCubicWeight: 'string | null',
  modals: type('string[]').describe(''),
  name: 'string',
  numberOfItemsPerShipment: 'string | null',
  onlyItemsWithDefinedModal: 'boolean',
  scheduledDelivery: 'boolean',
  slaType: 'string',
})

export type CreateUpdateCarrierDeliveryWindowsRequestSchema =
  typeof CreateUpdateCarrierDeliveryWindowsRequestSchema.infer

export const CreateUpdateCarrierRequestSchema = type({
  carrierSchedule: type('string[]').describe(''),
  dayOfWeekBlockeds: type('string[]').describe(''),
  dayOfWeekForDelivery: type(
    type(
      type({
        dayOfWeek: type('number.integer').describe(
          'Day of the week, from `0` (sunday) to `6` (saturday).',
        ),
        deliveryRanges: type(
          type({
            'deliveryCapacity?': type(
              type({
                capacityType: type('string').describe(
                  'Defines how the delivery capacity is measured for this reservation window, by maximum number of orders (`"ORDERS_QUANTITY"`) or SKUs (`"SKUS_QUANTITY"`).',
                ),
                maxValue: type('number').describe(
                  'Maximum number of orders or SKUs that the store is capable of fulfilling.',
                ),
              }),
            )
              .array()
              .describe(
                'Sets maximum delivery capacity for a given reservation window for scheduled delivery.',
              ),
            endTime: type('string').describe('End time for day of the week.'),
            listPrice: type('number').describe('List price for day of the week.'),
            startTime: type('string').describe('Start time for day of the week.'),
          }),
        )
          .array()
          .describe('Reservation windows for scheduled delivery.'),
      }),
    ).array(),
  )
    .or('null')
    .describe(
      'Select the chosen days for delivery. Values for each day of the week are: 0 = sunday, 1 = monday, 2 = tuesday, 3 = wednesday, 4 = thursday, 5 = friday, 6 = saturday. Make sure to add the available hours for the chosen days, following the example.',
    ),
  deliveryOnWeekends: 'boolean',
  exclusiveToDeliveryPoints: 'boolean',
  factorCubicWeight: 'string | null',
  freightTableProcessStatus: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  freightTableValueError: 'string | null',
  freightValue: type('string[]').describe(''),
  id: 'string',
  isPolygon: 'boolean',
  maxDimension: type({
    height: 'number.integer >= -2147483648 & number.integer <= 2147483647',
    length: 'number.integer >= -2147483648 & number.integer <= 2147483647',
    maxSumDimension: 'number.integer >= -2147483648 & number.integer <= 2147483647',
    weight: 'number.integer >= -2147483648 & number.integer <= 2147483647',
    width: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  }),
  maxRangeDelivery: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  minimunCubicWeight: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  modals: type('string[]').describe(''),
  name: 'string',
  numberOfItemsPerShipment: 'string | null',
  onlyItemsWithDefinedModal: 'boolean',
  scheduledDelivery: 'boolean',
  slaType: 'string',
})

export type CreateUpdateCarrierRequestSchema = typeof CreateUpdateCarrierRequestSchema.infer

export const CreateUpdateDockRequestSchema = type({
  address: type({
    city: 'string',
    complement: 'string',
    coordinates: 'number[][]',
    country: type({ acronym: 'string', name: 'string' }),
    neighborhood: 'string',
    number: 'string',
    postalCode: 'string',
    state: 'string',
    street: 'string',
  }),
  dockTimeFake: 'string',
  freightTableIds: type('string[]').describe(''),
  id: 'string',
  name: 'string',
  pickupStoreInfo: type({
    additionalInfo: 'string | null',
    address: type({
      city: 'string',
      complement: 'string',
      coordinates: 'string | null',
      country: type({ acronym: 'string', name: 'string' }),
      neighborhood: 'string',
      number: 'string',
      postalCode: 'string',
      state: 'string',
      street: 'string',
    }),
    dockId: 'string | null',
    friendlyName: 'string | null',
    isPickupStore: 'boolean',
    storeId: 'string | null',
  }),
  priority: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  salesChannel: 'string | null',
  salesChannels: type('string[]').describe(''),
  timeFakeOverhead: 'string',
  wmsEndPoint: 'string',
})

export type CreateUpdateDockRequestSchema = typeof CreateUpdateDockRequestSchema.infer

export const CreateUpdateFreightValuesRequestSchema = type({
  absoluteMoneyCost: 'string',
  country: 'string',
  maxVolume: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  operationType: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  polygon: 'string',
  pricePercent: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  pricePercentByWeight: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  timeCost: 'string',
  weightEnd: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  weightStart: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  zipCodeEnd: 'string',
  zipCodeStart: 'string',
})

export type CreateUpdateFreightValuesRequestSchema =
  typeof CreateUpdateFreightValuesRequestSchema.infer

export const CreateUpdateHolidayRequestSchema = type({ name: 'string', startDate: 'string' })

export type CreateUpdateHolidayRequestSchema = typeof CreateUpdateHolidayRequestSchema.infer

export const CreateUpdatePolygonRequestSchema = type({
  geoShape: type({ coordinates: 'number[][]' }),
  name: 'string',
})

export type CreateUpdatePolygonRequestSchema = typeof CreateUpdatePolygonRequestSchema.infer

export const CreateUpdateRequestSchema = type({
  address: type({
    city: 'string',
    complement: 'string',
    country: type({ acronym: 'string', name: 'string' }),
    location: type({ latitude: 'number', longitude: 'number' }),
    neighborhood: 'string',
    number: 'string',
    postalCode: 'string',
    reference: 'string | null',
    state: 'string',
    street: 'string',
  }),
  businessHours: type(
    type({
      closingTime: 'string',
      dayOfWeek: 'number.integer >= -2147483648 & number.integer <= 2147483647',
      openingTime: 'string',
    }),
  )
    .array()
    .describe(''),
  description: 'string',
  formatted_address: 'string',
  id: 'string',
  instructions: 'string',
  isActive: 'boolean',
  name: 'string',
  tagsLabel: type('string[]').describe(''),
})

export type CreateUpdateRequestSchema = typeof CreateUpdateRequestSchema.infer

export const CreateUpdateWarehouseRequestSchema = type({
  id: 'string',
  name: 'string',
  warehouseDocks: type(
    type({
      cost: 'string',
      costToDisplay: 'string',
      dockId: 'string',
      name: 'string',
      time: 'string',
      translateDays: 'string',
    }),
  )
    .array()
    .describe(''),
})

export type CreateUpdateWarehouseRequestSchema = typeof CreateUpdateWarehouseRequestSchema.infer

export const DayOfWeekForDeliverySchema = type({
  dayOfWeek: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  deliveryRanges: type(
    type({
      endTime: 'string',
      listPrice: 'number.integer >= -2147483648 & number.integer <= 2147483647',
      startTime: 'string',
    }),
  )
    .array()
    .describe(''),
})

export type DayOfWeekForDeliverySchema = typeof DayOfWeekForDeliverySchema.infer

export const DayOfWeekForDelivery1Schema = type({
  dayOfWeek: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  deliveryRanges: type(type({ endTime: 'string', listPrice: 'number', startTime: 'string' }))
    .array()
    .describe(''),
})

export type DayOfWeekForDelivery1Schema = typeof DayOfWeekForDelivery1Schema.infer

export const DeliveryItemOptionSchema = type({
  aditionalTimeBlockedDays: 'string',
  deliveryWindows: type('string[]').describe(''),
  dockId: 'string',
  dockTime: 'string',
  item: type({
    additionalHandlingTime: 'string',
    dimension: type({
      height: 'number.integer >= -2147483648 & number.integer <= 2147483647',
      length: 'number.integer >= -2147483648 & number.integer <= 2147483647',
      weight: 'number.integer >= -2147483648 & number.integer <= 2147483647',
      width: 'number.integer >= -2147483648 & number.integer <= 2147483647',
    }),
    groupItemId: 'string | null',
    id: 'string',
    kitItem: type('string[]').describe(''),
    price: 'number.integer >= -2147483648 & number.integer <= 2147483647',
    quantity: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  }),
  listPrice: 'number',
  location: type({
    country: 'string',
    inStore: type({ IsCheckedIn: 'boolean', StoreId: 'string | null' }),
    zipCode: 'string',
  }),
  promotionalPrice: 'number',
  slaType: 'string',
  slaTypeName: 'string',
  timeToDockPlusDockTime: 'string',
  totalTime: 'string',
  transitTime: 'string',
  wareHouseId: 'string | null',
})

export type DeliveryItemOptionSchema = typeof DeliveryItemOptionSchema.infer

export const DeliveryRangeSchema = type({
  endTime: 'string',
  listPrice: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  startTime: 'string',
})

export type DeliveryRangeSchema = typeof DeliveryRangeSchema.infer

export const DeliveryRange1Schema = type({
  endTime: 'string',
  listPrice: 'number',
  startTime: 'string',
})

export type DeliveryRange1Schema = typeof DeliveryRange1Schema.infer

export const DeliveryWindowSchema = type({
  'endDateUtc?': 'string',
  'listPrice?': 'number',
  'startDateUtc?': 'string',
})

export type DeliveryWindowSchema = typeof DeliveryWindowSchema.infer

export const DimensionSchema = type({
  height: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  length: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  weight: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  width: 'number.integer >= -2147483648 & number.integer <= 2147483647',
})

export type DimensionSchema = typeof DimensionSchema.infer

export const Dimension1Schema = type({
  height: 'number',
  length: 'number',
  maxSumDimension: 'number',
  weight: 'number',
  width: 'number',
})

export type Dimension1Schema = typeof Dimension1Schema.infer

export const ErrorSchema = type({ code: 'string', message: 'string' })

export type ErrorSchema = typeof ErrorSchema.infer

export const ErrorbytoomanyactivereservationsSchema = type({
  error: type({ code: 'string', message: 'string' }),
})

export type ErrorbytoomanyactivereservationsSchema =
  typeof ErrorbytoomanyactivereservationsSchema.infer

export const GeoShapeSchema = type({ coordinates: 'number[][]' })

export type GeoShapeSchema = typeof GeoShapeSchema.infer

export const GetByIdSchema = type({
  address: type({
    city: 'string',
    complement: 'string',
    country: type({ acronym: 'string', name: 'string' }),
    location: type({ latitude: 'number', longitude: 'number' }),
    neighborhood: 'string',
    number: 'string',
    postalCode: 'string',
    state: 'string',
    street: 'string',
  }),
  businessHours: type(
    type({
      closingTime: 'string',
      dayOfWeek: 'number.integer >= -2147483648 & number.integer <= 2147483647',
      openingTime: 'string',
    }),
  )
    .array()
    .describe(''),
  description: 'string',
  formatted_address: 'string',
  id: 'string',
  instructions: 'string',
  isActive: 'boolean',
  name: 'string',
  warehouseId: 'string | null',
})

export type GetByIdSchema = typeof GetByIdSchema.infer

export const InStoreSchema = type({ IsCheckedIn: 'boolean', StoreId: 'string | null' })

export type InStoreSchema = typeof InStoreSchema.infer

export const InStore1Schema = type({ IsCheckedIn: 'boolean', StoreId: 'string' })

export type InStore1Schema = typeof InStore1Schema.infer

export const ItemSchema = type({
  additionalHandlingTime: 'string',
  dimension: type({
    height: 'number.integer >= -2147483648 & number.integer <= 2147483647',
    length: 'number.integer >= -2147483648 & number.integer <= 2147483647',
    weight: 'number.integer >= -2147483648 & number.integer <= 2147483647',
    width: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  }),
  groupItemId: 'string | null',
  id: 'string',
  kitItem: type('string[]').describe(''),
  price: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  quantity: 'number.integer >= -2147483648 & number.integer <= 2147483647',
})

export type ItemSchema = typeof ItemSchema.infer

export const Item1Schema = type({
  additionalHandlingTime: 'string',
  dimension: type({
    height: 'number',
    length: 'number',
    maxSumDimension: 'number',
    weight: 'number',
    width: 'number',
  }),
  groupItemId: 'string | null',
  id: 'string',
  kitItem: type('string[]').describe(''),
  modal: 'string | null',
  price: 'number',
  quantity: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  unlimitedQuantity: 'boolean',
})

export type Item1Schema = typeof Item1Schema.infer

export const Item3Schema = type({
  additionalHandlingTime: 'string',
  dimension: type({
    height: 'number.integer >= -2147483648 & number.integer <= 2147483647',
    length: 'number.integer >= -2147483648 & number.integer <= 2147483647',
    weight: 'number.integer >= -2147483648 & number.integer <= 2147483647',
    width: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  }),
  groupItemId: 'string | null',
  id: 'string',
  kitItem: type(
    type({
      additionalHandlingTime: 'string',
      dimension: type({
        height: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        length: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        weight: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        width: 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
      groupItemId: 'string | null',
      id: 'string',
      kitItem: type('string[]').describe(''),
      price: 'number.integer >= -2147483648 & number.integer <= 2147483647',
      quantity: 'number.integer >= -2147483648 & number.integer <= 2147483647',
    }),
  )
    .array()
    .describe(''),
  price: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  quantity: 'number.integer >= -2147483648 & number.integer <= 2147483647',
})

export type Item3Schema = typeof Item3Schema.infer

export const KitItemSchema = type({
  additionalHandlingTime: 'string',
  dimension: type({
    height: 'number.integer >= -2147483648 & number.integer <= 2147483647',
    length: 'number.integer >= -2147483648 & number.integer <= 2147483647',
    weight: 'number.integer >= -2147483648 & number.integer <= 2147483647',
    width: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  }),
  groupItemId: 'string | null',
  id: 'string',
  kitItem: type('string[]').describe(''),
  price: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  quantity: 'number.integer >= -2147483648 & number.integer <= 2147483647',
})

export type KitItemSchema = typeof KitItemSchema.infer

export const ListAllAarehousesSchema = type({
  id: 'string',
  name: 'string',
  warehouseDocks: type(type({ cost: 'number', dockId: 'string', time: 'string' }))
    .array()
    .describe(''),
})

export type ListAllAarehousesSchema = typeof ListAllAarehousesSchema.infer

export const ListAllDocksSchema = type({
  dockTimeFake: 'string',
  freightTableIds: type('string[]').describe(''),
  id: 'string',
  name: 'string',
  pickupStoreInfo: type({
    additionalInfo: 'string | null',
    address: 'string | null',
    dockId: 'string | null',
    friendlyName: 'string | null',
    isPickupStore: 'boolean',
    storeId: 'string | null',
  }),
  priority: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  salesChannel: 'string | null',
  salesChannels: type('string[]').describe(''),
  timeFakeOverhead: 'string',
  wmsEndPoint: 'string',
})

export type ListAllDocksSchema = typeof ListAllDocksSchema.infer

export const ListFreightValuesSchema = type({
  absoluteMoneyCost: 'number',
  country: 'string',
  maxVolume: 'number',
  minimumValueInsurance: 'number',
  operationType: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  polygon: 'string',
  pricePercent: 'number',
  pricePercentByWeight: 'number',
  restrictedFreights: type('string[]').describe(''),
  timeCost: 'string',
  weightEnd: 'number',
  weightStart: 'number',
  zipCodeEnd: 'string',
  zipCodeStart: 'string',
})

export type ListFreightValuesSchema = typeof ListFreightValuesSchema.infer

export const ListInventoryBySKUSchema = type({
  balance: type(
    type({
      hasUnlimitedQuantity: 'boolean',
      reservedQuantity: 'number.integer >= -2147483648 & number.integer <= 2147483647',
      totalQuantity: 'number.integer >= -2147483648 & number.integer <= 2147483647',
      warehouseId: 'string',
      warehouseName: 'string',
    }),
  )
    .array()
    .describe(''),
  skuId: 'string',
})

export type ListInventoryBySKUSchema = typeof ListInventoryBySKUSchema.infer

export const ListReservationByWarehouseAndSKUSchema = type({
  aditionalTimeBlockedDays: 'string',
  availabilityQuantity: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  carrierSchedule: type('string[]').describe(''),
  coordinates: 'string | null',
  deliveryOnWeekends: 'boolean',
  deliveryWindows: type(
    type({ 'endDateUtc?': 'string', 'listPrice?': 'number', 'startDateUtc?': 'string' }),
  )
    .array()
    .describe(''),
  dockId: 'string',
  dockTime: 'string',
  freightTableId: 'string',
  freightTableName: 'string',
  itemId: 'string',
  listPrice: 'number',
  location: type({
    country: 'string',
    deliveryPointId: 'string | null',
    inStore: type({ IsCheckedIn: 'boolean', StoreId: 'string' }),
    point: 'string | null',
    zipCode: 'string',
  }),
  pickupStoreInfo: 'string | null',
  quantity: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  restrictedFreight: 'string | null',
  salesChannel: 'string',
  slaType: 'string',
  slaTypeName: 'string',
  timeToDockPlusDockTime: 'string',
  totalTime: 'string',
  transitTime: 'string',
  wareHouseId: 'string',
})

export type ListReservationByWarehouseAndSKUSchema =
  typeof ListReservationByWarehouseAndSKUSchema.infer

export const LocationSchema = type({
  country: 'string',
  inStore: type({ IsCheckedIn: 'boolean', StoreId: 'string | null' }),
  zipCode: 'string',
})

export type LocationSchema = typeof LocationSchema.infer

export const Location1Schema = type({
  country: 'string',
  deliveryPointId: 'string | null',
  inStore: type({ IsCheckedIn: 'boolean', StoreId: 'string' }),
  point: 'string | null',
  zipCode: 'string',
})

export type Location1Schema = typeof Location1Schema.infer

export const Location3Schema = type({
  country: 'string',
  point: type('number[]').describe(''),
  zipCode: 'string',
})

export type Location3Schema = typeof Location3Schema.infer

export const Location5Schema = type({ latitude: 'number', longitude: 'number' })

export type Location5Schema = typeof Location5Schema.infer

export const MaxDimensionSchema = type({
  height: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  length: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  maxSumDimension: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  weight: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  width: 'number.integer >= -2147483648 & number.integer <= 2147483647',
})

export type MaxDimensionSchema = typeof MaxDimensionSchema.infer

export const MaxDimension1Schema = type({
  height: 'string | null',
  length: 'string | null',
  maxSumDimension: 'string | null',
})

export type MaxDimension1Schema = typeof MaxDimension1Schema.infer

export const MaxDimension2Schema = type({
  height: 'number',
  length: 'number',
  maxSumDimension: 'number',
  weight: 'number',
  width: 'number',
})

export type MaxDimension2Schema = typeof MaxDimension2Schema.infer

export const PickupStoreInfoSchema = type({
  additionalInfo: 'string | null',
  address: type({
    city: 'string',
    complement: 'string',
    coordinates: 'string | null',
    country: type({ acronym: 'string', name: 'string' }),
    neighborhood: 'string',
    number: 'string',
    postalCode: 'string',
    state: 'string',
    street: 'string',
  }),
  dockId: 'string | null',
  friendlyName: 'string | null',
  isPickupStore: 'boolean',
  storeId: 'string | null',
})

export type PickupStoreInfoSchema = typeof PickupStoreInfoSchema.infer

export const PickupStoreInfo1Schema = type({
  additionalInfo: 'string | null',
  address: 'string | null',
  dockId: 'string | null',
  friendlyName: 'string | null',
  isPickupStore: 'boolean',
  storeId: 'string | null',
})

export type PickupStoreInfo1Schema = typeof PickupStoreInfo1Schema.infer

export const SlaRequestSchema = type({
  deliveryWindows: 'string | null',
  dockId: 'string',
  dockTime: 'string',
  freightTableId: 'string',
  freightTableName: 'string',
  item: type({
    additionalHandlingTime: 'string',
    dimension: type({
      height: 'number',
      length: 'number',
      maxSumDimension: 'number',
      weight: 'number',
      width: 'number',
    }),
    groupItemId: 'string | null',
    id: 'string',
    kitItem: type('string[]').describe(''),
    modal: 'string | null',
    price: 'number',
    quantity: 'number.integer >= -2147483648 & number.integer <= 2147483647',
    unlimitedQuantity: 'boolean',
  }),
  listPrice: 'number',
  location: type({
    country: 'string',
    deliveryPointId: 'string | null',
    inStore: type({ IsCheckedIn: 'boolean', StoreId: 'string' }),
    point: 'string | null',
    zipCode: 'string',
  }),
  pickupStoreInfo: 'string | null',
  promotionalPrice: 'number',
  slaType: 'string',
  slaTypeName: 'string',
  timeToDockPlusDockTime: 'string',
  totalTime: 'string',
  transitTime: 'string',
  wareHouseId: 'string',
  wmsEndPoint: 'string',
})

export type SlaRequestSchema = typeof SlaRequestSchema.infer

export const SuccessSchema = type({
  availableQuantity: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  dispatchedReservationsQuantity: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  isUnlimitedQuantity: 'boolean',
  quantity: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  skuId: 'string',
  totalReservedQuantity: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  warehouseId: 'string',
})

export type SuccessSchema = typeof SuccessSchema.infer

export const UpdateInventoryBySkuandWarehouseRequestSchema = type({
  dateUtcOnBalanceSystem: 'string | null',
  quantity: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  unlimitedQuantity: 'boolean',
})

export type UpdateInventoryBySkuandWarehouseRequestSchema =
  typeof UpdateInventoryBySkuandWarehouseRequestSchema.infer

export const WarehouseDockSchema = type({
  cost: 'string',
  costToDisplay: 'string',
  dockId: 'string',
  name: 'string',
  time: 'string',
  translateDays: 'string',
})

export type WarehouseDockSchema = typeof WarehouseDockSchema.infer

export const WarehouseDock1Schema = type({ cost: 'number', dockId: 'string', time: 'string' })

export type WarehouseDock1Schema = typeof WarehouseDock1Schema.infer

export const AllcarrierSchema = type({
  carrierSchedule: type('string[]').describe(''),
  dayOfWeekBlockeds: type('string[]').describe(''),
  dayOfWeekForDelivery: type(
    type(
      type({
        dayOfWeek: type('number.integer').describe(
          'Day of the week, from `0` (sunday) to `6` (saturday).',
        ),
        deliveryRanges: type(
          type({
            'deliveryCapacity?': type(
              type({
                capacityType: type('string').describe(
                  'Defines how the delivery capacity is measured for this reservation window, by maximum number of orders (`"ORDERS_QUANTITY"`) or SKUs (`"SKUS_QUANTITY"`).',
                ),
                maxValue: type('number').describe(
                  'Maximum number of orders or SKUs that the store is capable of fulfilling.',
                ),
              }),
            )
              .array()
              .describe(
                'Sets maximum delivery capacity for a given reservation window for scheduled delivery.',
              ),
            endTime: type('string').describe('End time for day of the week.'),
            listPrice: type('number').describe('List price for day of the week.'),
            startTime: type('string').describe('Start time for day of the week.'),
          }),
        )
          .array()
          .describe('Reservation windows for scheduled delivery.'),
      }),
    ).array(),
  )
    .or('null')
    .describe(
      'Select the chosen days for delivery. Values for each day of the week are: 0 = sunday, 1 = monday, 2 = tuesday, 3 = wednesday, 4 = thursday, 5 = friday, 6 = saturday. Make sure to add the available hours for the chosen days, following the example.',
    ),
  deliveryOnWeekends: 'boolean',
  exclusiveToDeliveryPoints: 'boolean',
  factorCubicWeight: 'number | null',
  freightTableProcessStatus: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  freightTableValueError: 'string | null',
  freightValue: type('string[]').describe(''),
  id: 'string',
  isPolygon: 'boolean',
  maxDimension: type({
    height: 'number',
    length: 'number',
    maxSumDimension: 'number',
    weight: 'number',
    width: 'number',
  }),
  maxRangeDelivery: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  minimunCubicWeight: 'number',
  modals: type('string[]').describe(''),
  name: 'string',
  numberOfItemsPerShipment: 'string | null',
  onlyItemsWithDefinedModal: 'boolean',
  scheduledDelivery: 'boolean',
  slaType: 'string',
})

export type AllcarrierSchema = typeof AllcarrierSchema.infer

export const CarrierbyidSchema = type({
  carrierSchedule: type('string[]').describe(''),
  dayOfWeekBlockeds: type('string[]').describe(''),
  dayOfWeekForDelivery: type(
    type(
      type({
        dayOfWeek: type('number.integer').describe(
          'Day of the week, from `0` (sunday) to `6` (saturday).',
        ),
        deliveryRanges: type(
          type({
            'deliveryCapacity?': type(
              type({
                capacityType: type('string').describe(
                  'Defines how the delivery capacity is measured for this reservation window, by maximum number of orders (`"ORDERS_QUANTITY"`) or SKUs (`"SKUS_QUANTITY"`).',
                ),
                maxValue: type('number').describe(
                  'Maximum number of orders or SKUs that the store is capable of fulfilling.',
                ),
              }),
            )
              .array()
              .describe(
                'Sets maximum delivery capacity for a given reservation window for scheduled delivery.',
              ),
            endTime: type('string').describe('End time for day of the week.'),
            listPrice: type('number').describe('List price for day of the week.'),
            startTime: type('string').describe('Start time for day of the week.'),
          }),
        )
          .array()
          .describe('Reservation windows for scheduled delivery.'),
      }),
    ).array(),
  )
    .or('null')
    .describe(
      'Select the chosen days for delivery. Values for each day of the week are: 0 = sunday, 1 = monday, 2 = tuesday, 3 = wednesday, 4 = thursday, 5 = friday, 6 = saturday. Make sure to add the available hours for the chosen days, following the example.',
    ),
  deliveryOnWeekends: 'boolean',
  exclusiveToDeliveryPoints: 'boolean',
  factorCubicWeight: 'number',
  freightTableProcessStatus: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  freightTableValueError: 'string | null',
  freightValue: type('string[]').describe(''),
  id: 'string',
  isPolygon: 'boolean',
  maxDimension: type({
    height: 'number',
    length: 'number',
    maxSumDimension: 'number',
    weight: 'number',
    width: 'number',
  }),
  maxRangeDelivery: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  minimunCubicWeight: 'number',
  modals: type('string[]').describe(''),
  name: 'string',
  numberOfItemsPerShipment: 'string | null',
  onlyItemsWithDefinedModal: 'boolean',
  scheduledDelivery: 'boolean',
  slaType: 'string',
})

export type CarrierbyidSchema = typeof CarrierbyidSchema.infer
