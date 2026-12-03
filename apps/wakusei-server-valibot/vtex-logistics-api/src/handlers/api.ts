import { os } from '@orpc/server'
import * as v from 'valibot'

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
    v.object({
      capacityType: v.pipe(v.string(), v.metadata({ examples: ['{{capacityType}}'] })),
      shippingPolicyId: v.pipe(v.string(), v.metadata({ examples: ['{{shippingPolicyId}}'] })),
      rangeStart: v.pipe(v.string(), v.metadata({ examples: ['yyyy-mm-dd'] })),
      rangeEnd: v.pipe(v.string(), v.metadata({ examples: ['yyyy-mm-dd'] })),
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
      v.object({
        capacityType: v.pipe(v.string(), v.metadata({ examples: ['{{capacityType}}'] })),
        shippingPolicyId: v.pipe(v.string(), v.metadata({ examples: ['{{shippingPolicyId}}'] })),
        windowDay: v.pipe(v.string(), v.metadata({ examples: ['yyyy-mm-dd'] })),
        windowStartTime: v.pipe(v.string(), v.metadata({ examples: ['hhmm'] })),
        windowEndTime: v.pipe(v.string(), v.metadata({ examples: ['hhmm'] })),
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
  .input(v.object({ carrierId: v.string() }))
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
  .input(v.object({ carrierId: v.string() }))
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
  .input(v.object({ carrierId: v.string() }))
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
  .input(v.object({ dockId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiLogisticsPvtConfigurationDocksDockId = os
  .route({
    method: 'DELETE',
    path: '/api/logistics/pvt/configuration/docks/{dockId}',
    tags: ['Docks'],
    summary: 'Delete dock',
    description: 'Deletes dock by dock ID.',
  })
  .input(v.object({ dockId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiLogisticsPvtConfigurationDocksDockIdActivation = os
  .route({
    method: 'POST',
    path: '/api/logistics/pvt/configuration/docks/{dockId}/activation',
    tags: ['Docks'],
    summary: 'Activate dock',
    description: 'Activates dock through dock ID.',
  })
  .input(v.object({ dockId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiLogisticsPvtConfigurationDocksDockIdDeactivation = os
  .route({
    method: 'POST',
    path: '/api/logistics/pvt/configuration/docks/{dockId}/deactivation',
    tags: ['Docks'],
    summary: 'Deactivate dock',
    description: 'Deactivate dock by dock ID',
  })
  .input(v.object({ dockId: v.string() }))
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
  .input(v.object({ carrierId: v.pipe(v.string(), v.metadata({ examples: ['carrier123'] })) }))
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
  .input(
    v.object({
      carrierId: v.pipe(v.string(), v.metadata({ examples: ['carrier-123'] })),
      cep: v.pipe(v.string(), v.metadata({ examples: ['12345000'] })),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiLogisticsPvtConfigurationGeoshape = os
  .route({
    method: 'GET',
    path: '/api/logistics/pvt/configuration/geoshape',
    tags: ['Polygons'],
    summary: 'List paged polygons',
    description: 'Lists stored polygons.',
  })
  .input(
    v.object({
      page: v.pipe(v.string(), v.metadata({ examples: ['{{page}}'] })),
      perPage: v.pipe(v.string(), v.metadata({ examples: ['{{perPage}}'] })),
    }),
  )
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
  .input(v.object({ polygonName: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiLogisticsPvtConfigurationGeoshapePolygonName = os
  .route({
    method: 'DELETE',
    path: '/api/logistics/pvt/configuration/geoshape/{polygonName}',
    tags: ['Polygons'],
    summary: 'Delete polygon',
    description: 'Deletes polygon set up in your store, by polygon name.',
  })
  .input(v.object({ polygonName: v.string() }))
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
  .input(v.object({ holidayId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiLogisticsPvtConfigurationHolidaysHolidayId = os
  .route({
    method: 'PUT',
    path: '/api/logistics/pvt/configuration/holidays/{holidayId}',
    tags: ['Holidays'],
    summary: 'Create/update holiday',
    description: 'Creates or updates holidays through holiday ID.',
  })
  .input(v.object({ holidayId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiLogisticsPvtConfigurationHolidaysHolidayId = os
  .route({
    method: 'DELETE',
    path: '/api/logistics/pvt/configuration/holidays/{holidayId}',
    tags: ['Holidays'],
    summary: 'Delete holiday',
    description: 'Deletes given holidays set up in your store.',
  })
  .input(v.object({ holidayId: v.string() }))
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
  .input(
    v.object({
      page: v.pipe(v.string(), v.metadata({ examples: ['{{pageNumber}}'] })),
      pageSize: v.pipe(v.string(), v.metadata({ examples: ['{{pageSize}}'] })),
      keyword: v.pipe(v.string(), v.metadata({ examples: [''] })),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiLogisticsPvtConfigurationPickuppointsPickupPointId = os
  .route({
    method: 'GET',
    path: '/api/logistics/pvt/configuration/pickuppoints/{pickupPointId}',
    tags: ['Pickup points'],
    summary: 'List Pickup Point By ID',
    description: "Lists your store's pickup points while searching by ID.",
  })
  .input(v.object({ pickupPointId: v.string() }))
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
  .input(v.object({ pickupPointId: v.pipe(v.string(), v.metadata({ examples: ['123456789'] })) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiLogisticsPvtConfigurationPickuppointsPickupPointId = os
  .route({
    method: 'DELETE',
    path: '/api/logistics/pvt/configuration/pickuppoints/{pickupPointId}',
    tags: ['Pickup points'],
    summary: 'Delete Pickup Point',
    description: 'Deletes a given pickup point for your store, by pickup point ID.',
  })
  .input(v.object({ pickupPointId: v.string() }))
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
  .input(v.object({ warehouseId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiLogisticsPvtConfigurationWarehousesWarehouseId = os
  .route({
    method: 'DELETE',
    path: '/api/logistics/pvt/configuration/warehouses/{warehouseId}',
    tags: ['Warehouses'],
    summary: 'Remove warehouse',
    description: 'Deletes given warehouse by warehouse ID.',
  })
  .input(v.object({ warehouseId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiLogisticsPvtConfigurationWarehousesWarehouseIdActivation = os
  .route({
    method: 'POST',
    path: '/api/logistics/pvt/configuration/warehouses/{warehouseId}/activation',
    tags: ['Warehouses'],
    summary: 'Activate warehouse',
    description: 'Activates a given warehouse, by warehouse ID.',
  })
  .input(v.object({ warehouseId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiLogisticsPvtConfigurationWarehousesWarehouseIdDeactivation = os
  .route({
    method: 'POST',
    path: '/api/logistics/pvt/configuration/warehouses/{warehouseId}/deactivation',
    tags: ['Warehouses'],
    summary: 'Deactivate warehouse',
    description: 'Deactivates a given warehouse by warehouse ID.',
  })
  .input(v.object({ warehouseId: v.string() }))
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiLogisticsPvtInventoryItemsSkuIdDocksDockId = os
  .route({
    method: 'GET',
    path: '/api/logistics/pvt/inventory/items/{skuId}/docks/{dockId}',
    tags: ['Inventory'],
    summary: 'List inventory per dock',
    description: 'Lists inventory information per dock set up in your store.',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiLogisticsPvtInventoryItemsSkuIdDocksDockIdWarehousesWarehouseId = os
  .route({
    method: 'GET',
    path: '/api/logistics/pvt/inventory/items/{skuId}/docks/{dockId}/warehouses/{warehouseId}',
    tags: ['Inventory'],
    summary: 'List inventory per dock and warehouse',
    description: 'Lists information of inventory per dock and warehouse.',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiLogisticsPvtInventoryItemsSkuIdWarehousesWarehouseId = os
  .route({
    method: 'GET',
    path: '/api/logistics/pvt/inventory/items/{skuId}/warehouses/{warehouseId}',
    tags: ['Inventory'],
    summary: 'List inventory per warehouse',
    description: 'Lists inventory information per warehouse on your store.',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiLogisticsPvtInventoryItemsSkuIdWarehousesWarehouseIdSupplyLots = os
  .route({
    method: 'GET',
    path: '/api/logistics/pvt/inventory/items/{skuId}/warehouses/{warehouseId}/supplyLots',
    tags: ['Inventory'],
    summary: 'List supply lots',
    description: 'Returns a list of the supply lots of an SKU in a specific warehouse.',
  })
  .input(v.object({ skuId: v.string(), warehouseId: v.string() }))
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
  .input(v.object({ skuId: v.string(), warehouseId: v.string(), supplyLotId: v.string() }))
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
    .input(v.object({ skuId: v.string(), warehouseId: v.string(), supplyLotId: v.string() }))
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
  .input(v.object({ reservationId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiLogisticsPvtInventoryReservationsReservationIdAcknowledge = os
  .route({
    method: 'POST',
    path: '/api/logistics/pvt/inventory/reservations/{reservationId}/acknowledge',
    tags: ['Reservations'],
    summary: 'Acknowledgment reservation',
    description: 'Acknowledges reservations made by reservation ID.',
  })
  .input(v.object({ reservationId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiLogisticsPvtInventoryReservationsReservationIdCancel = os
  .route({
    method: 'POST',
    path: '/api/logistics/pvt/inventory/reservations/{reservationId}/cancel',
    tags: ['Reservations'],
    summary: 'Cancel reservation',
    description: 'Cancels reservation by reservation ID.',
  })
  .input(v.object({ reservationId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiLogisticsPvtInventoryReservationsReservationIdConfirm = os
  .route({
    method: 'POST',
    path: '/api/logistics/pvt/inventory/reservations/{reservationId}/confirm',
    tags: ['Reservations'],
    summary: 'Confirm reservation',
    description: 'Confirms reservation by reservation ID.',
  })
  .input(v.object({ reservationId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiLogisticsPvtInventoryReservationsWarehouseIdSkuId = os
  .route({
    method: 'GET',
    path: '/api/logistics/pvt/inventory/reservations/{warehouseId}/{skuId}',
    tags: ['Reservations'],
    summary: 'List reservation by warehouse and SKU',
    description: 'Lists reservations in your store, by searching through warehouse and SKU.',
  })
  .input(v.object({ warehouseId: v.string(), skuId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiLogisticsPvtInventorySkusSkuId = os
  .route({
    method: 'GET',
    path: '/api/logistics/pvt/inventory/skus/{skuId}',
    tags: ['Inventory'],
    summary: 'List inventory by SKU',
    description: "Lists your store's inventory by SKU ID",
  })
  .input(v.object({ skuId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiLogisticsPvtInventorySkusSkuIdWarehousesWarehouseId = os
  .route({
    method: 'PUT',
    path: '/api/logistics/pvt/inventory/skus/{skuId}/warehouses/{warehouseId}',
    tags: ['Inventory'],
    summary: 'Update inventory by SKU and warehouse',
    description: 'Updates inventory for a given SKU and warehouse.',
  })
  .input(v.object({ skuId: v.string(), warehouseId: v.string() }))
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
  .input(
    v.object({
      page: v.pipe(v.string(), v.metadata({ examples: ['page'] })),
      perPage: v.pipe(v.string(), v.metadata({ examples: ['perPage'] })),
    }),
  )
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
            v.description('Insert the IDs for pickup points previously configured in your store.'),
            v.metadata({ examples: [['Id1', 'Id2']] }),
          ),
          pickupPointTags: v.pipe(
            v.array(v.any()),
            v.description('Insert the tags for pickup points previously configured in your store.'),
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
  .input(v.object({ id: v.pipe(v.string(), v.metadata({ examples: ['id'] })) }))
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
  .input(v.object({ id: v.pipe(v.string(), v.metadata({ examples: ['id'] })) }))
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
