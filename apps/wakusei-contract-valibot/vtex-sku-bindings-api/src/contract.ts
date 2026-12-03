import { oc } from '@orpc/contract'
import * as v from 'valibot'

export const contract = {
  getCatalogPvtSkusellersSkuId: oc
    .route({
      method: 'GET',
      path: '/catalog/pvt/skusellers/{skuId}',
      tags: ['SKU Bindings'],
      summary: 'Get SKU Bindings by SKU ID',
      description:
        'Retrieves SKU Bindings details by SKU ID.\r\n\r\n## Response body example\r\n\r\n```json\r\n[\r\n    {\r\n        "Id": 48,\r\n        "SellerId": "cosmetics1",\r\n        "StockKeepingUnitId": 1,\r\n        "SellerSkuId": "42",\r\n        "IsActive": true,\r\n        "LastUpdateDate": "2020-10-21T19:13:00.657",\r\n        "SalesPolicy": 0\r\n    }\r\n]\r\n```',
    })
    .input(v.object({ skuId: v.pipe(v.string(), v.metadata({ examples: ['1'] })) }))
    .output(
      v.pipe(
        v.array(
          v.pipe(
            v.partial(
              v.object({
                Id: v.pipe(
                  v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
                  v.description('SKU Binding ID.'),
                ),
                IsActive: v.pipe(
                  v.boolean(),
                  v.description('Defines if the SKU binding is active.'),
                ),
                LastUpdateDate: v.pipe(
                  v.string(),
                  v.description(
                    'Date when the SKU binding was updated for the last time, in UTC format.',
                  ),
                ),
                SalesPolicy: v.pipe(
                  v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
                  v.description('Sales policy ID.'),
                ),
                SellerId: v.pipe(
                  v.string(),
                  v.description(
                    'ID that identifies the seller in the marketplace. It can be the same as the seller name or a unique number. Check the **Sellers management** section in the Admin to get the correct ID.',
                  ),
                ),
                SellerSkuId: v.pipe(v.string(), v.description('SKU seller ID.')),
                StockKeepingUnitId: v.pipe(
                  v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
                  v.description('SKU ID in the VTEX marketplace.'),
                ),
              }),
            ),
            v.description('Object with information about an SKU Binding.'),
            v.metadata({
              examples: [
                [
                  {
                    Id: 48,
                    IsActive: true,
                    LastUpdateDate: '2020-10-21T19:13:00.657',
                    SalesPolicy: 0,
                    SellerId: 'cosmetics1',
                    SellerSkuId: '42',
                    StockKeepingUnitId: 1,
                  },
                ],
              ],
            }),
          ),
        ),
        v.description('Array containing objects with information about each SKU Binding.'),
      ),
    ),
  postSkuBindingPvtSkusellerActivateSellerIdSkuSellerId: oc
    .route({
      method: 'POST',
      path: '/sku-binding/pvt/skuseller/activate/{sellerId}/{skuSellerId}',
      tags: ['SKU Bindings'],
      summary: 'Activate SKU Binding',
      description:
        'Changes the status of an SKU Binding to active, setting `isActive` to `true`.\r\n\r\n > ℹ This path is an updated version of `/api/catalog_system/pvt/skuseller/activate/{sellerId}/{skuSellerId}`.',
    })
    .input(
      v.object({
        sellerId: v.pipe(v.string(), v.metadata({ examples: ['vtxkfj7352'] })),
        skuSellerId: v.pipe(v.string(), v.metadata({ examples: ['71'] })),
      }),
    ),
  getSkuBindingPvtSkusellerAdmin: oc
    .route({
      method: 'GET',
      path: '/sku-binding/pvt/skuseller/admin',
      tags: ['SKU Bindings'],
      summary: 'Get SKU Bindings information',
      description:
        'Retrieves SKU Bindings administrative information using optional query params `sellerId`, `skuId`, `sellerSkuId` and `IsActive` to filter results and `size` to restrict the amount of results. \r\n\r\n > ℹ This path is an updated version of `/api/catalog_system/pvt/skuseller/admin`.\r\n\r\n## Response body example\r\n\r\n```json\r\n[\r\n    {\r\n        "IsPersisted": true,\r\n        "IsRemoved": false,\r\n        "SkuSellerId": 1,\r\n        "UpdateDate": "2019-12-04T01:56:00.673Z",\r\n        "RequestedUpdateDate": null,\r\n        "SellerStockKeepingUnitId": "12",\r\n        "SellerId": "cosmetics1",\r\n        "StockKeepingUnitId": 25,\r\n        "IsActive": true\r\n    }\r\n]\r\n```',
    })
    .input(
      v.object({
        sellerId: v.optional(v.pipe(v.string(), v.metadata({ examples: ['vtxkfj7352'] }))),
        skuId: v.optional(v.pipe(v.string(), v.metadata({ examples: ['1'] }))),
        sellerSkuId: v.optional(v.pipe(v.string(), v.metadata({ examples: ['71'] }))),
        isActive: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.metadata({ examples: [true] }),
          ),
        ),
        size: v.optional(v.pipe(v.string(), v.metadata({ examples: ['1'] }))),
      }),
    )
    .output(
      v.pipe(
        v.partial(
          v.object({
            IsActive: v.pipe(v.boolean(), v.description('Defines if the SKU binding is active.')),
            IsPersisted: v.pipe(v.boolean(), v.description('Defines if the seller is persisted.')),
            IsRemoved: v.pipe(v.boolean(), v.description('Defines if the seller is removed.')),
            RequestedUpdateDate: v.pipe(
              v.nullable(v.string()),
              v.description(
                'Date when an SKU binding update was requested for the last time, in UTC format.',
              ),
            ),
            SellerId: v.pipe(
              v.string(),
              v.description(
                'ID that identifies the seller in the marketplace. It can be the same as the seller name or a unique number. Check the **Sellers management** section in the Admin to get the correct ID.',
              ),
            ),
            SellerStockKeepingUnitId: v.pipe(
              v.string(),
              v.description("SKU ID in the seller's store."),
            ),
            SkuSellerId: v.pipe(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              v.description('SKU Binding ID.'),
            ),
            StockKeepingUnitId: v.pipe(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              v.description('SKU ID in the VTEX marketplace.'),
            ),
            UpdateDate: v.pipe(
              v.string(),
              v.description(
                'Date when the SKU binding was updated for the last time, in UTC format.',
              ),
            ),
          }),
        ),
        v.metadata({
          examples: [
            [
              {
                IsActive: true,
                IsPersisted: true,
                IsRemoved: false,
                RequestedUpdateDate: null,
                SellerId: 'vtxkfj7352',
                SellerStockKeepingUnitId: '71',
                SkuSellerId: 102,
                StockKeepingUnitId: 1,
                UpdateDate: '2021-04-12T20:06:59.413Z',
              },
            ],
          ],
        }),
      ),
    ),
  postSkuBindingPvtSkusellerChangenotificationSellerIdSellerSkuId: oc
    .route({
      method: 'POST',
      path: '/sku-binding/pvt/skuseller/changenotification/{sellerId}/{sellerSkuId}',
      tags: ['SKU Bindings'],
      summary: 'Change Notification with Seller ID and Seller SKU ID',
      description:
        "The seller is responsible for suggesting new SKUs to be sold in the VTEX marketplace and also for informing the marketplace about changes in their SKUs that already exist in the marketplace. Both actions start with a catalog notification, which is made by this request.\n\nWith this notification, the seller is telling the marketplace that something has changed about a specific SKU, like price or inventory, or that this is a new SKU that the seller would like to offer to the marketplace.\n\nThere are two information expected by the marketplace in this request: the `sellerId`, which identifies the seller, and the `sellerSkuId`, which identifies the binding of the seller with the SKU.\n\nBoth information are passed through the request URL. The body of the request should be empty.\r\n > ℹ This path is an updated version of `/api/catalog_system/pvt/skuseller/changenotification/{sellerId}/{sellerSkuId}`.\r\n\r\n## Example\r\n\r\nLet's say your seller has the ID `123` in the marketplace and you want to inform the marketplace that has been a change in the SKU with ID `700`.\r\n\r\nIn this case, you would have to replace the `sellerId` parameter with the value `123` and the `skuId` parameter with the value `700`. The URL of the request would be the following.\r\n\r\n```\r\nhttps://{{accountName}}.vtexcommercestable.com.br/api/sku-binding/pvt/skuseller/changenotification/123/700\r\n```\r\n\r\n## Response codes\r\n\r\nThe following response codes are possible for this request.\r\n* 200: the SKU whose ID was informed in the URL already exists in the marketplace and was found. The marketplace can now proceed with a fulfillment simulation in order to get updated information about this SKU's inventory and price.\r\n* 403: Failure in the authentication.\r\n* 404: the SKU was not found in the marketplace. The body of the response, in this case, should follow this format: \"Seller StockKeepingUnit `{{skuId}}` not found for this seller id `{{sellerId}}`. This means that the seller can now proceed with sending an offer to the marketplace in order to suggest that this SKU is sold there.\r\n* 429: Failure due to too many requests.",
    })
    .input(
      v.object({
        sellerId: v.pipe(v.string(), v.metadata({ examples: ['101'] })),
        sellerSkuId: v.pipe(v.string(), v.metadata({ examples: ['1'] })),
      }),
    ),
  postSkuBindingPvtSkusellerChangenotificationSkuId: oc
    .route({
      method: 'POST',
      path: '/sku-binding/pvt/skuseller/changenotification/{skuId}',
      tags: ['SKU Bindings'],
      summary: 'Change Notification with SKU ID',
      description:
        'The seller is responsible for suggesting new SKUs to be sold in the VTEX marketplace and also for informing the marketplace about changes in their SKUs that already exist in the marketplace. Both actions start with a catalog notification, which is made by this request.\n\nWith this notification, the seller is telling the marketplace that something has changed about a specific SKU, like price or inventory, or that this is a new SKU that the seller would like to offer to the marketplace.\n\nThe body of the request should be empty.\r\n\r\n > ℹ This path is an updated version of `/api/catalog_system/pvt/skuseller/changenotification/{skuId}`.',
    })
    .input(v.object({ skuId: v.pipe(v.string(), v.metadata({ examples: ['10'] })) })),
  postSkuBindingPvtSkusellerInactivateSellerIdSkuSellerId: oc
    .route({
      method: 'POST',
      path: '/sku-binding/pvt/skuseller/inactivate/{sellerId}/{skuSellerId}',
      tags: ['SKU Bindings'],
      summary: 'Deactivate SKU Binding',
      description:
        'Changes the status of an SKU Binding to inactive, setting `isActive` to `false`.\r\n\r\n  > ℹ This path is an updated version of `/api/catalog_system/pvt/skuseller/inactivate/{sellerId}/{skuSellerId}`.',
    })
    .input(
      v.object({
        sellerId: v.pipe(v.string(), v.metadata({ examples: ['vtxkfj7352'] })),
        skuSellerId: v.pipe(v.string(), v.metadata({ examples: ['71'] })),
      }),
    ),
  postSkuBindingPvtSkusellerInsertion: oc
    .route({
      method: 'POST',
      path: '/sku-binding/pvt/skuseller/insertion',
      tags: ['SKU Bindings'],
      summary: 'Insert SKU Binding',
      description:
        "Creates an SKU Binding, associating a seller's SKU with a marketplace's SKU.\r\n\r\n > ℹ This path is an updated version of `/api/catalog_system/pvt/skuseller/insertion`.",
    })
    .input(
      v.object({
        IsActive: v.pipe(v.boolean(), v.description('Defines if the SKU binding is active.')),
        SellerId: v.pipe(
          v.string(),
          v.description(
            'ID that identifies the seller in the marketplace. It can be the same as the seller name or a unique number. Check the **Sellers management** section in the Admin to get the correct ID.',
          ),
        ),
        SellerStockKeepingUnitId: v.pipe(v.string(), v.description('SKU seller ID.')),
        StockKeepingUnitId: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('SKU ID in the marketplace.'),
        ),
      }),
    ),
  getSkuBindingPvtSkusellerListBysellerIdSellerId: oc
    .route({
      method: 'GET',
      path: '/sku-binding/pvt/skuseller/list/bysellerId/{sellerId}',
      tags: ['SKU Bindings'],
      summary: 'Get all SKU Bindings by Seller ID',
      description:
        'Retrieves a list of SKU Bindings given a specific Seller ID. \r\n\r\n > ℹ This path is an updated version of `/api/catalog_system/pvt/skuseller/list/bysellerId/{sellerId}`.\r\n\r\n## Response body example\r\n\r\n```json\r\n[\r\n    {\r\n        "SellerStockKeepingUnitId": "24",\r\n        "FreightCommissionPercentage": null,\r\n        "ProductCommissionPercentage": null,\r\n        "SellerId": "vtxkfj7352",\r\n        "StockKeepingUnitId": 121,\r\n        "IsActive": true\r\n    }\r\n]\r\n```',
    })
    .input(v.object({ sellerId: v.pipe(v.string(), v.metadata({ examples: ['vtxkfj7352'] })) }))
    .output(
      v.array(
        v.pipe(
          v.partial(
            v.object({
              FreightCommissionPercentage: v.pipe(
                v.nullable(v.number()),
                v.description(
                  'The percentage that must be filled in as agreed between the marketplace and the seller.',
                ),
              ),
              IsActive: v.pipe(v.boolean(), v.description('Defines if the SKU binding is active.')),
              ProductCommissionPercentage: v.pipe(
                v.nullable(v.number()),
                v.description(
                  'The percentage that must be filled in as agreed between the marketplace and the seller. If there is no such commission, please fill in the field with the value: `0.00`.',
                ),
              ),
              SellerId: v.pipe(
                v.string(),
                v.description(
                  'ID that identifies the seller in the marketplace. It can be the same as the seller name or a unique number. Check the **Sellers management** section in the Admin to get the correct ID.',
                ),
              ),
              SellerStockKeepingUnitId: v.pipe(
                v.string(),
                v.description("SKU ID in the seller's store."),
              ),
              StockKeepingUnitId: v.pipe(
                v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
                v.description('SKU ID in the marketplace.'),
              ),
            }),
          ),
          v.metadata({
            examples: [
              {
                FreightCommissionPercentage: null,
                IsActive: true,
                ProductCommissionPercentage: null,
                SellerId: 'vtxkfj7352',
                SellerStockKeepingUnitId: '24',
                StockKeepingUnitId: 121,
              },
            ],
          }),
        ),
      ),
    ),
  getSkuBindingPvtSkusellerPagedSelleridSellerId: oc
    .route({
      method: 'GET',
      path: '/sku-binding/pvt/skuseller/paged/sellerid/{sellerId}',
      tags: ['SKU Bindings'],
      summary: 'Get paged SKU Bindings by Seller ID',
      description:
        'Retrieves a paged list of SKU Bindings given a specific Seller ID. \r\n\r\n > ℹ This path is an updated version of `/api/catalog_system/pvt/skuseller/paged/sellerid/{sellerId}`.\r\n\r\n## Response body example\r\n\r\n```json\r\n[\r\n    {\r\n        "SellerId": "vtxkfj7352",\r\n        "StockKeepingUnitId": 121,\r\n        "SellerStockKeepingUnitId": "24",\r\n        "IsActive": true,\r\n        "FreightCommissionPercentage": null,\r\n        "ProductCommissionPercentage": null\r\n    },\r\n    {\r\n        "SellerId": "vtxkfj7352",\r\n        "StockKeepingUnitId": 14,\r\n        "SellerStockKeepingUnitId": "60",\r\n        "IsActive": true,\r\n        "FreightCommissionPercentage": null,\r\n        "ProductCommissionPercentage": null\r\n    }\r\n]\r\n```',
    })
    .input(
      v.object({
        sellerId: v.pipe(v.string(), v.metadata({ examples: ['vtxkfj7352'] })),
        page: v.pipe(v.string(), v.metadata({ examples: ['1'] })),
        size: v.pipe(v.string(), v.metadata({ examples: ['2'] })),
      }),
    )
    .output(
      v.array(
        v.pipe(
          v.partial(
            v.object({
              FreightCommissionPercentage: v.pipe(
                v.nullable(v.number()),
                v.description(
                  'The percentage that must be filled in as agreed between the marketplace and the seller.',
                ),
              ),
              IsActive: v.pipe(v.boolean(), v.description('Defines if the SKU binding is active.')),
              ProductCommissionPercentage: v.pipe(
                v.nullable(v.number()),
                v.description(
                  'The percentage that must be filled in as agreed between the marketplace and the seller. If there is no such commission, please fill in the field with the value: `0.00`.',
                ),
              ),
              SellerId: v.pipe(
                v.string(),
                v.description(
                  'ID that identifies the seller in the marketplace. It can be the same as the seller name or a unique number. Check the **Sellers management** section in the Admin to get the correct ID.',
                ),
              ),
              SellerStockKeepingUnitId: v.pipe(
                v.string(),
                v.description("SKU ID in the seller's store."),
              ),
              StockKeepingUnitId: v.pipe(
                v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
                v.description('SKU ID in the marketplace.'),
              ),
            }),
          ),
          v.metadata({
            examples: [
              {
                FreightCommissionPercentage: null,
                IsActive: true,
                ProductCommissionPercentage: null,
                SellerId: 'vtxkfj7352',
                SellerStockKeepingUnitId: '24',
                StockKeepingUnitId: 121,
              },
            ],
          }),
        ),
      ),
    ),
  postSkuBindingPvtSkusellerRemoveSellerIdSellerSkuId: oc
    .route({
      method: 'POST',
      path: '/sku-binding/pvt/skuseller/remove/{sellerId}/{sellerSkuId}',
      tags: ['SKU Bindings'],
      summary: "Remove a seller's SKU Binding",
      description:
        "Remove a seller's SKU binding, given the Seller ID and the SKU ID in the seller's store.\r\n\r\n  > ℹ This path is an updated version of `/api/catalog_system/pvt/skuseller/remove/{sellerId}/{sellerSkuId}`.",
    })
    .input(
      v.object({
        sellerId: v.pipe(v.string(), v.metadata({ examples: ['vtxkfj7352'] })),
        sellerSkuId: v.pipe(v.string(), v.metadata({ examples: ['71'] })),
      }),
    ),
  getSkuBindingPvtSkusellerSellerIdSellerSkuId: oc
    .route({
      method: 'GET',
      path: '/sku-binding/pvt/skuseller/{sellerId}/{sellerSkuId}',
      tags: ['SKU Bindings'],
      summary: "Get details of a seller's SKU",
      description:
        'Retrieves the details of a seller\'s SKU given a seller ID and the SKU ID in the seller\'s store. \r\n\r\n > ℹ This path is an updated version of `/api/catalog_system/pvt/skuseller/{sellerId}/{sellerSkuId}`.\r\n\r\n## Response body example\r\n\r\n```json\r\n{\r\n    "IsPersisted": true,\r\n    "IsRemoved": false,\r\n    "SkuSellerId": 102,\r\n    "UpdateDate": "2021-04-12T20:06:59.413Z",\r\n    "RequestedUpdateDate": null,\r\n    "SellerStockKeepingUnitId": "71",\r\n    "SellerId": "vtxkfj7352",\r\n    "StockKeepingUnitId": 1,\r\n    "IsActive": true\r\n}\r\n```',
    })
    .input(
      v.object({
        sellerId: v.pipe(v.string(), v.metadata({ examples: ['101'] })),
        sellerSkuId: v.pipe(v.string(), v.metadata({ examples: ['1'] })),
      }),
    )
    .output(
      v.pipe(
        v.object({
          IsActive: v.pipe(v.boolean(), v.description('Defines if the SKU binding is active.')),
          IsPersisted: v.pipe(v.boolean(), v.description('Defines if the seller is persisted.')),
          IsRemoved: v.pipe(v.boolean(), v.description('Defines if the seller is removed.')),
          RequestedUpdateDate: v.pipe(
            v.nullable(v.string()),
            v.description(
              'Date when an SKU binding update was requested for the last time, in UTC format.',
            ),
          ),
          SellerId: v.pipe(
            v.string(),
            v.description(
              'ID that identifies the seller in the marketplace. It can be the same as the seller name or a unique number. Check the **Sellers management** section in the Admin to get the correct ID.',
            ),
          ),
          SellerStockKeepingUnitId: v.pipe(v.string(), v.description('SKU seller ID.')),
          SkuSellerId: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description("SKU ID in the seller's store."),
          ),
          StockKeepingUnitId: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description('SKU ID in the VTEX marketplace.'),
          ),
          UpdateDate: v.pipe(
            v.string(),
            v.description(
              'Date when the SKU binding was updated for the last time, in UTC format.',
            ),
          ),
        }),
        v.metadata({
          examples: [
            {
              IsActive: true,
              IsPersisted: true,
              IsRemoved: false,
              RequestedUpdateDate: null,
              SellerId: 'myseller',
              SellerStockKeepingUnitId: '502',
              SkuSellerId: 799,
              StockKeepingUnitId: 50,
              UpdateDate: '2018-10-11T04:52:42.1',
            },
          ],
        }),
      ),
    ),
  putSkuBindingPvtSkusellerSellerIdSellerSkuId: oc
    .route({
      method: 'PUT',
      path: '/sku-binding/pvt/skuseller/{sellerId}/{sellerSkuId}',
      tags: ['SKU Bindings'],
      summary: "Bind a seller's SKU to another SKU",
      description:
        'Associates a seller\'s SKU to another marketplace SKU.\r\n\r\n > ℹ This path is an updated version of `/api/catalog_system/pvt/skuseller/{sellerId}/{sellerSkuId}`.\r\n\r\n## Request body example\r\n\r\n```json\r\n{\r\n    "StockKeepingUnitId": 1\r\n}\r\n```',
      successStatus: 204,
    })
    .input(
      v.object({
        sellerId: v.pipe(v.string(), v.metadata({ examples: ['101'] })),
        sellerSkuId: v.pipe(v.string(), v.metadata({ examples: ['1'] })),
        StockKeepingUnitId: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('SKU ID in the marketplace.'),
          v.metadata({ examples: [1] }),
        ),
      }),
    ),
}
