import { os } from '@orpc/server'
import * as z from 'zod'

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
    z.object({
      capacityType: z.string().meta({ examples: ['{{capacityType}}'] }),
      shippingPolicyId: z.string().meta({ examples: ['{{shippingPolicyId}}'] }),
      rangeStart: z.string().meta({ examples: ['yyyy-mm-dd'] }),
      rangeEnd: z.string().meta({ examples: ['yyyy-mm-dd'] }),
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
      z.object({
        capacityType: z.string().meta({ examples: ['{{capacityType}}'] }),
        shippingPolicyId: z.string().meta({ examples: ['{{shippingPolicyId}}'] }),
        windowDay: z.string().meta({ examples: ['yyyy-mm-dd'] }),
        windowStartTime: z.string().meta({ examples: ['hhmm'] }),
        windowEndTime: z.string().meta({ examples: ['hhmm'] }),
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
  .input(z.object({ carrierId: z.string() }))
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
  .input(z.object({ carrierId: z.string() }))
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
  .input(z.object({ carrierId: z.string() }))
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
  .input(z.object({ dockId: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiLogisticsPvtConfigurationDocksDockId = os
  .route({
    method: 'DELETE',
    path: '/api/logistics/pvt/configuration/docks/{dockId}',
    tags: ['Docks'],
    summary: 'Delete dock',
    description: 'Deletes dock by dock ID.',
  })
  .input(z.object({ dockId: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiLogisticsPvtConfigurationDocksDockIdActivation = os
  .route({
    method: 'POST',
    path: '/api/logistics/pvt/configuration/docks/{dockId}/activation',
    tags: ['Docks'],
    summary: 'Activate dock',
    description: 'Activates dock through dock ID.',
  })
  .input(z.object({ dockId: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiLogisticsPvtConfigurationDocksDockIdDeactivation = os
  .route({
    method: 'POST',
    path: '/api/logistics/pvt/configuration/docks/{dockId}/deactivation',
    tags: ['Docks'],
    summary: 'Deactivate dock',
    description: 'Deactivate dock by dock ID',
  })
  .input(z.object({ dockId: z.string() }))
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
  .input(z.object({ carrierId: z.string().meta({ examples: ['carrier123'] }) }))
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
    z.object({
      carrierId: z.string().meta({ examples: ['carrier-123'] }),
      cep: z.string().meta({ examples: ['12345000'] }),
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
    z.object({
      page: z.string().meta({ examples: ['{{page}}'] }),
      perPage: z.string().meta({ examples: ['{{perPage}}'] }),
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
  .input(z.object({ polygonName: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiLogisticsPvtConfigurationGeoshapePolygonName = os
  .route({
    method: 'DELETE',
    path: '/api/logistics/pvt/configuration/geoshape/{polygonName}',
    tags: ['Polygons'],
    summary: 'Delete polygon',
    description: 'Deletes polygon set up in your store, by polygon name.',
  })
  .input(z.object({ polygonName: z.string() }))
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
  .input(z.object({ holidayId: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiLogisticsPvtConfigurationHolidaysHolidayId = os
  .route({
    method: 'PUT',
    path: '/api/logistics/pvt/configuration/holidays/{holidayId}',
    tags: ['Holidays'],
    summary: 'Create/update holiday',
    description: 'Creates or updates holidays through holiday ID.',
  })
  .input(z.object({ holidayId: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiLogisticsPvtConfigurationHolidaysHolidayId = os
  .route({
    method: 'DELETE',
    path: '/api/logistics/pvt/configuration/holidays/{holidayId}',
    tags: ['Holidays'],
    summary: 'Delete holiday',
    description: 'Deletes given holidays set up in your store.',
  })
  .input(z.object({ holidayId: z.string() }))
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
    z.object({
      page: z.string().meta({ examples: ['{{pageNumber}}'] }),
      pageSize: z.string().meta({ examples: ['{{pageSize}}'] }),
      keyword: z.string().meta({ examples: [''] }),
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
  .input(z.object({ pickupPointId: z.string() }))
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
  .input(z.object({ pickupPointId: z.string().meta({ examples: ['123456789'] }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiLogisticsPvtConfigurationPickuppointsPickupPointId = os
  .route({
    method: 'DELETE',
    path: '/api/logistics/pvt/configuration/pickuppoints/{pickupPointId}',
    tags: ['Pickup points'],
    summary: 'Delete Pickup Point',
    description: 'Deletes a given pickup point for your store, by pickup point ID.',
  })
  .input(z.object({ pickupPointId: z.string() }))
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
  .input(z.object({ warehouseId: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiLogisticsPvtConfigurationWarehousesWarehouseId = os
  .route({
    method: 'DELETE',
    path: '/api/logistics/pvt/configuration/warehouses/{warehouseId}',
    tags: ['Warehouses'],
    summary: 'Remove warehouse',
    description: 'Deletes given warehouse by warehouse ID.',
  })
  .input(z.object({ warehouseId: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiLogisticsPvtConfigurationWarehousesWarehouseIdActivation = os
  .route({
    method: 'POST',
    path: '/api/logistics/pvt/configuration/warehouses/{warehouseId}/activation',
    tags: ['Warehouses'],
    summary: 'Activate warehouse',
    description: 'Activates a given warehouse, by warehouse ID.',
  })
  .input(z.object({ warehouseId: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiLogisticsPvtConfigurationWarehousesWarehouseIdDeactivation = os
  .route({
    method: 'POST',
    path: '/api/logistics/pvt/configuration/warehouses/{warehouseId}/deactivation',
    tags: ['Warehouses'],
    summary: 'Deactivate warehouse',
    description: 'Deactivates a given warehouse by warehouse ID.',
  })
  .input(z.object({ warehouseId: z.string() }))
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiLogisticsPvtInventoryItemsSkuIdDocksDockId = os
  .route({
    method: 'GET',
    path: '/api/logistics/pvt/inventory/items/{skuId}/docks/{dockId}',
    tags: ['Inventory'],
    summary: 'List inventory per dock',
    description: 'Lists inventory information per dock set up in your store.',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiLogisticsPvtInventoryItemsSkuIdDocksDockIdWarehousesWarehouseId = os
  .route({
    method: 'GET',
    path: '/api/logistics/pvt/inventory/items/{skuId}/docks/{dockId}/warehouses/{warehouseId}',
    tags: ['Inventory'],
    summary: 'List inventory per dock and warehouse',
    description: 'Lists information of inventory per dock and warehouse.',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiLogisticsPvtInventoryItemsSkuIdWarehousesWarehouseId = os
  .route({
    method: 'GET',
    path: '/api/logistics/pvt/inventory/items/{skuId}/warehouses/{warehouseId}',
    tags: ['Inventory'],
    summary: 'List inventory per warehouse',
    description: 'Lists inventory information per warehouse on your store.',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiLogisticsPvtInventoryItemsSkuIdWarehousesWarehouseIdSupplyLots = os
  .route({
    method: 'GET',
    path: '/api/logistics/pvt/inventory/items/{skuId}/warehouses/{warehouseId}/supplyLots',
    tags: ['Inventory'],
    summary: 'List supply lots',
    description: 'Returns a list of the supply lots of an SKU in a specific warehouse.',
  })
  .input(z.object({ skuId: z.string(), warehouseId: z.string() }))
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
  .input(z.object({ skuId: z.string(), warehouseId: z.string(), supplyLotId: z.string() }))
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
    .input(z.object({ skuId: z.string(), warehouseId: z.string(), supplyLotId: z.string() }))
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
  .input(z.object({ reservationId: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiLogisticsPvtInventoryReservationsReservationIdAcknowledge = os
  .route({
    method: 'POST',
    path: '/api/logistics/pvt/inventory/reservations/{reservationId}/acknowledge',
    tags: ['Reservations'],
    summary: 'Acknowledgment reservation',
    description: 'Acknowledges reservations made by reservation ID.',
  })
  .input(z.object({ reservationId: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiLogisticsPvtInventoryReservationsReservationIdCancel = os
  .route({
    method: 'POST',
    path: '/api/logistics/pvt/inventory/reservations/{reservationId}/cancel',
    tags: ['Reservations'],
    summary: 'Cancel reservation',
    description: 'Cancels reservation by reservation ID.',
  })
  .input(z.object({ reservationId: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiLogisticsPvtInventoryReservationsReservationIdConfirm = os
  .route({
    method: 'POST',
    path: '/api/logistics/pvt/inventory/reservations/{reservationId}/confirm',
    tags: ['Reservations'],
    summary: 'Confirm reservation',
    description: 'Confirms reservation by reservation ID.',
  })
  .input(z.object({ reservationId: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiLogisticsPvtInventoryReservationsWarehouseIdSkuId = os
  .route({
    method: 'GET',
    path: '/api/logistics/pvt/inventory/reservations/{warehouseId}/{skuId}',
    tags: ['Reservations'],
    summary: 'List reservation by warehouse and SKU',
    description: 'Lists reservations in your store, by searching through warehouse and SKU.',
  })
  .input(z.object({ warehouseId: z.string(), skuId: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiLogisticsPvtInventorySkusSkuId = os
  .route({
    method: 'GET',
    path: '/api/logistics/pvt/inventory/skus/{skuId}',
    tags: ['Inventory'],
    summary: 'List inventory by SKU',
    description: "Lists your store's inventory by SKU ID",
  })
  .input(z.object({ skuId: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiLogisticsPvtInventorySkusSkuIdWarehousesWarehouseId = os
  .route({
    method: 'PUT',
    path: '/api/logistics/pvt/inventory/skus/{skuId}/warehouses/{warehouseId}',
    tags: ['Inventory'],
    summary: 'Update inventory by SKU and warehouse',
    description: 'Updates inventory for a given SKU and warehouse.',
  })
  .input(z.object({ skuId: z.string(), warehouseId: z.string() }))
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
    z.object({
      page: z.string().meta({ examples: ['page'] }),
      perPage: z.string().meta({ examples: ['perPage'] }),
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
      name: z.string().meta({ description: 'Name of the shipping policy.', examples: ['Normal'] }),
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
              description: 'Insert the IDs for pickup points previously configured in your store.',
              examples: [['Id1', 'Id2']],
            }),
          pickupPointTags: z
            .array(z.any())
            .meta({
              description: 'Insert the tags for pickup points previously configured in your store.',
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
  .input(z.object({ id: z.string().meta({ examples: ['id'] }) }))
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
  .input(z.object({ id: z.string().meta({ examples: ['id'] }) }))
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
