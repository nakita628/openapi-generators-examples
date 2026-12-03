import { os } from '@orpc/server'
import { type } from 'arktype'

export const getApiLogisticsCapacityResourcesCarrierCapacityTypeShippingPolicyIdTimeFrames = os
  .route({
    method: 'GET',
    path: '/api/logistics-capacity/resources/carrier@{capacityType}@{shippingPolicyId}/time-frames',
    tags: ['Scheduled Delivery'],
    summary: 'Search capacity reservations in time range',
    description:
      'Get information on all capacity reservations made to scheduled delivery windows in a given time range.\n\r\n\r> Note that, while most of our API endpoints return time fields in UTC, this endpoint returns time adjusted to the configured time zone of the account.\n\r\n\r> Note that the combined string `carrier@{capacityType}@{shippingPolicyId}` can be referred to as a "resource" in the API\'s messages.',
  })
  .input(
    type({
      capacityType: type('string'),
      shippingPolicyId: type('string'),
      rangeStart: type('string'),
      rangeEnd: type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiLogisticsCapacityResourcesCarrierCapacityTypeShippingPolicyIdTimeFramesWindowDayFWindowStartTimeTWindowEndTime =
  os
    .route({
      method: 'GET',
      path: '/api/logistics-capacity/resources/carrier@{capacityType}@{shippingPolicyId}/time-frames/{windowDay}F{windowStartTime}T{windowEndTime}',
      tags: ['Scheduled Delivery'],
      summary: 'Get capacity reservation usage by window',
      description:
        'Retrieves capacity usage of a specific scheduled delivery reservation window.\n\r\n\r> Note that, while most of our API endpoints return time fields in UTC, this endpoint returns time adjusted to the configured time zone of the account.\n\r\n\r> Note that the combined string `carrier@{capacityType}@{shippingPolicyId}` can be referred to as a "resource" in the API\'s messages.',
    })
    .input(
      type({
        capacityType: type('string'),
        shippingPolicyId: type('string'),
        windowDay: type('string'),
        windowStartTime: type('string'),
        windowEndTime: type('string'),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiLogisticsPvtConfigurationCarriersCarrierIdAdddayofweekblocked = os
  .route({
    method: 'POST',
    path: '/api/logistics/pvt/configuration/carriers/{carrierId}/adddayofweekblocked',
    tags: ['Scheduled Delivery'],
    summary: 'Add blocked delivery windows',
    description:
      "Adds blocked delivery windows for your store's shipping policies.\n\r\n\r> Note that, while most of our API endpoints return time fields in UTC, this endpoint returns time adjusted to the configured time zone of the account.",
  })
  .input(type({ carrierId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiLogisticsPvtConfigurationCarriersCarrierIdGetdayofweekblocked = os
  .route({
    method: 'GET',
    path: '/api/logistics/pvt/configuration/carriers/{carrierId}/getdayofweekblocked',
    tags: ['Scheduled Delivery'],
    summary: 'Retrieve blocked delivery windows',
    description:
      "Lists all blocked delivery windows of your store's shipping policies, searching by carrier ID.\n\r\n\r> Note that, while most of our API endpoints return time fields in UTC, this endpoint returns **Scheduled Delivery** related time fields adjusted to the configured time zone of the account.",
  })
  .input(type({ carrierId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiLogisticsPvtConfigurationCarriersCarrierIdRemovedayofweekblocked = os
  .route({
    method: 'POST',
    path: '/api/logistics/pvt/configuration/carriers/{carrierId}/removedayofweekblocked',
    tags: ['Scheduled Delivery'],
    summary: 'Remove blocked delivery windows',
    description:
      "Removes the blocked delivery windows set to your store's shipping policies.\n\r\n\r> Note that, while most of our API endpoints return time fields in UTC, this endpoint returns time adjusted to the configured time zone of the account.",
  })
  .input(type({ carrierId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiLogisticsPvtConfigurationDocks = os
  .route({
    method: 'GET',
    path: '/api/logistics/pvt/configuration/docks',
    tags: ['Docks'],
    summary: 'List all  docks',
    description: 'Informs a list of all docks.',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiLogisticsPvtConfigurationDocks = os
  .route({
    method: 'POST',
    path: '/api/logistics/pvt/configuration/docks',
    tags: ['Docks'],
    summary: 'Create/update dock',
    description: 'Creates or updates docks to be used in your logistic operation.',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiLogisticsPvtConfigurationDocksDockId = os
  .route({
    method: 'GET',
    path: '/api/logistics/pvt/configuration/docks/{dockId}',
    tags: ['Docks'],
    summary: 'List dock by ID',
    description: "Informs a given dock's information, searching by dock ID.",
  })
  .input(type({ dockId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiLogisticsPvtConfigurationDocksDockId = os
  .route({
    method: 'DELETE',
    path: '/api/logistics/pvt/configuration/docks/{dockId}',
    tags: ['Docks'],
    summary: 'Delete dock',
    description: 'Deletes dock by dock ID.',
  })
  .input(type({ dockId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiLogisticsPvtConfigurationDocksDockIdActivation = os
  .route({
    method: 'POST',
    path: '/api/logistics/pvt/configuration/docks/{dockId}/activation',
    tags: ['Docks'],
    summary: 'Activate dock',
    description: 'Activates dock through dock ID.',
  })
  .input(type({ dockId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiLogisticsPvtConfigurationDocksDockIdDeactivation = os
  .route({
    method: 'POST',
    path: '/api/logistics/pvt/configuration/docks/{dockId}/deactivation',
    tags: ['Docks'],
    summary: 'Deactivate dock',
    description: 'Deactivate dock by dock ID',
  })
  .input(type({ dockId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiLogisticsPvtConfigurationFreightsCarrierIdValuesUpdate = os
  .route({
    method: 'POST',
    path: '/api/logistics/pvt/configuration/freights/{carrierId}/values/update',
    tags: ['Freight Values'],
    summary: 'Create/update freight values',
    description:
      "Creates or updates the freight values of your store's carriers. Learn more in [Shipping rate template](https://help.vtex.com/en/tutorial/planilha-de-frete--tutorials_127#).",
  })
  .input(type({ carrierId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiLogisticsPvtConfigurationFreightsCarrierIdCepValues = os
  .route({
    method: 'GET',
    path: '/api/logistics/pvt/configuration/freights/{carrierId}/{cep}/values',
    tags: ['Freight Values'],
    summary: 'List freight values',
    description:
      "Lists freight values apointed to your store's carriers, searching by carrier ID and postal code (`cep`).",
  })
  .input(type({ carrierId: type('string'), cep: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiLogisticsPvtConfigurationGeoshape = os
  .route({
    method: 'GET',
    path: '/api/logistics/pvt/configuration/geoshape',
    tags: ['Polygons'],
    summary: 'List paged polygons',
    description: 'Lists stored polygons.',
  })
  .input(type({ page: type('string'), perPage: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiLogisticsPvtConfigurationGeoshape = os
  .route({
    method: 'PUT',
    path: '/api/logistics/pvt/configuration/geoshape',
    tags: ['Polygons'],
    summary: 'Create/update polygon',
    description:
      "Creates or updates your store's polygons by geoshape coordinates and polygon name.",
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiLogisticsPvtConfigurationGeoshapePolygonName = os
  .route({
    method: 'GET',
    path: '/api/logistics/pvt/configuration/geoshape/{polygonName}',
    tags: ['Polygons'],
    summary: 'List polygon by ID',
    description: "Lists your store's polygons by searching through polygon name",
  })
  .input(type({ polygonName: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiLogisticsPvtConfigurationGeoshapePolygonName = os
  .route({
    method: 'DELETE',
    path: '/api/logistics/pvt/configuration/geoshape/{polygonName}',
    tags: ['Polygons'],
    summary: 'Delete polygon',
    description: 'Deletes polygon set up in your store, by polygon name.',
  })
  .input(type({ polygonName: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiLogisticsPvtConfigurationHolidays = os
  .route({
    method: 'GET',
    path: '/api/logistics/pvt/configuration/holidays',
    tags: ['Holidays'],
    summary: 'List all holidays',
    description: 'Lists information of all holidays.',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiLogisticsPvtConfigurationHolidaysHolidayId = os
  .route({
    method: 'GET',
    path: '/api/logistics/pvt/configuration/holidays/{holidayId}',
    tags: ['Holidays'],
    summary: 'List holiday by ID',
    description: "Lists holiday's information by holiday ID.",
  })
  .input(type({ holidayId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiLogisticsPvtConfigurationHolidaysHolidayId = os
  .route({
    method: 'PUT',
    path: '/api/logistics/pvt/configuration/holidays/{holidayId}',
    tags: ['Holidays'],
    summary: 'Create/update holiday',
    description: 'Creates or updates holidays through holiday ID.',
  })
  .input(type({ holidayId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiLogisticsPvtConfigurationHolidaysHolidayId = os
  .route({
    method: 'DELETE',
    path: '/api/logistics/pvt/configuration/holidays/{holidayId}',
    tags: ['Holidays'],
    summary: 'Delete holiday',
    description: 'Deletes given holidays set up in your store.',
  })
  .input(type({ holidayId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiLogisticsPvtConfigurationPickuppoints = os
  .route({
    method: 'GET',
    path: '/api/logistics/pvt/configuration/pickuppoints',
    tags: ['Pickup points'],
    summary: 'List all pickup points',
    description: "Lists all of your store's pickup points.",
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiLogisticsPvtConfigurationPickuppointsSearch = os
  .route({
    method: 'GET',
    path: '/api/logistics/pvt/configuration/pickuppoints/_search',
    tags: ['Pickup points'],
    summary: 'List paged Pickup Points',
    description: 'Lists paged pickup points in your store.',
  })
  .input(type({ page: type('string'), pageSize: type('string'), keyword: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiLogisticsPvtConfigurationPickuppointsPickupPointId = os
  .route({
    method: 'GET',
    path: '/api/logistics/pvt/configuration/pickuppoints/{pickupPointId}',
    tags: ['Pickup points'],
    summary: 'List Pickup Point By ID',
    description: "Lists your store's pickup points while searching by ID.",
  })
  .input(type({ pickupPointId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiLogisticsPvtConfigurationPickuppointsPickupPointId = os
  .route({
    method: 'PUT',
    path: '/api/logistics/pvt/configuration/pickuppoints/{pickupPointId}',
    tags: ['Pickup points'],
    summary: 'Create/Update Pickup Point',
    description:
      'Creates or updates [pickup points](https://help.vtex.com/en/subcategory/pickup-points--1c5Btie9ou2Gg2iUo0ggqM#) in your store by Pickup Point ID.',
  })
  .input(type({ pickupPointId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiLogisticsPvtConfigurationPickuppointsPickupPointId = os
  .route({
    method: 'DELETE',
    path: '/api/logistics/pvt/configuration/pickuppoints/{pickupPointId}',
    tags: ['Pickup points'],
    summary: 'Delete Pickup Point',
    description: 'Deletes a given pickup point for your store, by pickup point ID.',
  })
  .input(type({ pickupPointId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiLogisticsPvtConfigurationWarehouses = os
  .route({
    method: 'GET',
    path: '/api/logistics/pvt/configuration/warehouses',
    tags: ['Warehouses'],
    summary: 'List all warehouses',
    description: 'Lists information about all warehouses set up in your store.',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiLogisticsPvtConfigurationWarehouses = os
  .route({
    method: 'POST',
    path: '/api/logistics/pvt/configuration/warehouses',
    tags: ['Warehouses'],
    summary: 'Create/update warehouse',
    description: "Creates or updates your store's warehouses",
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiLogisticsPvtConfigurationWarehousesWarehouseId = os
  .route({
    method: 'GET',
    path: '/api/logistics/pvt/configuration/warehouses/{warehouseId}',
    tags: ['Warehouses'],
    summary: 'List warehouse by ID',
    description: 'Lists the information of a given warehouse, searching by warehouse ID.',
  })
  .input(type({ warehouseId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiLogisticsPvtConfigurationWarehousesWarehouseId = os
  .route({
    method: 'DELETE',
    path: '/api/logistics/pvt/configuration/warehouses/{warehouseId}',
    tags: ['Warehouses'],
    summary: 'Remove warehouse',
    description: 'Deletes given warehouse by warehouse ID.',
  })
  .input(type({ warehouseId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiLogisticsPvtConfigurationWarehousesWarehouseIdActivation = os
  .route({
    method: 'POST',
    path: '/api/logistics/pvt/configuration/warehouses/{warehouseId}/activation',
    tags: ['Warehouses'],
    summary: 'Activate warehouse',
    description: 'Activates a given warehouse, by warehouse ID.',
  })
  .input(type({ warehouseId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiLogisticsPvtConfigurationWarehousesWarehouseIdDeactivation = os
  .route({
    method: 'POST',
    path: '/api/logistics/pvt/configuration/warehouses/{warehouseId}/deactivation',
    tags: ['Warehouses'],
    summary: 'Deactivate warehouse',
    description: 'Deactivates a given warehouse by warehouse ID.',
  })
  .input(type({ warehouseId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiLogisticsPvtInventoryItemsItemIdWarehousesWarehouseIdDispatched = os
  .route({
    method: 'GET',
    path: '/api/logistics/pvt/inventory/items/{itemId}/warehouses/{warehouseId}/dispatched',
    tags: ['Inventory'],
    summary: 'List inventory with dispatched reservations',
    description:
      'Lists inventory with dispatched reservations. When the number of active reservations is more than 2000 the return is an error with status code 400 (BadRequest) and the message: Too many active reservations.',
  })
  .input(type({ itemId: type('string'), warehouseId: type('string') }))
  .output(
    type(
      type({
        'availableQuantity?': type('number.integer').describe('Available quantity.'),
        'dispatchedReservationsQuantity?': type('number.integer').describe(
          'Dispatched reservations quantity.',
        ),
        'isUnlimitedQuantity?': type('boolean').describe(
          'Indicates whether the SKU\'s availability is unlimited ("infinite inventory").',
        ),
        'quantity?': type('number.integer').describe('SKU quantity.'),
        'skuId?': type('string').describe('SKU ID.'),
        'totalReservedQuantity?': type('number.integer').describe(
          'Total reserved quantity of the SKU.',
        ),
        'warehouseId?': type('string').describe('Warehouse ID.'),
      }),
    ).array(),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiLogisticsPvtInventoryItemsSkuIdDocksDockId = os
  .route({
    method: 'GET',
    path: '/api/logistics/pvt/inventory/items/{skuId}/docks/{dockId}',
    tags: ['Inventory'],
    summary: 'List inventory per dock',
    description: 'Lists inventory information per dock set up in your store.',
  })
  .input(type({ skuId: type('string'), dockId: type('string') }))
  .output(
    type(
      type({
        'availableQuantity?': type('number.integer').describe(
          'Amount of items available for sale. Difference between total quantity and reserved quantity.',
        ),
        'dateOfSupplyUtc?': type('string').describe('Date of supply lot in UTC.'),
        'deliveryChannel?': type('string[]').describe('List of delivery channels available.'),
        'dockId?': type('string').describe('Dock ID.'),
        'isUnlimited?': type('boolean').describe(
          'Indicates whether the SKU\'s availability is unlimited ("infinite inventory").',
        ),
        'keepSellingAfterExpiration?': type('boolean').describe(
          'Indicates whether SKU can continue to be sold after the available quantity gets to 0.',
        ),
        'reservedQuantity?': type('number.integer').describe('Reserved quantity of the SKU.'),
        'salesChannel?': type('string[]').describe('List of sales channels associated.'),
        'skuId?': type('string').describe('SKU ID.'),
        'timeToRefill?': type('string').describe('Time to refill (deprecated).'),
        'totalQuantity?': type('number.integer').describe('Total quantity of SKU.'),
        'transfer?': type('string').describe('Transfer.'),
        'warehouseId?': type('string').describe('Warehouse ID.'),
      }),
    ).array(),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiLogisticsPvtInventoryItemsSkuIdDocksDockIdWarehousesWarehouseId = os
  .route({
    method: 'GET',
    path: '/api/logistics/pvt/inventory/items/{skuId}/docks/{dockId}/warehouses/{warehouseId}',
    tags: ['Inventory'],
    summary: 'List inventory per dock and warehouse',
    description: 'Lists information of inventory per dock and warehouse.',
  })
  .input(type({ skuId: type('string'), dockId: type('string'), warehouseId: type('string') }))
  .output(
    type(
      type({
        'availableQuantity?': type('number.integer').describe(
          'Amount of items available for sale. Difference between total quantity and reserved quantity.',
        ),
        'dateOfSupplyUtc?': type('string').describe('Date of supply lot in UTC.'),
        'deliveryChannel?': type('string[]').describe('List of delivery channels available.'),
        'dockId?': type('string').describe('Dock ID.'),
        'isUnlimited?': type('boolean').describe(
          'Indicates whether the SKU\'s availability is unlimited ("infinite inventory").',
        ),
        'keepSellingAfterExpiration?': type('boolean').describe(
          'Indicates whether SKU can continue to be sold after the available quantity gets to 0.',
        ),
        'reservedQuantity?': type('number.integer').describe('Reserved quantity of the SKU.'),
        'salesChannel?': type('string[]').describe('List of sales channels associated.'),
        'skuId?': type('string').describe('SKU ID.'),
        'timeToRefill?': type('string').describe('Time to refill (deprecated).'),
        'totalQuantity?': type('number.integer').describe('Total quantity of SKU.'),
        'transfer?': type('string').describe('Transfer.'),
        'warehouseId?': type('string').describe('Warehouse ID.'),
      }),
    ).array(),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiLogisticsPvtInventoryItemsSkuIdWarehousesWarehouseId = os
  .route({
    method: 'GET',
    path: '/api/logistics/pvt/inventory/items/{skuId}/warehouses/{warehouseId}',
    tags: ['Inventory'],
    summary: 'List inventory per warehouse',
    description: 'Lists inventory information per warehouse on your store.',
  })
  .input(type({ skuId: type('string'), warehouseId: type('string') }))
  .output(
    type(
      type({
        'availableQuantity?': type('number.integer').describe(
          'Amount of items available for sale. Difference between total quantity and reserved quantity.',
        ),
        'dateOfSupplyUtc?': type('string').describe('Date of supply lot in UTC.'),
        'deliveryChannel?': type('string[]').describe('List of delivery channels available.'),
        'dockId?': type('string').describe('Dock ID.'),
        'isUnlimited?': type('boolean').describe(
          'Indicates whether the SKU\'s availability is unlimited ("infinite inventory").',
        ),
        'keepSellingAfterExpiration?': type('boolean').describe(
          'Indicates whether SKU can continue to be sold after the available quantity gets to 0.',
        ),
        'reservedQuantity?': type('number.integer').describe('Reserved quantity of the SKU.'),
        'salesChannel?': type('string[]').describe('List of sales channels associated.'),
        'skuId?': type('string').describe('SKU ID.'),
        'timeToRefill?': type('string').describe('Time to refill (deprecated).'),
        'totalQuantity?': type('number.integer').describe('Total quantity of SKU.'),
        'transfer?': type('string').describe('Transfer.'),
        'warehouseId?': type('string').describe('Warehouse ID.'),
      }),
    ).array(),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiLogisticsPvtInventoryItemsSkuIdWarehousesWarehouseIdSupplyLots = os
  .route({
    method: 'GET',
    path: '/api/logistics/pvt/inventory/items/{skuId}/warehouses/{warehouseId}/supplyLots',
    tags: ['Inventory'],
    summary: 'List supply lots',
    description: 'Returns a list of the supply lots of an SKU in a specific warehouse.',
  })
  .input(type({ skuId: type('string'), warehouseId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiLogisticsPvtInventoryItemsSkuIdWarehousesWarehouseIdSupplyLotsSupplyLotId = os
  .route({
    method: 'PUT',
    path: '/api/logistics/pvt/inventory/items/{skuId}/warehouses/{warehouseId}/supplyLots/{supplyLotId}',
    tags: ['Inventory'],
    summary: 'Save supply lot',
    description:
      'Creates a new Supply Lot. A Supply Lot lets the store sell products that are not currently available in stock but whose arrival is already scheduled.\n\nCheck out our [documentation](https://help.vtex.com/en/tutorial/setting-up-future-inventory--UMSGjooqRfkRbeoh94kS4) about this feature.',
  })
  .input(type({ skuId: type('string'), warehouseId: type('string'), supplyLotId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiLogisticsPvtInventoryItemsSkuIdWarehousesWarehouseIdSupplyLotsSupplyLotIdTransfer =
  os
    .route({
      method: 'POST',
      path: '/api/logistics/pvt/inventory/items/{skuId}/warehouses/{warehouseId}/supplyLots/{supplyLotId}/transfer',
      tags: ['Inventory'],
      summary: 'Transfer supply lot',
      description:
        'Transfers an SKU from a Supply Lot to the currently available inventory.\n\nCheck out how this transfer works in further detail by reading our [documentation](https://help.vtex.com/pt/tutorial/configurar-estoque-futuro--UMSGjooqRfkRbeoh94kS4) about this feature.',
    })
    .input(
      type({ skuId: type('string'), warehouseId: type('string'), supplyLotId: type('string') }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiLogisticsPvtInventoryReservations = os
  .route({
    method: 'POST',
    path: '/api/logistics/pvt/inventory/reservations',
    tags: ['Reservations'],
    summary: 'Create reservation',
    description:
      'Creates [reservation](https://help.vtex.com/en/tutorial/how-does-reservation-work--tutorials_92).',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiLogisticsPvtInventoryReservationsReservationId = os
  .route({
    method: 'GET',
    path: '/api/logistics/pvt/inventory/reservations/{reservationId}',
    tags: ['Reservations'],
    summary: 'List reservation by ID',
    description: "Lists reservation's information by ID.",
  })
  .input(type({ reservationId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiLogisticsPvtInventoryReservationsReservationIdAcknowledge = os
  .route({
    method: 'POST',
    path: '/api/logistics/pvt/inventory/reservations/{reservationId}/acknowledge',
    tags: ['Reservations'],
    summary: 'Acknowledgment reservation',
    description: 'Acknowledges reservations made by reservation ID.',
  })
  .input(type({ reservationId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiLogisticsPvtInventoryReservationsReservationIdCancel = os
  .route({
    method: 'POST',
    path: '/api/logistics/pvt/inventory/reservations/{reservationId}/cancel',
    tags: ['Reservations'],
    summary: 'Cancel reservation',
    description: 'Cancels reservation by reservation ID.',
  })
  .input(type({ reservationId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiLogisticsPvtInventoryReservationsReservationIdConfirm = os
  .route({
    method: 'POST',
    path: '/api/logistics/pvt/inventory/reservations/{reservationId}/confirm',
    tags: ['Reservations'],
    summary: 'Confirm reservation',
    description: 'Confirms reservation by reservation ID.',
  })
  .input(type({ reservationId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiLogisticsPvtInventoryReservationsWarehouseIdSkuId = os
  .route({
    method: 'GET',
    path: '/api/logistics/pvt/inventory/reservations/{warehouseId}/{skuId}',
    tags: ['Reservations'],
    summary: 'List reservation by warehouse and SKU',
    description: 'Lists reservations in your store, by searching through warehouse and SKU.',
  })
  .input(type({ warehouseId: type('string'), skuId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiLogisticsPvtInventorySkusSkuId = os
  .route({
    method: 'GET',
    path: '/api/logistics/pvt/inventory/skus/{skuId}',
    tags: ['Inventory'],
    summary: 'List inventory by SKU',
    description: "Lists your store's inventory by SKU ID",
  })
  .input(type({ skuId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiLogisticsPvtInventorySkusSkuIdWarehousesWarehouseId = os
  .route({
    method: 'PUT',
    path: '/api/logistics/pvt/inventory/skus/{skuId}/warehouses/{warehouseId}',
    tags: ['Inventory'],
    summary: 'Update inventory by SKU and warehouse',
    description: 'Updates inventory for a given SKU and warehouse.',
  })
  .input(type({ skuId: type('string'), warehouseId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiLogisticsPvtShippingPolicies = os
  .route({
    method: 'GET',
    path: '/api/logistics/pvt/shipping-policies',
    tags: ['Shipping Policies'],
    summary: 'List shipping policies',
    description:
      'This endpoint lists existing shipping policies from carriers in your store.\n\r\n\r> Note that, while most of our API endpoints return time fields in UTC, this endpoint returns **Scheduled Delivery** related time fields adjusted to the configured time zone of the account.',
  })
  .input(type({ page: type('string'), perPage: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiLogisticsPvtShippingPolicies = os
  .route({
    method: 'POST',
    path: '/api/logistics/pvt/shipping-policies',
    tags: ['Shipping Policies'],
    summary: 'Create shipping policy',
    description:
      'This endpoint creates new shipping policies from carriers in your store.\n\r\n\r> Note that, while most of our API endpoints return time fields in UTC, this endpoint returns **Scheduled Delivery** related time fields adjusted to the configured time zone of the account.',
  })
  .input(
    type({
      businessHourSettings: type({
        carrierBusinessHours: type(
          type({
            closingTime: type('string').describe('Closing time.'),
            dayOfWeek: type('number.integer').describe(
              'Day of the week, from `0` (sunday) to `6` (saturday).',
            ),
            openingTime: type('string').describe('Opening time.'),
          }).describe('Object containing business hour configuration.'),
        )
          .array()
          .describe('Array containing objects with business hour configurations.'),
        isOpenOutsideBusinessHours: type('boolean').describe(
          'Select whether the shipping policy allows deliveries outside business hours.',
        ),
      }).describe('Business hour configuration.'),
      'carrierSchedule?': type(
        type({
          'dayOfWeek?': type('number.integer').describe(
            'Day of the week, from `0` (sunday) to `6` (saturday).',
          ),
          'timeLimit?': type('string').describe('Time limit.'),
        }),
      )
        .array()
        .describe('Schedule sent by the carrier, to configure Shipping policy'),
      cubicWeightSettings: type({
        minimunAcceptableVolumetricWeight: type('number').describe(''),
        volumetricFactor: type('number').describe(
          'Factor that will be used on the cubic weight calculation.',
        ),
      }).describe("Measure that accounts package's volume, and not only weight."),
      deliveryScheduleSettings: type({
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
        maxRangeDelivery: type('number').describe(
          "Range of days available within a delivery window, for the customer to choose the scheduled delivery. For example, if the configured maxRangeDelivery is equal 7, and the customer buys something on a Tuesday, the options for scheduled delivery will be shown until the following Tuesday (7 days from the purchase day). If no options are available within the maxRangeDelivery set, this shipping policy won't be shown on the checkout.",
        ),
        useDeliverySchedule: type('boolean').describe(
          'Select the Scheduled Delivery configuration.',
        ),
      }).describe('Settings for the Scheduled Delivery feature.'),
      id: type('string').describe('ID of the shipping policy.'),
      isActive: type('boolean').describe('Indicates whether shipping policy is active or not.'),
      maxDimension: type({
        largestMeasure: type('number').describe('Largest measure of the package.'),
        maxMeasureSum: type('number').describe('Sum of all maximum measures of the package.'),
      }).describe(
        'Object containing attributes of maximum dimension permitted by the shipping policy (carrier).',
      ),
      maximumValueAceptable: type('number').describe(
        'Maximum value accepted by the carrier, to realize the shipping.',
      ),
      minimumValueAceptable: type('number').describe(
        'Minimum value accepted by the carrier, to realize the shipping.',
      ),
      modalSettings: type({
        modals: type('unknown[]').describe('Type of special freight.'),
        useOnlyItemsWithDefinedModal: type('boolean').describe(
          "When set as `true`, the modal's configurations will apply only for items with a defined modal.",
        ),
      }).describe(
        'Configurations for the [modal](https://help.vtex.com/en/tutorial/how-does-the-modal-work--tutorials_125), which is the attachement of a specific product to a carrier specialized in delivering that type of product.',
      ),
      name: type('string').describe('Name of the shipping policy.'),
      numberOfItemsPerShipment: type('number.integer').describe(
        "Capacity of your store's logistics of shipment, determines number of items permitted per shipment.",
      ),
      pickupPointsSettings: type({
        pickupPointIds: type('unknown[]').describe(
          'Insert the IDs for pickup points previously configured in your store.',
        ),
        pickupPointTags: type('unknown[]').describe(
          'Insert the tags for pickup points previously configured in your store.',
        ),
        sellers: type('unknown[]').describe(
          'Sellers that will be associated with the [pickup points](https://help.vtex.com/en/tutorial/pickup-points--2fljn6wLjn8M4lJHA6HP3R) of the shipping policy being created.',
        ),
      }).describe('Configuration for Pickup Points.'),
      shippingMethod: type('string').describe(
        'Type of shipping available for this shipping policy (carrier). Options shown on freight simulation',
      ),
      weekendAndHolidays: type({
        holiday: type('boolean').describe('Does the shipping policy allow deliveries onholidays?'),
        saturday: type('boolean').describe(
          'Does the shipping policy allow deliveries on saturdays?',
        ),
        sunday: type('boolean').describe('Does the shipping policy allow deliveries on sundays?'),
      }).describe('If the shipping policy includes deliveries on weekends and holidays.'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiLogisticsPvtShippingPoliciesId = os
  .route({
    method: 'GET',
    path: '/api/logistics/pvt/shipping-policies/{id}',
    tags: ['Shipping Policies'],
    summary: 'Retrieve shipping policy by ID',
    description:
      'This endpoint lists existing [shipping policies](https://help.vtex.com/en/tutorial/shipping-policy--tutorials_140) from carriers in your store, searching by their IDs.\n\r\n\r> Note that, while most of our API endpoints return time fields in UTC, this endpoint returns **Scheduled Delivery** related time fields adjusted to the configured time zone of the account.',
  })
  .input(type({ id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiLogisticsPvtShippingPoliciesId = os
  .route({
    method: 'PUT',
    path: '/api/logistics/pvt/shipping-policies/{id}',
    tags: ['Shipping Policies'],
    summary: 'Update shipping policy',
    description:
      'This endpoint updates information on existing Shipping Policies from carriers.\n\r\n\r> Note that, while most of our API endpoints return time fields in UTC, this endpoint returns **Scheduled Delivery** related time fields adjusted to the configured time zone of the account.',
  })
  .input(
    type({
      id: type('string'),
      deliveryOnWeekends: type('boolean').describe(
        'If the shipping policy (carrier) delivers on weekends',
      ),
      'deliveryScheduleSettings?': type({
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
        maxRangeDelivery: type('number').describe(
          "Range of days available within a delivery window, for the customer to choose the scheduled delivery. For example, if the configured maxRangeDelivery is equal 7, and the customer buys something on a Tuesday, the options for scheduled delivery will be shown until the following Tuesday (7 days from the purchase day). If no options are available within the maxRangeDelivery set, this shipping policy won't be shown on the checkout.",
        ),
        useDeliverySchedule: type('boolean').describe(
          'Select the Scheduled Delivery configuration.',
        ),
      }).describe('Settings for the Scheduled Delivery feature.'),
      isActive: type('boolean').describe('If the shipping policy is active or not.'),
      maxDimension: type({
        largestMeasure: type('number').describe('Largest measure of the package.'),
        maxMeasureSum: type('number').describe('Sum of all maximum measures of the package.'),
      }).describe(
        'Object containing attributes of maximum dimension permitted by the shipping policy (carrier).',
      ),
      name: type('string').describe('Name of the shipping policy'),
      shippingMethod: type('string').describe(
        'Type of shipping available for this shipping policy (carrier). Options shown on freight simulation.',
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiLogisticsPvtShippingPoliciesId = os
  .route({
    method: 'DELETE',
    path: '/api/logistics/pvt/shipping-policies/{id}',
    tags: ['Shipping Policies'],
    summary: 'Delete shipping policies by ID',
    description:
      'This endpoint deletes existing shipping policies from carriers in your store, searching by their IDs.',
  })
  .input(type({ id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiLogisticsPvtShippingCalculate = os
  .route({
    method: 'POST',
    path: '/api/logistics/pvt/shipping/calculate',
    tags: ['SLA'],
    summary: 'Calculate SLA',
    description:
      "Endpoint used by the checkout to calculate the Service Level Agreement (SLA), a contract between the store and shoppers on the order's fulfillment conditions, such as the shipping estimated date. \r\n\r\nThe calculation of the estimated date considers the [shipping policy](https://help.vtex.com/en/tutorial/shipping-policy--tutorials_140) and [loading dock](https://help.vtex.com/en/tutorial/loading-dock--5DY8xHEjOLYDVL41Urd5qj) related to the order.",
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })
