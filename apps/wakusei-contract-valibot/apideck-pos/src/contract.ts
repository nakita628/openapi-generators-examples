import { oc } from '@orpc/contract'
import * as v from 'valibot'
import {
  ActiveSchema,
  AddressSchema,
  AvailableSchema,
  CreateItemResponseSchema,
  CreateLocationResponseSchema,
  CreateMerchantResponseSchema,
  CreateModifierGroupResponseSchema,
  CreateModifierResponseSchema,
  CreateOrderResponseSchema,
  CreateOrderTypeResponseSchema,
  CreatePosPaymentResponseSchema,
  CreateTenderResponseSchema,
  CreatedAtSchema,
  CreatedBySchema,
  CurrencySchema,
  DeleteItemResponseSchema,
  DeleteLocationResponseSchema,
  DeleteMerchantResponseSchema,
  DeleteModifierGroupResponseSchema,
  DeleteModifierResponseSchema,
  DeleteOrderResponseSchema,
  DeleteOrderTypeResponseSchema,
  DeletePosPaymentResponseSchema,
  DeleteTenderResponseSchema,
  DeletedSchema,
  EmailSchema,
  GetItemResponseSchema,
  GetItemsResponseSchema,
  GetLocationResponseSchema,
  GetLocationsResponseSchema,
  GetMerchantResponseSchema,
  GetMerchantsResponseSchema,
  GetModifierGroupResponseSchema,
  GetModifierGroupsResponseSchema,
  GetModifierResponseSchema,
  GetModifiersResponseSchema,
  GetOrderResponseSchema,
  GetOrderTypeResponseSchema,
  GetOrderTypesResponseSchema,
  GetOrdersResponseSchema,
  GetPosPaymentResponseSchema,
  GetPosPaymentsResponseSchema,
  GetTenderResponseSchema,
  GetTendersResponseSchema,
  HiddenSchema,
  IdSchema,
  IdempotencyKeySchema,
  ModifierGroupFilterSchema,
  PaymentCardSchema,
  PercentageSchema,
  PhoneNumberSchema,
  PosBankAccountSchema,
  QuantitySchema,
  RowVersionSchema,
  SequenceSchema,
  ServiceChargeSchema,
  ServiceChargesSchema,
  UnitPriceSchema,
  UpdateItemResponseSchema,
  UpdateLocationResponseSchema,
  UpdateMerchantResponseSchema,
  UpdateModifierGroupResponseSchema,
  UpdateModifierResponseSchema,
  UpdateOrderResponseSchema,
  UpdateOrderTypeResponseSchema,
  UpdatePosPaymentResponseSchema,
  UpdateTenderResponseSchema,
  UpdatedAtSchema,
  UpdatedBySchema,
  VersionSchema,
} from './components'

export const contract = {
  getPosItems: oc
    .route({
      method: 'GET',
      path: '/pos/items',
      tags: ['Items'],
      summary: 'List Items',
      description: 'List Items',
      successDescription: 'Items',
    })
    .input(
      v.object({
        raw: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        cursor: v.optional(v.nullable(v.string())),
        limit: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 200 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(200),
              ),
              '20',
            ),
            v.metadata({ default: 20 }),
          ),
        ),
        fields: v.optional(v.nullable(v.string())),
      }),
    )
    .output(GetItemsResponseSchema),
  postPosItems: oc
    .route({
      method: 'POST',
      path: '/pos/items',
      tags: ['Items'],
      summary: 'Create Item',
      description: 'Create Item',
      successStatus: 201,
      successDescription: 'Items',
    })
    .input(
      v.object({
        raw: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        abbreviation: v.optional(v.pipe(v.string(), v.metadata({ examples: ['Ch'] }))),
        absent_at_location_ids: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'A list of locations where the object is not present, even if present_at_all_locations is true. This can include locations that are deactivated.',
            ),
            v.metadata({ examples: [['12345', '67890']] }),
          ),
        ),
        available: v.optional(AvailableSchema),
        available_for_pickup: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [false] }))),
        available_online: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [false] }))),
        categories: v.optional(
          v.pipe(
            v.array(
              v.partial(v.object({ id: IdSchema, image_ids: v.array(IdSchema), name: v.string() })),
            ),
            v.metadata({
              examples: [[{ id: '12345', image_ids: ['12345', '67890'], name: 'Food' }]],
            }),
          ),
        ),
        code: v.optional(
          v.pipe(
            v.string(),
            v.description('Product code, e.g. UPC or EAN'),
            v.metadata({ examples: ['11910345'] }),
          ),
        ),
        cost: v.optional(v.pipe(v.number(), v.metadata({ examples: [2] }))),
        created_at: v.optional(CreatedAtSchema),
        created_by: v.optional(CreatedBySchema),
        deleted: v.optional(DeletedSchema),
        description: v.optional(v.pipe(v.string(), v.metadata({ examples: ['Hot Chocolate'] }))),
        hidden: v.optional(HiddenSchema),
        id: v.optional(v.pipe(v.string(), v.metadata({ examples: ['#cocoa'] }))),
        idempotency_key: v.optional(IdempotencyKeySchema),
        modifier_groups: v.optional(
          v.pipe(
            v.array(v.partial(v.object({ id: IdSchema }))),
            v.metadata({ examples: [[{ id: '12345' }]] }),
          ),
        ),
        name: v.pipe(v.string(), v.metadata({ examples: ['Cocoa'] })),
        options: v.optional(
          v.pipe(
            v.array(
              v.partial(
                v.object({
                  attribute_id: v.pipe(v.string(), v.metadata({ examples: ['12345'] })),
                  id: v.pipe(v.string(), v.metadata({ examples: ['12345'] })),
                  name: v.pipe(v.string(), v.metadata({ examples: ['Option 1'] })),
                }),
              ),
            ),
            v.description("List of options pertaining to this item's attribute variation"),
          ),
        ),
        present_at_all_locations: v.optional(
          v.pipe(v.boolean(), v.metadata({ examples: [false] })),
        ),
        price_amount: v.optional(v.pipe(v.number(), v.metadata({ examples: [10] }))),
        price_currency: v.optional(CurrencySchema),
        pricing_type: v.optional(
          v.pipe(
            v.picklist(['fixed', 'variable', 'per_unit', 'other']),
            v.metadata({ examples: ['fixed'] }),
          ),
        ),
        product_type: v.optional(
          v.pipe(v.picklist(['regular', 'other']), v.metadata({ examples: ['regular'] })),
        ),
        sku: v.optional(
          v.pipe(
            v.string(),
            v.description('SKU of the item'),
            v.metadata({ examples: ['11910345'] }),
          ),
        ),
        tax_ids: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description('A list of Tax IDs for the product.'),
            v.metadata({ examples: [['12345', '67890']] }),
          ),
        ),
        updated_at: v.optional(UpdatedAtSchema),
        updated_by: v.optional(UpdatedBySchema),
        variations: v.optional(
          v.pipe(
            v.array(
              v.partial(
                v.object({
                  created_at: CreatedAtSchema,
                  id: IdSchema,
                  item_id: IdSchema,
                  name: v.pipe(v.string(), v.metadata({ examples: ['Variation'] })),
                  present_at_all_locations: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
                  price_amount: v.pipe(v.number(), v.metadata({ examples: [10] })),
                  price_currency: CurrencySchema,
                  pricing_type: v.pipe(
                    v.picklist(['fixed', 'variable', 'other']),
                    v.metadata({ examples: ['fixed'] }),
                  ),
                  sequence: SequenceSchema,
                  sku: v.pipe(v.string(), v.metadata({ examples: ['11910345'] })),
                  stockable: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
                  updated_at: UpdatedAtSchema,
                  version: UpdatedBySchema,
                }),
              ),
            ),
            v.metadata({
              examples: [
                [
                  {
                    id: '12345',
                    image_ids: ['12345', '67890'],
                    item_id: '12345',
                    name: 'Food',
                    price_amount: 10,
                    price_currency: 'USD',
                    pricing_type: 'fixed',
                    sequence: 0,
                    sku: '11910345',
                  },
                ],
              ],
            }),
          ),
        ),
        version: v.optional(UpdatedBySchema),
      }),
    )
    .output(CreateItemResponseSchema),
  getPosItemsId: oc
    .route({
      method: 'GET',
      path: '/pos/items/{id}',
      tags: ['Items'],
      summary: 'Get Item',
      description: 'Get Item',
      successDescription: 'Items',
    })
    .input(
      v.object({
        id: v.string(),
        raw: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        fields: v.optional(v.nullable(v.string())),
      }),
    )
    .output(GetItemResponseSchema),
  deletePosItemsId: oc
    .route({
      method: 'DELETE',
      path: '/pos/items/{id}',
      tags: ['Items'],
      summary: 'Delete Item',
      description: 'Delete Item',
      successDescription: 'Items',
    })
    .input(
      v.object({
        id: v.string(),
        raw: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
      }),
    )
    .output(DeleteItemResponseSchema),
  patchPosItemsId: oc
    .route({
      method: 'PATCH',
      path: '/pos/items/{id}',
      tags: ['Items'],
      summary: 'Update Item',
      description: 'Update Item',
      successDescription: 'Items',
    })
    .input(
      v.object({
        id: v.string(),
        raw: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        abbreviation: v.optional(v.pipe(v.string(), v.metadata({ examples: ['Ch'] }))),
        absent_at_location_ids: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'A list of locations where the object is not present, even if present_at_all_locations is true. This can include locations that are deactivated.',
            ),
            v.metadata({ examples: [['12345', '67890']] }),
          ),
        ),
        available: v.optional(AvailableSchema),
        available_for_pickup: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [false] }))),
        available_online: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [false] }))),
        categories: v.optional(
          v.pipe(
            v.array(
              v.partial(v.object({ id: IdSchema, image_ids: v.array(IdSchema), name: v.string() })),
            ),
            v.metadata({
              examples: [[{ id: '12345', image_ids: ['12345', '67890'], name: 'Food' }]],
            }),
          ),
        ),
        code: v.optional(
          v.pipe(
            v.string(),
            v.description('Product code, e.g. UPC or EAN'),
            v.metadata({ examples: ['11910345'] }),
          ),
        ),
        cost: v.optional(v.pipe(v.number(), v.metadata({ examples: [2] }))),
        created_at: v.optional(CreatedAtSchema),
        created_by: v.optional(CreatedBySchema),
        deleted: v.optional(DeletedSchema),
        description: v.optional(v.pipe(v.string(), v.metadata({ examples: ['Hot Chocolate'] }))),
        hidden: v.optional(HiddenSchema),
        idempotency_key: v.optional(IdempotencyKeySchema),
        modifier_groups: v.optional(
          v.pipe(
            v.array(v.partial(v.object({ id: IdSchema }))),
            v.metadata({ examples: [[{ id: '12345' }]] }),
          ),
        ),
        name: v.pipe(v.string(), v.metadata({ examples: ['Cocoa'] })),
        options: v.optional(
          v.pipe(
            v.array(
              v.partial(
                v.object({
                  attribute_id: v.pipe(v.string(), v.metadata({ examples: ['12345'] })),
                  id: v.pipe(v.string(), v.metadata({ examples: ['12345'] })),
                  name: v.pipe(v.string(), v.metadata({ examples: ['Option 1'] })),
                }),
              ),
            ),
            v.description("List of options pertaining to this item's attribute variation"),
          ),
        ),
        present_at_all_locations: v.optional(
          v.pipe(v.boolean(), v.metadata({ examples: [false] })),
        ),
        price_amount: v.optional(v.pipe(v.number(), v.metadata({ examples: [10] }))),
        price_currency: v.optional(CurrencySchema),
        pricing_type: v.optional(
          v.pipe(
            v.picklist(['fixed', 'variable', 'per_unit', 'other']),
            v.metadata({ examples: ['fixed'] }),
          ),
        ),
        product_type: v.optional(
          v.pipe(v.picklist(['regular', 'other']), v.metadata({ examples: ['regular'] })),
        ),
        sku: v.optional(
          v.pipe(
            v.string(),
            v.description('SKU of the item'),
            v.metadata({ examples: ['11910345'] }),
          ),
        ),
        tax_ids: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description('A list of Tax IDs for the product.'),
            v.metadata({ examples: [['12345', '67890']] }),
          ),
        ),
        updated_at: v.optional(UpdatedAtSchema),
        updated_by: v.optional(UpdatedBySchema),
        variations: v.optional(
          v.pipe(
            v.array(
              v.partial(
                v.object({
                  created_at: CreatedAtSchema,
                  id: IdSchema,
                  item_id: IdSchema,
                  name: v.pipe(v.string(), v.metadata({ examples: ['Variation'] })),
                  present_at_all_locations: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
                  price_amount: v.pipe(v.number(), v.metadata({ examples: [10] })),
                  price_currency: CurrencySchema,
                  pricing_type: v.pipe(
                    v.picklist(['fixed', 'variable', 'other']),
                    v.metadata({ examples: ['fixed'] }),
                  ),
                  sequence: SequenceSchema,
                  sku: v.pipe(v.string(), v.metadata({ examples: ['11910345'] })),
                  stockable: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
                  updated_at: UpdatedAtSchema,
                  version: UpdatedBySchema,
                }),
              ),
            ),
            v.metadata({
              examples: [
                [
                  {
                    id: '12345',
                    image_ids: ['12345', '67890'],
                    item_id: '12345',
                    name: 'Food',
                    price_amount: 10,
                    price_currency: 'USD',
                    pricing_type: 'fixed',
                    sequence: 0,
                    sku: '11910345',
                  },
                ],
              ],
            }),
          ),
        ),
        version: v.optional(UpdatedBySchema),
      }),
    )
    .output(UpdateItemResponseSchema),
  getPosLocations: oc
    .route({
      method: 'GET',
      path: '/pos/locations',
      tags: ['Locations'],
      summary: 'List Locations',
      description: 'List Locations',
      successDescription: 'Locations',
    })
    .input(
      v.object({
        raw: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        cursor: v.optional(v.nullable(v.string())),
        limit: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 200 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(200),
              ),
              '20',
            ),
            v.metadata({ default: 20 }),
          ),
        ),
        fields: v.optional(v.nullable(v.string())),
      }),
    )
    .output(GetLocationsResponseSchema),
  postPosLocations: oc
    .route({
      method: 'POST',
      path: '/pos/locations',
      tags: ['Locations'],
      summary: 'Create Location',
      description: 'Create Location',
      successStatus: 201,
      successDescription: 'Locations',
    })
    .input(
      v.object({
        raw: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        address: v.optional(AddressSchema),
        business_name: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('The business name of the location'),
            v.metadata({ examples: ['Dunkin Donuts LLC'] }),
          ),
        ),
        created_at: v.optional(CreatedAtSchema),
        created_by: v.optional(CreatedBySchema),
        currency: v.optional(CurrencySchema),
        id: v.optional(IdSchema),
        merchant_id: v.optional(v.pipe(v.string(), v.metadata({ examples: ['12345'] }))),
        name: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('The name of the location'),
            v.metadata({ examples: ['Dunkin Donuts'] }),
          ),
        ),
        status: v.optional(
          v.pipe(
            v.nullable(v.picklist(['active', 'inactive', 'other'])),
            v.description('Status of this location.'),
            v.metadata({ examples: ['active'] }),
          ),
        ),
        updated_at: v.optional(UpdatedAtSchema),
        updated_by: v.optional(UpdatedBySchema),
      }),
    )
    .output(CreateLocationResponseSchema),
  getPosLocationsId: oc
    .route({
      method: 'GET',
      path: '/pos/locations/{id}',
      tags: ['Locations'],
      summary: 'Get Location',
      description: 'Get Location',
      successDescription: 'Locations',
    })
    .input(
      v.object({
        id: v.string(),
        raw: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        fields: v.optional(v.nullable(v.string())),
      }),
    )
    .output(GetLocationResponseSchema),
  deletePosLocationsId: oc
    .route({
      method: 'DELETE',
      path: '/pos/locations/{id}',
      tags: ['Locations'],
      summary: 'Delete Location',
      description: 'Delete Location',
      successDescription: 'Locations',
    })
    .input(
      v.object({
        id: v.string(),
        raw: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
      }),
    )
    .output(DeleteLocationResponseSchema),
  patchPosLocationsId: oc
    .route({
      method: 'PATCH',
      path: '/pos/locations/{id}',
      tags: ['Locations'],
      summary: 'Update Location',
      description: 'Update Location',
      successDescription: 'Locations',
    })
    .input(
      v.object({
        id: v.string(),
        raw: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        address: v.optional(AddressSchema),
        business_name: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('The business name of the location'),
            v.metadata({ examples: ['Dunkin Donuts LLC'] }),
          ),
        ),
        created_at: v.optional(CreatedAtSchema),
        created_by: v.optional(CreatedBySchema),
        currency: v.optional(CurrencySchema),
        merchant_id: v.optional(v.pipe(v.string(), v.metadata({ examples: ['12345'] }))),
        name: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('The name of the location'),
            v.metadata({ examples: ['Dunkin Donuts'] }),
          ),
        ),
        status: v.optional(
          v.pipe(
            v.nullable(v.picklist(['active', 'inactive', 'other'])),
            v.description('Status of this location.'),
            v.metadata({ examples: ['active'] }),
          ),
        ),
        updated_at: v.optional(UpdatedAtSchema),
        updated_by: v.optional(UpdatedBySchema),
      }),
    )
    .output(UpdateLocationResponseSchema),
  getPosMerchants: oc
    .route({
      method: 'GET',
      path: '/pos/merchants',
      tags: ['Merchants'],
      summary: 'List Merchants',
      description: 'List Merchants',
      successDescription: 'Merchants',
    })
    .input(
      v.object({
        raw: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        cursor: v.optional(v.nullable(v.string())),
        limit: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 200 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(200),
              ),
              '20',
            ),
            v.metadata({ default: 20 }),
          ),
        ),
        fields: v.optional(v.nullable(v.string())),
      }),
    )
    .output(GetMerchantsResponseSchema),
  postPosMerchants: oc
    .route({
      method: 'POST',
      path: '/pos/merchants',
      tags: ['Merchants'],
      summary: 'Create Merchant',
      description: 'Create Merchant',
      successStatus: 201,
      successDescription: 'Merchants',
    })
    .input(
      v.object({
        raw: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        address: v.optional(AddressSchema),
        created_at: v.optional(CreatedAtSchema),
        created_by: v.optional(CreatedBySchema),
        currency: v.optional(CurrencySchema),
        id: v.optional(IdSchema),
        language: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('language code according to ISO 639-1. For the United States - EN'),
            v.metadata({ examples: ['EN'] }),
          ),
        ),
        main_location_id: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('The main location ID of the merchant'),
            v.metadata({ examples: ['12345'] }),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('The name of the merchant'),
            v.metadata({ examples: ['Dunkin Donuts'] }),
          ),
        ),
        owner_id: v.optional(v.pipe(v.string(), v.metadata({ examples: ['12345'] }))),
        service_charges: v.optional(v.array(ServiceChargeSchema)),
        status: v.optional(
          v.pipe(
            v.nullable(v.picklist(['active', 'inactive', 'other'])),
            v.description('Status of this merchant.'),
            v.metadata({ examples: ['active'] }),
          ),
        ),
        updated_at: v.optional(UpdatedAtSchema),
        updated_by: v.optional(UpdatedBySchema),
      }),
    )
    .output(CreateMerchantResponseSchema),
  getPosMerchantsId: oc
    .route({
      method: 'GET',
      path: '/pos/merchants/{id}',
      tags: ['Merchants'],
      summary: 'Get Merchant',
      description: 'Get Merchant',
      successDescription: 'Merchants',
    })
    .input(
      v.object({
        id: v.string(),
        raw: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        fields: v.optional(v.nullable(v.string())),
      }),
    )
    .output(GetMerchantResponseSchema),
  deletePosMerchantsId: oc
    .route({
      method: 'DELETE',
      path: '/pos/merchants/{id}',
      tags: ['Merchants'],
      summary: 'Delete Merchant',
      description: 'Delete Merchant',
      successDescription: 'Merchants',
    })
    .input(
      v.object({
        id: v.string(),
        raw: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
      }),
    )
    .output(DeleteMerchantResponseSchema),
  patchPosMerchantsId: oc
    .route({
      method: 'PATCH',
      path: '/pos/merchants/{id}',
      tags: ['Merchants'],
      summary: 'Update Merchant',
      description: 'Update Merchant',
      successDescription: 'Merchants',
    })
    .input(
      v.object({
        id: v.string(),
        raw: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        address: v.optional(AddressSchema),
        created_at: v.optional(CreatedAtSchema),
        created_by: v.optional(CreatedBySchema),
        currency: v.optional(CurrencySchema),
        language: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('language code according to ISO 639-1. For the United States - EN'),
            v.metadata({ examples: ['EN'] }),
          ),
        ),
        main_location_id: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('The main location ID of the merchant'),
            v.metadata({ examples: ['12345'] }),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('The name of the merchant'),
            v.metadata({ examples: ['Dunkin Donuts'] }),
          ),
        ),
        owner_id: v.optional(v.pipe(v.string(), v.metadata({ examples: ['12345'] }))),
        service_charges: v.optional(v.array(ServiceChargeSchema)),
        status: v.optional(
          v.pipe(
            v.nullable(v.picklist(['active', 'inactive', 'other'])),
            v.description('Status of this merchant.'),
            v.metadata({ examples: ['active'] }),
          ),
        ),
        updated_at: v.optional(UpdatedAtSchema),
        updated_by: v.optional(UpdatedBySchema),
      }),
    )
    .output(UpdateMerchantResponseSchema),
  getPosModifierGroups: oc
    .route({
      method: 'GET',
      path: '/pos/modifier-groups',
      tags: ['Modifier Groups'],
      summary: 'List Modifier Groups',
      description: 'List Modifier Groups',
      successDescription: 'ModifierGroups',
    })
    .input(
      v.object({
        raw: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        cursor: v.optional(v.nullable(v.string())),
        limit: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 200 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(200),
              ),
              '20',
            ),
            v.metadata({ default: 20 }),
          ),
        ),
        fields: v.optional(v.nullable(v.string())),
      }),
    )
    .output(GetModifierGroupsResponseSchema),
  postPosModifierGroups: oc
    .route({
      method: 'POST',
      path: '/pos/modifier-groups',
      tags: ['Modifier Groups'],
      summary: 'Create Modifier Group',
      description: 'Create Modifier Group',
      successStatus: 201,
      successDescription: 'ModifierGroups',
    })
    .input(
      v.object({
        raw: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        alternate_name: v.optional(v.pipe(v.string(), v.metadata({ examples: ['Modifier New'] }))),
        created_at: v.optional(CreatedAtSchema),
        created_by: v.optional(CreatedBySchema),
        deleted: v.optional(DeletedSchema),
        id: v.optional(IdSchema),
        maximum_allowed: v.optional(
          v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [5] })),
        ),
        minimum_required: v.optional(
          v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
        ),
        modifiers: v.optional(
          v.array(
            v.partial(
              v.object({
                alternate_name: v.pipe(v.string(), v.metadata({ examples: ['Modifier New'] })),
                available: AvailableSchema,
                currency: CurrencySchema,
                id: v.pipe(v.string(), v.metadata({ examples: ['12345'] })),
                name: v.pipe(v.string(), v.metadata({ examples: ['Modifier'] })),
                price_amount: v.pipe(v.number(), v.metadata({ examples: [10] })),
              }),
            ),
          ),
        ),
        name: v.optional(v.pipe(v.string(), v.metadata({ examples: ['Modifier'] }))),
        present_at_all_locations: v.optional(
          v.pipe(v.boolean(), v.metadata({ examples: [false] })),
        ),
        row_version: v.optional(RowVersionSchema),
        selection_type: v.optional(
          v.pipe(v.picklist(['single', 'multiple']), v.metadata({ examples: ['single'] })),
        ),
        updated_at: v.optional(UpdatedAtSchema),
        updated_by: v.optional(UpdatedBySchema),
      }),
    )
    .output(CreateModifierGroupResponseSchema),
  getPosModifierGroupsId: oc
    .route({
      method: 'GET',
      path: '/pos/modifier-groups/{id}',
      tags: ['Modifier Groups'],
      summary: 'Get Modifier Group',
      description: 'Get Modifier Group',
      successDescription: 'ModifierGroups',
    })
    .input(
      v.object({
        id: v.string(),
        raw: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        fields: v.optional(v.nullable(v.string())),
      }),
    )
    .output(GetModifierGroupResponseSchema),
  deletePosModifierGroupsId: oc
    .route({
      method: 'DELETE',
      path: '/pos/modifier-groups/{id}',
      tags: ['Modifier Groups'],
      summary: 'Delete Modifier Group',
      description: 'Delete Modifier Group',
      successDescription: 'ModifierGroups',
    })
    .input(
      v.object({
        id: v.string(),
        raw: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
      }),
    )
    .output(DeleteModifierGroupResponseSchema),
  patchPosModifierGroupsId: oc
    .route({
      method: 'PATCH',
      path: '/pos/modifier-groups/{id}',
      tags: ['Modifier Groups'],
      summary: 'Update Modifier Group',
      description: 'Update Modifier Group',
      successDescription: 'ModifierGroups',
    })
    .input(
      v.object({
        id: v.string(),
        raw: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        alternate_name: v.optional(v.pipe(v.string(), v.metadata({ examples: ['Modifier New'] }))),
        created_at: v.optional(CreatedAtSchema),
        created_by: v.optional(CreatedBySchema),
        deleted: v.optional(DeletedSchema),
        maximum_allowed: v.optional(
          v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [5] })),
        ),
        minimum_required: v.optional(
          v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
        ),
        modifiers: v.optional(
          v.array(
            v.partial(
              v.object({
                alternate_name: v.pipe(v.string(), v.metadata({ examples: ['Modifier New'] })),
                available: AvailableSchema,
                currency: CurrencySchema,
                id: v.pipe(v.string(), v.metadata({ examples: ['12345'] })),
                name: v.pipe(v.string(), v.metadata({ examples: ['Modifier'] })),
                price_amount: v.pipe(v.number(), v.metadata({ examples: [10] })),
              }),
            ),
          ),
        ),
        name: v.optional(v.pipe(v.string(), v.metadata({ examples: ['Modifier'] }))),
        present_at_all_locations: v.optional(
          v.pipe(v.boolean(), v.metadata({ examples: [false] })),
        ),
        row_version: v.optional(RowVersionSchema),
        selection_type: v.optional(
          v.pipe(v.picklist(['single', 'multiple']), v.metadata({ examples: ['single'] })),
        ),
        updated_at: v.optional(UpdatedAtSchema),
        updated_by: v.optional(UpdatedBySchema),
      }),
    )
    .output(UpdateModifierGroupResponseSchema),
  getPosModifiers: oc
    .route({
      method: 'GET',
      path: '/pos/modifiers',
      tags: ['Modifiers'],
      summary: 'List Modifiers',
      description: 'List Modifiers',
      successDescription: 'Modifiers',
    })
    .input(
      v.object({
        raw: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        cursor: v.optional(v.nullable(v.string())),
        limit: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 200 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(200),
              ),
              '20',
            ),
            v.metadata({ default: 20 }),
          ),
        ),
        fields: v.optional(v.nullable(v.string())),
      }),
    )
    .output(GetModifiersResponseSchema),
  postPosModifiers: oc
    .route({
      method: 'POST',
      path: '/pos/modifiers',
      tags: ['Modifiers'],
      summary: 'Create Modifier',
      description: 'Create Modifier',
      successStatus: 201,
      successDescription: 'Modifiers',
    })
    .input(
      v.object({
        raw: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        alternate_name: v.optional(v.pipe(v.string(), v.metadata({ examples: ['Modifier New'] }))),
        available: v.optional(AvailableSchema),
        created_at: v.optional(CreatedAtSchema),
        created_by: v.optional(CreatedBySchema),
        currency: v.optional(CurrencySchema),
        id: v.optional(IdSchema),
        idempotency_key: v.optional(IdempotencyKeySchema),
        modifier_group_id: v.pipe(v.string(), v.metadata({ examples: ['123'] })),
        name: v.pipe(v.string(), v.metadata({ examples: ['Modifier'] })),
        price_amount: v.optional(v.pipe(v.number(), v.metadata({ examples: [10] }))),
        updated_at: v.optional(UpdatedAtSchema),
        updated_by: v.optional(UpdatedBySchema),
      }),
    )
    .output(CreateModifierResponseSchema),
  getPosModifiersId: oc
    .route({
      method: 'GET',
      path: '/pos/modifiers/{id}',
      tags: ['Modifiers'],
      summary: 'Get Modifier',
      description: 'Get Modifier',
      successDescription: 'Modifiers',
    })
    .input(
      v.object({
        id: v.string(),
        raw: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        filter: v.optional(ModifierGroupFilterSchema),
        fields: v.optional(v.nullable(v.string())),
      }),
    )
    .output(GetModifierResponseSchema),
  deletePosModifiersId: oc
    .route({
      method: 'DELETE',
      path: '/pos/modifiers/{id}',
      tags: ['Modifiers'],
      summary: 'Delete Modifier',
      description: 'Delete Modifier',
      successDescription: 'Modifiers',
    })
    .input(
      v.object({
        id: v.string(),
        raw: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        filter: v.optional(ModifierGroupFilterSchema),
      }),
    )
    .output(DeleteModifierResponseSchema),
  patchPosModifiersId: oc
    .route({
      method: 'PATCH',
      path: '/pos/modifiers/{id}',
      tags: ['Modifiers'],
      summary: 'Update Modifier',
      description: 'Update Modifier',
      successDescription: 'Modifiers',
    })
    .input(
      v.object({
        id: v.string(),
        raw: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        alternate_name: v.optional(v.pipe(v.string(), v.metadata({ examples: ['Modifier New'] }))),
        available: v.optional(AvailableSchema),
        created_at: v.optional(CreatedAtSchema),
        created_by: v.optional(CreatedBySchema),
        currency: v.optional(CurrencySchema),
        idempotency_key: v.optional(IdempotencyKeySchema),
        modifier_group_id: v.pipe(v.string(), v.metadata({ examples: ['123'] })),
        name: v.pipe(v.string(), v.metadata({ examples: ['Modifier'] })),
        price_amount: v.optional(v.pipe(v.number(), v.metadata({ examples: [10] }))),
        updated_at: v.optional(UpdatedAtSchema),
        updated_by: v.optional(UpdatedBySchema),
      }),
    )
    .output(UpdateModifierResponseSchema),
  getPosOrderTypes: oc
    .route({
      method: 'GET',
      path: '/pos/order-types',
      tags: ['Order Types'],
      summary: 'List Order Types',
      description: 'List Order Types',
      successDescription: 'OrderTypes',
    })
    .input(
      v.object({
        raw: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        cursor: v.optional(v.nullable(v.string())),
        limit: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 200 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(200),
              ),
              '20',
            ),
            v.metadata({ default: 20 }),
          ),
        ),
        fields: v.optional(v.nullable(v.string())),
      }),
    )
    .output(GetOrderTypesResponseSchema),
  postPosOrderTypes: oc
    .route({
      method: 'POST',
      path: '/pos/order-types',
      tags: ['Order Types'],
      summary: 'Create Order Type',
      description: 'Create Order Type',
      successStatus: 201,
      successDescription: 'OrderTypes',
    })
    .input(
      v.object({
        raw: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        created_at: v.optional(CreatedAtSchema),
        created_by: v.optional(CreatedBySchema),
        default: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [true] }))),
        id: v.optional(IdSchema),
        name: v.optional(v.pipe(v.string(), v.metadata({ examples: ['Default order type'] }))),
        updated_at: v.optional(UpdatedAtSchema),
        updated_by: v.optional(UpdatedBySchema),
      }),
    )
    .output(CreateOrderTypeResponseSchema),
  getPosOrderTypesId: oc
    .route({
      method: 'GET',
      path: '/pos/order-types/{id}',
      tags: ['Order Types'],
      summary: 'Get Order Type',
      description: 'Get Order Type',
      successDescription: 'OrderTypes',
    })
    .input(
      v.object({
        id: v.string(),
        raw: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        fields: v.optional(v.nullable(v.string())),
      }),
    )
    .output(GetOrderTypeResponseSchema),
  deletePosOrderTypesId: oc
    .route({
      method: 'DELETE',
      path: '/pos/order-types/{id}',
      tags: ['Order Types'],
      summary: 'Delete Order Type',
      description: 'Delete Order Type',
      successDescription: 'OrderTypes',
    })
    .input(
      v.object({
        id: v.string(),
        raw: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
      }),
    )
    .output(DeleteOrderTypeResponseSchema),
  patchPosOrderTypesId: oc
    .route({
      method: 'PATCH',
      path: '/pos/order-types/{id}',
      tags: ['Order Types'],
      summary: 'Update Order Type',
      description: 'Update Order Type',
      successDescription: 'OrderTypes',
    })
    .input(
      v.object({
        id: v.string(),
        raw: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        created_at: v.optional(CreatedAtSchema),
        created_by: v.optional(CreatedBySchema),
        default: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [true] }))),
        name: v.optional(v.pipe(v.string(), v.metadata({ examples: ['Default order type'] }))),
        updated_at: v.optional(UpdatedAtSchema),
        updated_by: v.optional(UpdatedBySchema),
      }),
    )
    .output(UpdateOrderTypeResponseSchema),
  getPosOrders: oc
    .route({
      method: 'GET',
      path: '/pos/orders',
      tags: ['Orders'],
      summary: 'List Orders',
      description: 'List Orders',
      successDescription: 'Orders',
    })
    .input(
      v.object({
        raw: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        cursor: v.optional(v.nullable(v.string())),
        limit: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 200 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(200),
              ),
              '20',
            ),
            v.metadata({ default: 20 }),
          ),
        ),
        location_id: v.optional(v.string()),
        fields: v.optional(v.nullable(v.string())),
      }),
    )
    .output(GetOrdersResponseSchema),
  postPosOrders: oc
    .route({
      method: 'POST',
      path: '/pos/orders',
      tags: ['Orders'],
      summary: 'Create Order',
      description: 'Create Order',
      successStatus: 201,
      successDescription: 'Orders',
    })
    .input(
      v.object({
        raw: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        closed_date: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                ),
              ),
            ),
            v.metadata({ examples: ['2022-08-13'] }),
          ),
        ),
        created_at: v.optional(CreatedAtSchema),
        created_by: v.optional(CreatedBySchema),
        currency: v.optional(CurrencySchema),
        customer_id: v.optional(v.pipe(v.string(), v.metadata({ examples: ['12345'] }))),
        customers: v.optional(
          v.array(
            v.partial(
              v.object({
                emails: v.array(EmailSchema),
                first_name: v.pipe(v.nullable(v.string()), v.metadata({ examples: ['Elon'] })),
                id: v.pipe(v.string(), v.metadata({ examples: ['12345'] })),
                last_name: v.pipe(v.nullable(v.string()), v.metadata({ examples: ['Musk'] })),
                middle_name: v.pipe(v.nullable(v.string()), v.metadata({ examples: ['D.'] })),
                phone_numbers: v.array(PhoneNumberSchema),
              }),
            ),
          ),
        ),
        discounts: v.optional(
          v.array(
            v.partial(
              v.object({
                amount: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [27500] })),
                currency: CurrencySchema,
                id: IdSchema,
                name: v.pipe(v.string(), v.metadata({ examples: ['10% off'] })),
                product_id: IdSchema,
                scope: v.pipe(
                  v.picklist(['order', 'line_item']),
                  v.metadata({ examples: ['order'] }),
                ),
                type: v.pipe(
                  v.picklist(['percentage', 'flat_fee']),
                  v.metadata({ examples: ['percentage'] }),
                ),
              }),
            ),
          ),
        ),
        employee_id: v.optional(v.pipe(v.string(), v.metadata({ examples: ['12345'] }))),
        fulfillments: v.optional(
          v.array(
            v.partial(
              v.object({
                id: v.pipe(v.string(), v.metadata({ examples: ['12345'] })),
                pickup_details: v.partial(
                  v.object({
                    accepted_at: v.pipe(
                      v.nullable(
                        v.pipe(
                          v.string(),
                          v.regex(
                            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                          ),
                        ),
                      ),
                      v.metadata({ examples: ['2020-09-30T07:43:32.000Z'], readOnly: true }),
                    ),
                    auto_complete_duration: v.pipe(
                      v.nullable(v.string()),
                      v.description(
                        "The duration of time after which an open and accepted pickup fulfillment is automatically moved to the COMPLETED state. The duration must be in RFC 3339 format (for example, 'P1W3D').",
                      ),
                      v.metadata({ examples: ['P1W3D'] }),
                    ),
                    cancel_reason: v.pipe(
                      v.nullable(v.string()),
                      v.description('A description of why the pickup was canceled.'),
                      v.metadata({ examples: ['Not hungry'] }),
                    ),
                    canceled_at: v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ),
                      v.description(
                        'Indicating when the fulfillment was canceled. The timestamp must be in RFC 3339 format\n(for example, "2016-09-04T23:59:33.123Z").',
                      ),
                      v.metadata({ examples: ['2016-09-04T23:59:33.123Z'] }),
                    ),
                    curbside_pickup_details: v.pipe(
                      v.partial(
                        v.object({
                          buyer_arrived_at: v.pipe(
                            v.pipe(
                              v.string(),
                              v.regex(
                                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                              ),
                            ),
                            v.description(
                              'Indicating when the buyer arrived and is waiting for pickup. The timestamp must be in RFC 3339 format\n(for example, "2016-09-04T23:59:33.123Z").',
                            ),
                            v.metadata({ examples: ['2016-09-04T23:59:33.123Z'] }),
                          ),
                          curbside_details: v.pipe(
                            v.pipe(v.string(), v.maxCodePoints(250)),
                            v.description(
                              'Specific details for curbside pickup, such as parking number and vehicle model.',
                            ),
                          ),
                        }),
                      ),
                      v.description('Specific details for curbside pickup.'),
                    ),
                    expired_at: v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ),
                      v.description(
                        'Indicating when the fulfillment expired. The timestamp must be in RFC 3339 format\n(for example, "2016-09-04T23:59:33.123Z").',
                      ),
                      v.metadata({ examples: ['2016-09-04T23:59:33.123Z'] }),
                    ),
                    expires_at: v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ),
                      v.description(
                        'Indicating when this fulfillment expires if it is not accepted. The timestamp must be in RFC 3339 format\n(for example, "2016-09-04T23:59:33.123Z"). The expiration time can only be set up to 7 days in the future.\nIf `expires_at` is not set, this pickup fulfillment is automatically accepted when \nplaced.',
                      ),
                      v.metadata({ examples: ['2016-09-04T23:59:33.123Z'] }),
                    ),
                    is_curbside_pickup: v.pipe(
                      v.boolean(),
                      v.description(
                        'If set to `true`, indicates that this pickup order is for curbside pickup, not in-store pickup.',
                      ),
                    ),
                    note: v.pipe(
                      v.string(),
                      v.description(
                        'A note meant to provide additional instructions about the pickup\nfulfillment displayed in the Square Point of Sale application and set by the API.',
                      ),
                      v.metadata({ examples: ['Pickup in the back.'] }),
                    ),
                    picked_up_at: v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ),
                      v.description(
                        'Indicating when the fulfillment was picked up by the recipient. The timestamp must be in RFC 3339 format\n(for example, "2016-09-04T23:59:33.123Z").',
                      ),
                      v.metadata({ examples: ['2016-09-04T23:59:33.123Z'] }),
                    ),
                    pickup_at: v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ),
                      v.description(
                        'The timestamp that represents the start of the pickup window. Must be in RFC 3339 timestamp format, e.g., \n"2016-09-04T23:59:33.123Z".\n\nFor fulfillments with the schedule type `ASAP`, this is automatically set\nto the current time plus the expected duration to prepare the fulfillment.',
                      ),
                      v.metadata({ examples: ['2016-09-04T23:59:33.123Z'] }),
                    ),
                    pickup_window_duration: v.pipe(
                      v.string(),
                      v.description(
                        'The window of time in which the order should be picked up after the `pickup_at` timestamp.\nMust be in RFC 3339 duration format, e.g., "P1W3D". Can be used as an\ninformational guideline for merchants.',
                      ),
                      v.metadata({ examples: ['P1W3D'] }),
                    ),
                    placed_at: v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ),
                      v.description(
                        'Indicating when the fulfillment was placed. The timestamp must be in RFC 3339 format\n(for example, "2016-09-04T23:59:33.123Z").',
                      ),
                      v.metadata({ examples: ['2016-09-04T23:59:33.123Z'] }),
                    ),
                    prep_time_duration: v.pipe(
                      v.string(),
                      v.description(
                        'The duration of time it takes to prepare this fulfillment.\nThe duration must be in RFC 3339 format (for example, "P1W3D").',
                      ),
                      v.metadata({ examples: ['P1W3D'] }),
                    ),
                    ready_at: v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ),
                      v.description(
                        'Indicating when the fulfillment is marked as ready for pickup. The timestamp must be in RFC 3339 format\n(for example, "2016-09-04T23:59:33.123Z").',
                      ),
                      v.metadata({ examples: ['2016-09-04T23:59:33.123Z'] }),
                    ),
                    recipient: v.partial(
                      v.object({
                        address: AddressSchema,
                        customer_id: v.pipe(v.string(), v.metadata({ examples: ['12345'] })),
                        display_name: v.pipe(v.string(), v.metadata({ examples: ['Elon Musk'] })),
                        email: EmailSchema,
                        phone_number: PhoneNumberSchema,
                      }),
                    ),
                    rejected_at: v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ),
                      v.description(
                        'Indicating when the fulfillment was rejected. The timestamp must be in RFC 3339 format\n(for example, "2016-09-04T23:59:33.123Z").',
                      ),
                      v.metadata({ examples: ['2016-09-04T23:59:33.123Z'] }),
                    ),
                    schedule_type: v.pipe(
                      v.literal('scheduled'),
                      v.description('The schedule type of the pickup fulfillment.'),
                    ),
                  }),
                ),
                shipment_details: v.partial(v.object({})),
                status: v.pipe(
                  v.picklist([
                    'proposed',
                    'reserved',
                    'prepared',
                    'completed',
                    'cancelled',
                    'failed',
                    'other',
                  ]),
                  v.description('The state of the fulfillment.'),
                ),
                type: v.pipe(
                  v.picklist(['pickup', 'shipment']),
                  v.metadata({ examples: ['shipment'] }),
                ),
              }),
            ),
          ),
        ),
        id: v.optional(IdSchema),
        idempotency_key: v.optional(IdempotencyKeySchema),
        line_items: v.optional(
          v.array(
            v.partial(
              v.object({
                applied_discounts: v.array(
                  v.partial(
                    v.object({
                      amount: v.pipe(
                        v.pipe(v.number(), v.integer()),
                        v.metadata({ examples: [27500] }),
                      ),
                      currency: CurrencySchema,
                      discount_id: v.pipe(v.string(), v.metadata({ examples: ['12345'] })),
                      id: IdSchema,
                    }),
                  ),
                ),
                applied_taxes: v.array(
                  v.partial(
                    v.object({
                      amount: v.pipe(
                        v.pipe(v.number(), v.integer()),
                        v.metadata({ examples: [27500] }),
                      ),
                      currency: CurrencySchema,
                      id: IdSchema,
                      tax_id: v.pipe(v.string(), v.metadata({ examples: ['sales-tax'] })),
                    }),
                  ),
                ),
                id: IdSchema,
                item: v.partial(v.object({ id: IdSchema })),
                modifiers: v.pipe(
                  v.array(
                    v.partial(
                      v.object({
                        alternate_name: v.pipe(
                          v.string(),
                          v.metadata({ examples: ['Modifier New'] }),
                        ),
                        amount: v.pipe(
                          v.pipe(v.number(), v.integer()),
                          v.metadata({ examples: [27500] }),
                        ),
                        currency: CurrencySchema,
                        id: v.pipe(v.string(), v.metadata({ examples: ['12345'] })),
                        modifier_group_id: v.pipe(v.string(), v.metadata({ examples: ['123'] })),
                        name: v.pipe(
                          v.string(),
                          v.metadata({ examples: ['New York Strip Steak - no cheese'] }),
                        ),
                      }),
                    ),
                  ),
                  v.description(
                    'Customizable options – toppings, add-ons, or special requests – create item modifiers. Modifiers that are applied to items will display on your customers’ digital receipts',
                  ),
                ),
                name: v.pipe(v.string(), v.metadata({ examples: ['New York Strip Steak'] })),
                quantity: QuantitySchema,
                total_amount: v.pipe(
                  v.nullable(v.pipe(v.number(), v.integer())),
                  v.metadata({ examples: [27500] }),
                ),
                total_discount: v.pipe(
                  v.nullable(v.pipe(v.number(), v.integer())),
                  v.metadata({ examples: [3000] }),
                ),
                total_tax: v.pipe(
                  v.nullable(v.pipe(v.number(), v.integer())),
                  v.metadata({ examples: [2000] }),
                ),
                unit_price: UnitPriceSchema,
              }),
            ),
          ),
        ),
        location_id: v.pipe(v.string(), v.metadata({ examples: ['12345'] })),
        merchant_id: v.pipe(v.string(), v.metadata({ examples: ['12345'] })),
        note: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'A note with information about this order, may be printed on the order receipt and displayed in apps',
            ),
          ),
        ),
        order_date: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                ),
              ),
            ),
            v.metadata({ examples: ['2022-08-12'] }),
          ),
        ),
        order_number: v.optional(v.pipe(v.string(), v.metadata({ examples: ['1F'] }))),
        order_type_id: v.optional(v.pipe(v.string(), v.metadata({ examples: ['12345'] }))),
        payment_status: v.optional(
          v.pipe(
            v.picklist([
              'open',
              'paid',
              'refunded',
              'credited',
              'partially_paid',
              'partially_refunded',
              'unknown',
            ]),
            v.description('Is this order paid or not?'),
            v.metadata({ examples: ['open'] }),
          ),
        ),
        payments: v.optional(
          v.array(
            v.partial(
              v.object({
                amount: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [27500] })),
                currency: CurrencySchema,
                id: IdSchema,
              }),
            ),
          ),
        ),
        reference_id: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'An optional user-defined reference ID that associates this record with another entity in an external system. For example, a customer ID from an external customer management system.',
            ),
            v.metadata({ examples: ['my-order-001'] }),
          ),
        ),
        refunded: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [false] }))),
        refunds: v.optional(
          v.array(
            v.partial(
              v.object({
                amount: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [27500] })),
                currency: CurrencySchema,
                id: IdSchema,
                location_id: IdSchema,
                reason: v.pipe(
                  v.string(),
                  v.metadata({ examples: ['The reason for the refund being issued.'] }),
                ),
                status: v.picklist(['pending', 'approved', 'rejected', 'failed']),
                tender_id: IdSchema,
                transaction_id: IdSchema,
              }),
            ),
          ),
        ),
        seat: v.optional(v.pipe(v.string(), v.metadata({ examples: ['23F'] }))),
        service_charges: v.optional(ServiceChargesSchema),
        source: v.optional(
          v.pipe(
            v.nullable(
              v.picklist([
                'in-store',
                'online',
                'opt',
                'api',
                'kiosk',
                'caller-id',
                'google',
                'invoice',
              ]),
            ),
            v.description('Source of order. Indicates the way that the order was placed.'),
            v.metadata({ examples: ['api'], readOnly: true }),
          ),
        ),
        status: v.optional(
          v.pipe(
            v.picklist(['open', 'draft', 'delivered', 'delayed', 'voided', 'completed', 'hidden']),
            v.description(
              "Order status. Clover specific: If no value is set, the status defaults to hidden, which indicates a hidden order. A hidden order is not displayed in user interfaces and can only be retrieved by its id. When creating an order via the REST API the value must be manually set to 'open'. More info [https://docs.clover.com/reference/orderupdateorder]()",
            ),
            v.metadata({ examples: ['open'] }),
          ),
        ),
        table: v.optional(v.pipe(v.string(), v.metadata({ examples: ['1F'] }))),
        taxes: v.optional(
          v.array(
            v.partial(
              v.object({
                amount: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [27500] })),
                auto_applied: v.pipe(
                  v.boolean(),
                  v.description(
                    'Square-only: Determines whether the tax was automatically applied to the order based on the catalog configuration. For an example, see Automatically Apply Taxes to an Order. [https://developer.squareup.com/docs/orders-api/apply-taxes-and-discounts/auto-apply-taxes]()',
                  ),
                  v.metadata({ examples: [true] }),
                ),
                currency: CurrencySchema,
                id: v.pipe(v.string(), v.metadata({ examples: ['state-sales-tax'] })),
                name: v.pipe(
                  v.string(),
                  v.description("The tax's name."),
                  v.metadata({ examples: ['State Sales Tax'] }),
                ),
                percentage: PercentageSchema,
                scope: v.picklist(['order', 'line_item']),
                type: v.picklist(['unknown', 'additive', 'inclusive']),
              }),
            ),
          ),
        ),
        tenders: v.optional(
          v.array(
            v.partial(
              v.object({
                amount: v.pipe(v.number(), v.metadata({ examples: [27500] })),
                buyer_tendered_cash_amount: v.pipe(
                  v.nullable(v.pipe(v.number(), v.integer())),
                  v.description(
                    'The amount (in cents) of cash tendered by the buyer. Only applicable when the tender type is cash.',
                  ),
                  v.metadata({ examples: [27500] }),
                ),
                card: PaymentCardSchema,
                card_entry_method: v.pipe(
                  v.nullable(v.picklist(['evm', 'swiped', 'keyed', 'on-file', 'contactless'])),
                  v.description(
                    'The entry method of the card. Only applicable when the tender type is card.',
                  ),
                  v.metadata({ examples: ['swiped'] }),
                ),
                card_status: v.pipe(
                  v.nullable(v.picklist(['authorized', 'captured', 'failed', 'voided'])),
                  v.description(
                    'The status of the card. Only applicable when the tender type is card.',
                  ),
                  v.metadata({ examples: ['authorized'] }),
                ),
                change_back_cash_amount: v.pipe(
                  v.nullable(v.pipe(v.number(), v.integer())),
                  v.description(
                    'The amount (in cents) of cash returned to the buyer. Only applicable when the tender type is cash.',
                  ),
                  v.metadata({ examples: [27500] }),
                ),
                currency: CurrencySchema,
                id: IdSchema,
                location_id: IdSchema,
                name: v.pipe(v.string(), v.metadata({ examples: ['10% off'] })),
                note: v.pipe(
                  v.string(),
                  v.metadata({
                    examples: [
                      'An optional note associated with the tender at the time of payment.',
                    ],
                  }),
                ),
                payment_id: IdSchema,
                percentage: v.pipe(v.number(), v.metadata({ examples: [10] })),
                total_amount: v.pipe(
                  v.nullable(v.pipe(v.number(), v.integer())),
                  v.metadata({ examples: [27.5] }),
                ),
                total_discount: v.pipe(
                  v.nullable(v.pipe(v.number(), v.integer())),
                  v.metadata({ examples: [3] }),
                ),
                total_processing_fee: v.pipe(
                  v.nullable(v.pipe(v.number(), v.integer())),
                  v.metadata({ examples: [0] }),
                ),
                total_refund: v.pipe(
                  v.nullable(v.pipe(v.number(), v.integer())),
                  v.metadata({ examples: [0] }),
                ),
                total_service_charge: v.pipe(
                  v.nullable(v.pipe(v.number(), v.integer())),
                  v.metadata({ examples: [0] }),
                ),
                total_tax: v.pipe(
                  v.nullable(v.pipe(v.number(), v.integer())),
                  v.metadata({ examples: [2.75] }),
                ),
                total_tip: v.pipe(
                  v.nullable(v.pipe(v.number(), v.integer())),
                  v.metadata({ examples: [7] }),
                ),
                transaction_id: IdSchema,
                type: v.pipe(
                  v.picklist(['cash', 'card', 'other']),
                  v.metadata({ examples: ['cash'] }),
                ),
              }),
            ),
          ),
        ),
        title: v.optional(v.string()),
        total_amount: v.optional(
          v.pipe(v.nullable(v.pipe(v.number(), v.integer())), v.metadata({ examples: [275] })),
        ),
        total_discount: v.optional(
          v.pipe(v.nullable(v.pipe(v.number(), v.integer())), v.metadata({ examples: [300] })),
        ),
        total_refund: v.optional(
          v.pipe(v.nullable(v.pipe(v.number(), v.integer())), v.metadata({ examples: [0] })),
        ),
        total_service_charge: v.optional(
          v.pipe(v.nullable(v.pipe(v.number(), v.integer())), v.metadata({ examples: [0] })),
        ),
        total_tax: v.optional(
          v.pipe(v.nullable(v.pipe(v.number(), v.integer())), v.metadata({ examples: [275] })),
        ),
        total_tip: v.optional(
          v.pipe(v.nullable(v.pipe(v.number(), v.integer())), v.metadata({ examples: [700] })),
        ),
        updated_at: v.optional(UpdatedAtSchema),
        updated_by: v.optional(UpdatedBySchema),
        version: v.optional(VersionSchema),
        voided: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [false] }))),
        voided_at: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.metadata({ examples: ['2020-09-30T07:43:32.000Z'], readOnly: true }),
          ),
        ),
      }),
    )
    .output(CreateOrderResponseSchema),
  getPosOrdersId: oc
    .route({
      method: 'GET',
      path: '/pos/orders/{id}',
      tags: ['Orders'],
      summary: 'Get Order',
      description: 'Get Order',
      successDescription: 'Orders',
    })
    .input(
      v.object({
        id: v.string(),
        raw: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        fields: v.optional(v.nullable(v.string())),
      }),
    )
    .output(GetOrderResponseSchema),
  deletePosOrdersId: oc
    .route({
      method: 'DELETE',
      path: '/pos/orders/{id}',
      tags: ['Orders'],
      summary: 'Delete Order',
      description: 'Delete Order',
      successDescription: 'Orders',
    })
    .input(
      v.object({
        id: v.string(),
        raw: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
      }),
    )
    .output(DeleteOrderResponseSchema),
  patchPosOrdersId: oc
    .route({
      method: 'PATCH',
      path: '/pos/orders/{id}',
      tags: ['Orders'],
      summary: 'Update Order',
      description:
        'Updates an open order by adding, replacing, or deleting fields. Square-only: Orders with a `completed` or `canceled` status cannot be updated. To pay for an order, use the [payments endpoint](#tag/Payments).\n',
      successDescription: 'Orders',
    })
    .input(
      v.object({
        id: v.string(),
        raw: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        closed_date: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                ),
              ),
            ),
            v.metadata({ examples: ['2022-08-13'] }),
          ),
        ),
        created_at: v.optional(CreatedAtSchema),
        created_by: v.optional(CreatedBySchema),
        currency: v.optional(CurrencySchema),
        customer_id: v.optional(v.pipe(v.string(), v.metadata({ examples: ['12345'] }))),
        customers: v.optional(
          v.array(
            v.partial(
              v.object({
                emails: v.array(EmailSchema),
                first_name: v.pipe(v.nullable(v.string()), v.metadata({ examples: ['Elon'] })),
                id: v.pipe(v.string(), v.metadata({ examples: ['12345'] })),
                last_name: v.pipe(v.nullable(v.string()), v.metadata({ examples: ['Musk'] })),
                middle_name: v.pipe(v.nullable(v.string()), v.metadata({ examples: ['D.'] })),
                phone_numbers: v.array(PhoneNumberSchema),
              }),
            ),
          ),
        ),
        discounts: v.optional(
          v.array(
            v.partial(
              v.object({
                amount: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [27500] })),
                currency: CurrencySchema,
                id: IdSchema,
                name: v.pipe(v.string(), v.metadata({ examples: ['10% off'] })),
                product_id: IdSchema,
                scope: v.pipe(
                  v.picklist(['order', 'line_item']),
                  v.metadata({ examples: ['order'] }),
                ),
                type: v.pipe(
                  v.picklist(['percentage', 'flat_fee']),
                  v.metadata({ examples: ['percentage'] }),
                ),
              }),
            ),
          ),
        ),
        employee_id: v.optional(v.pipe(v.string(), v.metadata({ examples: ['12345'] }))),
        fulfillments: v.optional(
          v.array(
            v.partial(
              v.object({
                id: v.pipe(v.string(), v.metadata({ examples: ['12345'] })),
                pickup_details: v.partial(
                  v.object({
                    accepted_at: v.pipe(
                      v.nullable(
                        v.pipe(
                          v.string(),
                          v.regex(
                            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                          ),
                        ),
                      ),
                      v.metadata({ examples: ['2020-09-30T07:43:32.000Z'], readOnly: true }),
                    ),
                    auto_complete_duration: v.pipe(
                      v.nullable(v.string()),
                      v.description(
                        "The duration of time after which an open and accepted pickup fulfillment is automatically moved to the COMPLETED state. The duration must be in RFC 3339 format (for example, 'P1W3D').",
                      ),
                      v.metadata({ examples: ['P1W3D'] }),
                    ),
                    cancel_reason: v.pipe(
                      v.nullable(v.string()),
                      v.description('A description of why the pickup was canceled.'),
                      v.metadata({ examples: ['Not hungry'] }),
                    ),
                    canceled_at: v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ),
                      v.description(
                        'Indicating when the fulfillment was canceled. The timestamp must be in RFC 3339 format\n(for example, "2016-09-04T23:59:33.123Z").',
                      ),
                      v.metadata({ examples: ['2016-09-04T23:59:33.123Z'] }),
                    ),
                    curbside_pickup_details: v.pipe(
                      v.partial(
                        v.object({
                          buyer_arrived_at: v.pipe(
                            v.pipe(
                              v.string(),
                              v.regex(
                                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                              ),
                            ),
                            v.description(
                              'Indicating when the buyer arrived and is waiting for pickup. The timestamp must be in RFC 3339 format\n(for example, "2016-09-04T23:59:33.123Z").',
                            ),
                            v.metadata({ examples: ['2016-09-04T23:59:33.123Z'] }),
                          ),
                          curbside_details: v.pipe(
                            v.pipe(v.string(), v.maxCodePoints(250)),
                            v.description(
                              'Specific details for curbside pickup, such as parking number and vehicle model.',
                            ),
                          ),
                        }),
                      ),
                      v.description('Specific details for curbside pickup.'),
                    ),
                    expired_at: v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ),
                      v.description(
                        'Indicating when the fulfillment expired. The timestamp must be in RFC 3339 format\n(for example, "2016-09-04T23:59:33.123Z").',
                      ),
                      v.metadata({ examples: ['2016-09-04T23:59:33.123Z'] }),
                    ),
                    expires_at: v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ),
                      v.description(
                        'Indicating when this fulfillment expires if it is not accepted. The timestamp must be in RFC 3339 format\n(for example, "2016-09-04T23:59:33.123Z"). The expiration time can only be set up to 7 days in the future.\nIf `expires_at` is not set, this pickup fulfillment is automatically accepted when \nplaced.',
                      ),
                      v.metadata({ examples: ['2016-09-04T23:59:33.123Z'] }),
                    ),
                    is_curbside_pickup: v.pipe(
                      v.boolean(),
                      v.description(
                        'If set to `true`, indicates that this pickup order is for curbside pickup, not in-store pickup.',
                      ),
                    ),
                    note: v.pipe(
                      v.string(),
                      v.description(
                        'A note meant to provide additional instructions about the pickup\nfulfillment displayed in the Square Point of Sale application and set by the API.',
                      ),
                      v.metadata({ examples: ['Pickup in the back.'] }),
                    ),
                    picked_up_at: v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ),
                      v.description(
                        'Indicating when the fulfillment was picked up by the recipient. The timestamp must be in RFC 3339 format\n(for example, "2016-09-04T23:59:33.123Z").',
                      ),
                      v.metadata({ examples: ['2016-09-04T23:59:33.123Z'] }),
                    ),
                    pickup_at: v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ),
                      v.description(
                        'The timestamp that represents the start of the pickup window. Must be in RFC 3339 timestamp format, e.g., \n"2016-09-04T23:59:33.123Z".\n\nFor fulfillments with the schedule type `ASAP`, this is automatically set\nto the current time plus the expected duration to prepare the fulfillment.',
                      ),
                      v.metadata({ examples: ['2016-09-04T23:59:33.123Z'] }),
                    ),
                    pickup_window_duration: v.pipe(
                      v.string(),
                      v.description(
                        'The window of time in which the order should be picked up after the `pickup_at` timestamp.\nMust be in RFC 3339 duration format, e.g., "P1W3D". Can be used as an\ninformational guideline for merchants.',
                      ),
                      v.metadata({ examples: ['P1W3D'] }),
                    ),
                    placed_at: v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ),
                      v.description(
                        'Indicating when the fulfillment was placed. The timestamp must be in RFC 3339 format\n(for example, "2016-09-04T23:59:33.123Z").',
                      ),
                      v.metadata({ examples: ['2016-09-04T23:59:33.123Z'] }),
                    ),
                    prep_time_duration: v.pipe(
                      v.string(),
                      v.description(
                        'The duration of time it takes to prepare this fulfillment.\nThe duration must be in RFC 3339 format (for example, "P1W3D").',
                      ),
                      v.metadata({ examples: ['P1W3D'] }),
                    ),
                    ready_at: v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ),
                      v.description(
                        'Indicating when the fulfillment is marked as ready for pickup. The timestamp must be in RFC 3339 format\n(for example, "2016-09-04T23:59:33.123Z").',
                      ),
                      v.metadata({ examples: ['2016-09-04T23:59:33.123Z'] }),
                    ),
                    recipient: v.partial(
                      v.object({
                        address: AddressSchema,
                        customer_id: v.pipe(v.string(), v.metadata({ examples: ['12345'] })),
                        display_name: v.pipe(v.string(), v.metadata({ examples: ['Elon Musk'] })),
                        email: EmailSchema,
                        phone_number: PhoneNumberSchema,
                      }),
                    ),
                    rejected_at: v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ),
                      v.description(
                        'Indicating when the fulfillment was rejected. The timestamp must be in RFC 3339 format\n(for example, "2016-09-04T23:59:33.123Z").',
                      ),
                      v.metadata({ examples: ['2016-09-04T23:59:33.123Z'] }),
                    ),
                    schedule_type: v.pipe(
                      v.literal('scheduled'),
                      v.description('The schedule type of the pickup fulfillment.'),
                    ),
                  }),
                ),
                shipment_details: v.partial(v.object({})),
                status: v.pipe(
                  v.picklist([
                    'proposed',
                    'reserved',
                    'prepared',
                    'completed',
                    'cancelled',
                    'failed',
                    'other',
                  ]),
                  v.description('The state of the fulfillment.'),
                ),
                type: v.pipe(
                  v.picklist(['pickup', 'shipment']),
                  v.metadata({ examples: ['shipment'] }),
                ),
              }),
            ),
          ),
        ),
        idempotency_key: v.optional(IdempotencyKeySchema),
        line_items: v.optional(
          v.array(
            v.partial(
              v.object({
                applied_discounts: v.array(
                  v.partial(
                    v.object({
                      amount: v.pipe(
                        v.pipe(v.number(), v.integer()),
                        v.metadata({ examples: [27500] }),
                      ),
                      currency: CurrencySchema,
                      discount_id: v.pipe(v.string(), v.metadata({ examples: ['12345'] })),
                      id: IdSchema,
                    }),
                  ),
                ),
                applied_taxes: v.array(
                  v.partial(
                    v.object({
                      amount: v.pipe(
                        v.pipe(v.number(), v.integer()),
                        v.metadata({ examples: [27500] }),
                      ),
                      currency: CurrencySchema,
                      id: IdSchema,
                      tax_id: v.pipe(v.string(), v.metadata({ examples: ['sales-tax'] })),
                    }),
                  ),
                ),
                id: IdSchema,
                item: v.partial(v.object({ id: IdSchema })),
                modifiers: v.pipe(
                  v.array(
                    v.partial(
                      v.object({
                        alternate_name: v.pipe(
                          v.string(),
                          v.metadata({ examples: ['Modifier New'] }),
                        ),
                        amount: v.pipe(
                          v.pipe(v.number(), v.integer()),
                          v.metadata({ examples: [27500] }),
                        ),
                        currency: CurrencySchema,
                        id: v.pipe(v.string(), v.metadata({ examples: ['12345'] })),
                        modifier_group_id: v.pipe(v.string(), v.metadata({ examples: ['123'] })),
                        name: v.pipe(
                          v.string(),
                          v.metadata({ examples: ['New York Strip Steak - no cheese'] }),
                        ),
                      }),
                    ),
                  ),
                  v.description(
                    'Customizable options – toppings, add-ons, or special requests – create item modifiers. Modifiers that are applied to items will display on your customers’ digital receipts',
                  ),
                ),
                name: v.pipe(v.string(), v.metadata({ examples: ['New York Strip Steak'] })),
                quantity: QuantitySchema,
                total_amount: v.pipe(
                  v.nullable(v.pipe(v.number(), v.integer())),
                  v.metadata({ examples: [27500] }),
                ),
                total_discount: v.pipe(
                  v.nullable(v.pipe(v.number(), v.integer())),
                  v.metadata({ examples: [3000] }),
                ),
                total_tax: v.pipe(
                  v.nullable(v.pipe(v.number(), v.integer())),
                  v.metadata({ examples: [2000] }),
                ),
                unit_price: UnitPriceSchema,
              }),
            ),
          ),
        ),
        location_id: v.pipe(v.string(), v.metadata({ examples: ['12345'] })),
        merchant_id: v.pipe(v.string(), v.metadata({ examples: ['12345'] })),
        note: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'A note with information about this order, may be printed on the order receipt and displayed in apps',
            ),
          ),
        ),
        order_date: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                ),
              ),
            ),
            v.metadata({ examples: ['2022-08-12'] }),
          ),
        ),
        order_number: v.optional(v.pipe(v.string(), v.metadata({ examples: ['1F'] }))),
        order_type_id: v.optional(v.pipe(v.string(), v.metadata({ examples: ['12345'] }))),
        payment_status: v.optional(
          v.pipe(
            v.picklist([
              'open',
              'paid',
              'refunded',
              'credited',
              'partially_paid',
              'partially_refunded',
              'unknown',
            ]),
            v.description('Is this order paid or not?'),
            v.metadata({ examples: ['open'] }),
          ),
        ),
        payments: v.optional(
          v.array(
            v.partial(
              v.object({
                amount: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [27500] })),
                currency: CurrencySchema,
                id: IdSchema,
              }),
            ),
          ),
        ),
        reference_id: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'An optional user-defined reference ID that associates this record with another entity in an external system. For example, a customer ID from an external customer management system.',
            ),
            v.metadata({ examples: ['my-order-001'] }),
          ),
        ),
        refunded: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [false] }))),
        refunds: v.optional(
          v.array(
            v.partial(
              v.object({
                amount: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [27500] })),
                currency: CurrencySchema,
                id: IdSchema,
                location_id: IdSchema,
                reason: v.pipe(
                  v.string(),
                  v.metadata({ examples: ['The reason for the refund being issued.'] }),
                ),
                status: v.picklist(['pending', 'approved', 'rejected', 'failed']),
                tender_id: IdSchema,
                transaction_id: IdSchema,
              }),
            ),
          ),
        ),
        seat: v.optional(v.pipe(v.string(), v.metadata({ examples: ['23F'] }))),
        service_charges: v.optional(ServiceChargesSchema),
        source: v.optional(
          v.pipe(
            v.nullable(
              v.picklist([
                'in-store',
                'online',
                'opt',
                'api',
                'kiosk',
                'caller-id',
                'google',
                'invoice',
              ]),
            ),
            v.description('Source of order. Indicates the way that the order was placed.'),
            v.metadata({ examples: ['api'], readOnly: true }),
          ),
        ),
        status: v.optional(
          v.pipe(
            v.picklist(['open', 'draft', 'delivered', 'delayed', 'voided', 'completed', 'hidden']),
            v.description(
              "Order status. Clover specific: If no value is set, the status defaults to hidden, which indicates a hidden order. A hidden order is not displayed in user interfaces and can only be retrieved by its id. When creating an order via the REST API the value must be manually set to 'open'. More info [https://docs.clover.com/reference/orderupdateorder]()",
            ),
            v.metadata({ examples: ['open'] }),
          ),
        ),
        table: v.optional(v.pipe(v.string(), v.metadata({ examples: ['1F'] }))),
        taxes: v.optional(
          v.array(
            v.partial(
              v.object({
                amount: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [27500] })),
                auto_applied: v.pipe(
                  v.boolean(),
                  v.description(
                    'Square-only: Determines whether the tax was automatically applied to the order based on the catalog configuration. For an example, see Automatically Apply Taxes to an Order. [https://developer.squareup.com/docs/orders-api/apply-taxes-and-discounts/auto-apply-taxes]()',
                  ),
                  v.metadata({ examples: [true] }),
                ),
                currency: CurrencySchema,
                id: v.pipe(v.string(), v.metadata({ examples: ['state-sales-tax'] })),
                name: v.pipe(
                  v.string(),
                  v.description("The tax's name."),
                  v.metadata({ examples: ['State Sales Tax'] }),
                ),
                percentage: PercentageSchema,
                scope: v.picklist(['order', 'line_item']),
                type: v.picklist(['unknown', 'additive', 'inclusive']),
              }),
            ),
          ),
        ),
        tenders: v.optional(
          v.array(
            v.partial(
              v.object({
                amount: v.pipe(v.number(), v.metadata({ examples: [27500] })),
                buyer_tendered_cash_amount: v.pipe(
                  v.nullable(v.pipe(v.number(), v.integer())),
                  v.description(
                    'The amount (in cents) of cash tendered by the buyer. Only applicable when the tender type is cash.',
                  ),
                  v.metadata({ examples: [27500] }),
                ),
                card: PaymentCardSchema,
                card_entry_method: v.pipe(
                  v.nullable(v.picklist(['evm', 'swiped', 'keyed', 'on-file', 'contactless'])),
                  v.description(
                    'The entry method of the card. Only applicable when the tender type is card.',
                  ),
                  v.metadata({ examples: ['swiped'] }),
                ),
                card_status: v.pipe(
                  v.nullable(v.picklist(['authorized', 'captured', 'failed', 'voided'])),
                  v.description(
                    'The status of the card. Only applicable when the tender type is card.',
                  ),
                  v.metadata({ examples: ['authorized'] }),
                ),
                change_back_cash_amount: v.pipe(
                  v.nullable(v.pipe(v.number(), v.integer())),
                  v.description(
                    'The amount (in cents) of cash returned to the buyer. Only applicable when the tender type is cash.',
                  ),
                  v.metadata({ examples: [27500] }),
                ),
                currency: CurrencySchema,
                id: IdSchema,
                location_id: IdSchema,
                name: v.pipe(v.string(), v.metadata({ examples: ['10% off'] })),
                note: v.pipe(
                  v.string(),
                  v.metadata({
                    examples: [
                      'An optional note associated with the tender at the time of payment.',
                    ],
                  }),
                ),
                payment_id: IdSchema,
                percentage: v.pipe(v.number(), v.metadata({ examples: [10] })),
                total_amount: v.pipe(
                  v.nullable(v.pipe(v.number(), v.integer())),
                  v.metadata({ examples: [27.5] }),
                ),
                total_discount: v.pipe(
                  v.nullable(v.pipe(v.number(), v.integer())),
                  v.metadata({ examples: [3] }),
                ),
                total_processing_fee: v.pipe(
                  v.nullable(v.pipe(v.number(), v.integer())),
                  v.metadata({ examples: [0] }),
                ),
                total_refund: v.pipe(
                  v.nullable(v.pipe(v.number(), v.integer())),
                  v.metadata({ examples: [0] }),
                ),
                total_service_charge: v.pipe(
                  v.nullable(v.pipe(v.number(), v.integer())),
                  v.metadata({ examples: [0] }),
                ),
                total_tax: v.pipe(
                  v.nullable(v.pipe(v.number(), v.integer())),
                  v.metadata({ examples: [2.75] }),
                ),
                total_tip: v.pipe(
                  v.nullable(v.pipe(v.number(), v.integer())),
                  v.metadata({ examples: [7] }),
                ),
                transaction_id: IdSchema,
                type: v.pipe(
                  v.picklist(['cash', 'card', 'other']),
                  v.metadata({ examples: ['cash'] }),
                ),
              }),
            ),
          ),
        ),
        title: v.optional(v.string()),
        total_amount: v.optional(
          v.pipe(v.nullable(v.pipe(v.number(), v.integer())), v.metadata({ examples: [275] })),
        ),
        total_discount: v.optional(
          v.pipe(v.nullable(v.pipe(v.number(), v.integer())), v.metadata({ examples: [300] })),
        ),
        total_refund: v.optional(
          v.pipe(v.nullable(v.pipe(v.number(), v.integer())), v.metadata({ examples: [0] })),
        ),
        total_service_charge: v.optional(
          v.pipe(v.nullable(v.pipe(v.number(), v.integer())), v.metadata({ examples: [0] })),
        ),
        total_tax: v.optional(
          v.pipe(v.nullable(v.pipe(v.number(), v.integer())), v.metadata({ examples: [275] })),
        ),
        total_tip: v.optional(
          v.pipe(v.nullable(v.pipe(v.number(), v.integer())), v.metadata({ examples: [700] })),
        ),
        updated_at: v.optional(UpdatedAtSchema),
        updated_by: v.optional(UpdatedBySchema),
        version: v.optional(VersionSchema),
        voided: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [false] }))),
        voided_at: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.metadata({ examples: ['2020-09-30T07:43:32.000Z'], readOnly: true }),
          ),
        ),
      }),
    )
    .output(UpdateOrderResponseSchema),
  postPosOrdersIdPay: oc
    .route({
      method: 'POST',
      path: '/pos/orders/{id}/pay',
      tags: ['Orders'],
      summary: 'Pay Order',
      description: 'Pay Order',
      successStatus: 201,
      successDescription: 'Orders',
    })
    .input(
      v.object({
        id: v.string(),
        raw: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        fields: v.optional(v.nullable(v.string())),
        closed_date: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                ),
              ),
            ),
            v.metadata({ examples: ['2022-08-13'] }),
          ),
        ),
        created_at: v.optional(CreatedAtSchema),
        created_by: v.optional(CreatedBySchema),
        currency: v.optional(CurrencySchema),
        customer_id: v.optional(v.pipe(v.string(), v.metadata({ examples: ['12345'] }))),
        customers: v.optional(
          v.array(
            v.partial(
              v.object({
                emails: v.array(EmailSchema),
                first_name: v.pipe(v.nullable(v.string()), v.metadata({ examples: ['Elon'] })),
                id: v.pipe(v.string(), v.metadata({ examples: ['12345'] })),
                last_name: v.pipe(v.nullable(v.string()), v.metadata({ examples: ['Musk'] })),
                middle_name: v.pipe(v.nullable(v.string()), v.metadata({ examples: ['D.'] })),
                phone_numbers: v.array(PhoneNumberSchema),
              }),
            ),
          ),
        ),
        discounts: v.optional(
          v.array(
            v.partial(
              v.object({
                amount: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [27500] })),
                currency: CurrencySchema,
                id: IdSchema,
                name: v.pipe(v.string(), v.metadata({ examples: ['10% off'] })),
                product_id: IdSchema,
                scope: v.pipe(
                  v.picklist(['order', 'line_item']),
                  v.metadata({ examples: ['order'] }),
                ),
                type: v.pipe(
                  v.picklist(['percentage', 'flat_fee']),
                  v.metadata({ examples: ['percentage'] }),
                ),
              }),
            ),
          ),
        ),
        employee_id: v.optional(v.pipe(v.string(), v.metadata({ examples: ['12345'] }))),
        fulfillments: v.optional(
          v.array(
            v.partial(
              v.object({
                id: v.pipe(v.string(), v.metadata({ examples: ['12345'] })),
                pickup_details: v.partial(
                  v.object({
                    accepted_at: v.pipe(
                      v.nullable(
                        v.pipe(
                          v.string(),
                          v.regex(
                            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                          ),
                        ),
                      ),
                      v.metadata({ examples: ['2020-09-30T07:43:32.000Z'], readOnly: true }),
                    ),
                    auto_complete_duration: v.pipe(
                      v.nullable(v.string()),
                      v.description(
                        "The duration of time after which an open and accepted pickup fulfillment is automatically moved to the COMPLETED state. The duration must be in RFC 3339 format (for example, 'P1W3D').",
                      ),
                      v.metadata({ examples: ['P1W3D'] }),
                    ),
                    cancel_reason: v.pipe(
                      v.nullable(v.string()),
                      v.description('A description of why the pickup was canceled.'),
                      v.metadata({ examples: ['Not hungry'] }),
                    ),
                    canceled_at: v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ),
                      v.description(
                        'Indicating when the fulfillment was canceled. The timestamp must be in RFC 3339 format\n(for example, "2016-09-04T23:59:33.123Z").',
                      ),
                      v.metadata({ examples: ['2016-09-04T23:59:33.123Z'] }),
                    ),
                    curbside_pickup_details: v.pipe(
                      v.partial(
                        v.object({
                          buyer_arrived_at: v.pipe(
                            v.pipe(
                              v.string(),
                              v.regex(
                                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                              ),
                            ),
                            v.description(
                              'Indicating when the buyer arrived and is waiting for pickup. The timestamp must be in RFC 3339 format\n(for example, "2016-09-04T23:59:33.123Z").',
                            ),
                            v.metadata({ examples: ['2016-09-04T23:59:33.123Z'] }),
                          ),
                          curbside_details: v.pipe(
                            v.pipe(v.string(), v.maxCodePoints(250)),
                            v.description(
                              'Specific details for curbside pickup, such as parking number and vehicle model.',
                            ),
                          ),
                        }),
                      ),
                      v.description('Specific details for curbside pickup.'),
                    ),
                    expired_at: v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ),
                      v.description(
                        'Indicating when the fulfillment expired. The timestamp must be in RFC 3339 format\n(for example, "2016-09-04T23:59:33.123Z").',
                      ),
                      v.metadata({ examples: ['2016-09-04T23:59:33.123Z'] }),
                    ),
                    expires_at: v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ),
                      v.description(
                        'Indicating when this fulfillment expires if it is not accepted. The timestamp must be in RFC 3339 format\n(for example, "2016-09-04T23:59:33.123Z"). The expiration time can only be set up to 7 days in the future.\nIf `expires_at` is not set, this pickup fulfillment is automatically accepted when \nplaced.',
                      ),
                      v.metadata({ examples: ['2016-09-04T23:59:33.123Z'] }),
                    ),
                    is_curbside_pickup: v.pipe(
                      v.boolean(),
                      v.description(
                        'If set to `true`, indicates that this pickup order is for curbside pickup, not in-store pickup.',
                      ),
                    ),
                    note: v.pipe(
                      v.string(),
                      v.description(
                        'A note meant to provide additional instructions about the pickup\nfulfillment displayed in the Square Point of Sale application and set by the API.',
                      ),
                      v.metadata({ examples: ['Pickup in the back.'] }),
                    ),
                    picked_up_at: v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ),
                      v.description(
                        'Indicating when the fulfillment was picked up by the recipient. The timestamp must be in RFC 3339 format\n(for example, "2016-09-04T23:59:33.123Z").',
                      ),
                      v.metadata({ examples: ['2016-09-04T23:59:33.123Z'] }),
                    ),
                    pickup_at: v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ),
                      v.description(
                        'The timestamp that represents the start of the pickup window. Must be in RFC 3339 timestamp format, e.g., \n"2016-09-04T23:59:33.123Z".\n\nFor fulfillments with the schedule type `ASAP`, this is automatically set\nto the current time plus the expected duration to prepare the fulfillment.',
                      ),
                      v.metadata({ examples: ['2016-09-04T23:59:33.123Z'] }),
                    ),
                    pickup_window_duration: v.pipe(
                      v.string(),
                      v.description(
                        'The window of time in which the order should be picked up after the `pickup_at` timestamp.\nMust be in RFC 3339 duration format, e.g., "P1W3D". Can be used as an\ninformational guideline for merchants.',
                      ),
                      v.metadata({ examples: ['P1W3D'] }),
                    ),
                    placed_at: v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ),
                      v.description(
                        'Indicating when the fulfillment was placed. The timestamp must be in RFC 3339 format\n(for example, "2016-09-04T23:59:33.123Z").',
                      ),
                      v.metadata({ examples: ['2016-09-04T23:59:33.123Z'] }),
                    ),
                    prep_time_duration: v.pipe(
                      v.string(),
                      v.description(
                        'The duration of time it takes to prepare this fulfillment.\nThe duration must be in RFC 3339 format (for example, "P1W3D").',
                      ),
                      v.metadata({ examples: ['P1W3D'] }),
                    ),
                    ready_at: v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ),
                      v.description(
                        'Indicating when the fulfillment is marked as ready for pickup. The timestamp must be in RFC 3339 format\n(for example, "2016-09-04T23:59:33.123Z").',
                      ),
                      v.metadata({ examples: ['2016-09-04T23:59:33.123Z'] }),
                    ),
                    recipient: v.partial(
                      v.object({
                        address: AddressSchema,
                        customer_id: v.pipe(v.string(), v.metadata({ examples: ['12345'] })),
                        display_name: v.pipe(v.string(), v.metadata({ examples: ['Elon Musk'] })),
                        email: EmailSchema,
                        phone_number: PhoneNumberSchema,
                      }),
                    ),
                    rejected_at: v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ),
                      v.description(
                        'Indicating when the fulfillment was rejected. The timestamp must be in RFC 3339 format\n(for example, "2016-09-04T23:59:33.123Z").',
                      ),
                      v.metadata({ examples: ['2016-09-04T23:59:33.123Z'] }),
                    ),
                    schedule_type: v.pipe(
                      v.literal('scheduled'),
                      v.description('The schedule type of the pickup fulfillment.'),
                    ),
                  }),
                ),
                shipment_details: v.partial(v.object({})),
                status: v.pipe(
                  v.picklist([
                    'proposed',
                    'reserved',
                    'prepared',
                    'completed',
                    'cancelled',
                    'failed',
                    'other',
                  ]),
                  v.description('The state of the fulfillment.'),
                ),
                type: v.pipe(
                  v.picklist(['pickup', 'shipment']),
                  v.metadata({ examples: ['shipment'] }),
                ),
              }),
            ),
          ),
        ),
        idempotency_key: v.optional(IdempotencyKeySchema),
        line_items: v.optional(
          v.array(
            v.partial(
              v.object({
                applied_discounts: v.array(
                  v.partial(
                    v.object({
                      amount: v.pipe(
                        v.pipe(v.number(), v.integer()),
                        v.metadata({ examples: [27500] }),
                      ),
                      currency: CurrencySchema,
                      discount_id: v.pipe(v.string(), v.metadata({ examples: ['12345'] })),
                      id: IdSchema,
                    }),
                  ),
                ),
                applied_taxes: v.array(
                  v.partial(
                    v.object({
                      amount: v.pipe(
                        v.pipe(v.number(), v.integer()),
                        v.metadata({ examples: [27500] }),
                      ),
                      currency: CurrencySchema,
                      id: IdSchema,
                      tax_id: v.pipe(v.string(), v.metadata({ examples: ['sales-tax'] })),
                    }),
                  ),
                ),
                id: IdSchema,
                item: v.partial(v.object({ id: IdSchema })),
                modifiers: v.pipe(
                  v.array(
                    v.partial(
                      v.object({
                        alternate_name: v.pipe(
                          v.string(),
                          v.metadata({ examples: ['Modifier New'] }),
                        ),
                        amount: v.pipe(
                          v.pipe(v.number(), v.integer()),
                          v.metadata({ examples: [27500] }),
                        ),
                        currency: CurrencySchema,
                        id: v.pipe(v.string(), v.metadata({ examples: ['12345'] })),
                        modifier_group_id: v.pipe(v.string(), v.metadata({ examples: ['123'] })),
                        name: v.pipe(
                          v.string(),
                          v.metadata({ examples: ['New York Strip Steak - no cheese'] }),
                        ),
                      }),
                    ),
                  ),
                  v.description(
                    'Customizable options – toppings, add-ons, or special requests – create item modifiers. Modifiers that are applied to items will display on your customers’ digital receipts',
                  ),
                ),
                name: v.pipe(v.string(), v.metadata({ examples: ['New York Strip Steak'] })),
                quantity: QuantitySchema,
                total_amount: v.pipe(
                  v.nullable(v.pipe(v.number(), v.integer())),
                  v.metadata({ examples: [27500] }),
                ),
                total_discount: v.pipe(
                  v.nullable(v.pipe(v.number(), v.integer())),
                  v.metadata({ examples: [3000] }),
                ),
                total_tax: v.pipe(
                  v.nullable(v.pipe(v.number(), v.integer())),
                  v.metadata({ examples: [2000] }),
                ),
                unit_price: UnitPriceSchema,
              }),
            ),
          ),
        ),
        location_id: v.pipe(v.string(), v.metadata({ examples: ['12345'] })),
        merchant_id: v.pipe(v.string(), v.metadata({ examples: ['12345'] })),
        note: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'A note with information about this order, may be printed on the order receipt and displayed in apps',
            ),
          ),
        ),
        order_date: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                ),
              ),
            ),
            v.metadata({ examples: ['2022-08-12'] }),
          ),
        ),
        order_number: v.optional(v.pipe(v.string(), v.metadata({ examples: ['1F'] }))),
        order_type_id: v.optional(v.pipe(v.string(), v.metadata({ examples: ['12345'] }))),
        payment_status: v.optional(
          v.pipe(
            v.picklist([
              'open',
              'paid',
              'refunded',
              'credited',
              'partially_paid',
              'partially_refunded',
              'unknown',
            ]),
            v.description('Is this order paid or not?'),
            v.metadata({ examples: ['open'] }),
          ),
        ),
        payments: v.optional(
          v.array(
            v.partial(
              v.object({
                amount: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [27500] })),
                currency: CurrencySchema,
                id: IdSchema,
              }),
            ),
          ),
        ),
        reference_id: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'An optional user-defined reference ID that associates this record with another entity in an external system. For example, a customer ID from an external customer management system.',
            ),
            v.metadata({ examples: ['my-order-001'] }),
          ),
        ),
        refunded: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [false] }))),
        refunds: v.optional(
          v.array(
            v.partial(
              v.object({
                amount: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [27500] })),
                currency: CurrencySchema,
                id: IdSchema,
                location_id: IdSchema,
                reason: v.pipe(
                  v.string(),
                  v.metadata({ examples: ['The reason for the refund being issued.'] }),
                ),
                status: v.picklist(['pending', 'approved', 'rejected', 'failed']),
                tender_id: IdSchema,
                transaction_id: IdSchema,
              }),
            ),
          ),
        ),
        seat: v.optional(v.pipe(v.string(), v.metadata({ examples: ['23F'] }))),
        service_charges: v.optional(ServiceChargesSchema),
        source: v.optional(
          v.pipe(
            v.nullable(
              v.picklist([
                'in-store',
                'online',
                'opt',
                'api',
                'kiosk',
                'caller-id',
                'google',
                'invoice',
              ]),
            ),
            v.description('Source of order. Indicates the way that the order was placed.'),
            v.metadata({ examples: ['api'], readOnly: true }),
          ),
        ),
        status: v.optional(
          v.pipe(
            v.picklist(['open', 'draft', 'delivered', 'delayed', 'voided', 'completed', 'hidden']),
            v.description(
              "Order status. Clover specific: If no value is set, the status defaults to hidden, which indicates a hidden order. A hidden order is not displayed in user interfaces and can only be retrieved by its id. When creating an order via the REST API the value must be manually set to 'open'. More info [https://docs.clover.com/reference/orderupdateorder]()",
            ),
            v.metadata({ examples: ['open'] }),
          ),
        ),
        table: v.optional(v.pipe(v.string(), v.metadata({ examples: ['1F'] }))),
        taxes: v.optional(
          v.array(
            v.partial(
              v.object({
                amount: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [27500] })),
                auto_applied: v.pipe(
                  v.boolean(),
                  v.description(
                    'Square-only: Determines whether the tax was automatically applied to the order based on the catalog configuration. For an example, see Automatically Apply Taxes to an Order. [https://developer.squareup.com/docs/orders-api/apply-taxes-and-discounts/auto-apply-taxes]()',
                  ),
                  v.metadata({ examples: [true] }),
                ),
                currency: CurrencySchema,
                id: v.pipe(v.string(), v.metadata({ examples: ['state-sales-tax'] })),
                name: v.pipe(
                  v.string(),
                  v.description("The tax's name."),
                  v.metadata({ examples: ['State Sales Tax'] }),
                ),
                percentage: PercentageSchema,
                scope: v.picklist(['order', 'line_item']),
                type: v.picklist(['unknown', 'additive', 'inclusive']),
              }),
            ),
          ),
        ),
        tenders: v.optional(
          v.array(
            v.partial(
              v.object({
                amount: v.pipe(v.number(), v.metadata({ examples: [27500] })),
                buyer_tendered_cash_amount: v.pipe(
                  v.nullable(v.pipe(v.number(), v.integer())),
                  v.description(
                    'The amount (in cents) of cash tendered by the buyer. Only applicable when the tender type is cash.',
                  ),
                  v.metadata({ examples: [27500] }),
                ),
                card: PaymentCardSchema,
                card_entry_method: v.pipe(
                  v.nullable(v.picklist(['evm', 'swiped', 'keyed', 'on-file', 'contactless'])),
                  v.description(
                    'The entry method of the card. Only applicable when the tender type is card.',
                  ),
                  v.metadata({ examples: ['swiped'] }),
                ),
                card_status: v.pipe(
                  v.nullable(v.picklist(['authorized', 'captured', 'failed', 'voided'])),
                  v.description(
                    'The status of the card. Only applicable when the tender type is card.',
                  ),
                  v.metadata({ examples: ['authorized'] }),
                ),
                change_back_cash_amount: v.pipe(
                  v.nullable(v.pipe(v.number(), v.integer())),
                  v.description(
                    'The amount (in cents) of cash returned to the buyer. Only applicable when the tender type is cash.',
                  ),
                  v.metadata({ examples: [27500] }),
                ),
                currency: CurrencySchema,
                id: IdSchema,
                location_id: IdSchema,
                name: v.pipe(v.string(), v.metadata({ examples: ['10% off'] })),
                note: v.pipe(
                  v.string(),
                  v.metadata({
                    examples: [
                      'An optional note associated with the tender at the time of payment.',
                    ],
                  }),
                ),
                payment_id: IdSchema,
                percentage: v.pipe(v.number(), v.metadata({ examples: [10] })),
                total_amount: v.pipe(
                  v.nullable(v.pipe(v.number(), v.integer())),
                  v.metadata({ examples: [27.5] }),
                ),
                total_discount: v.pipe(
                  v.nullable(v.pipe(v.number(), v.integer())),
                  v.metadata({ examples: [3] }),
                ),
                total_processing_fee: v.pipe(
                  v.nullable(v.pipe(v.number(), v.integer())),
                  v.metadata({ examples: [0] }),
                ),
                total_refund: v.pipe(
                  v.nullable(v.pipe(v.number(), v.integer())),
                  v.metadata({ examples: [0] }),
                ),
                total_service_charge: v.pipe(
                  v.nullable(v.pipe(v.number(), v.integer())),
                  v.metadata({ examples: [0] }),
                ),
                total_tax: v.pipe(
                  v.nullable(v.pipe(v.number(), v.integer())),
                  v.metadata({ examples: [2.75] }),
                ),
                total_tip: v.pipe(
                  v.nullable(v.pipe(v.number(), v.integer())),
                  v.metadata({ examples: [7] }),
                ),
                transaction_id: IdSchema,
                type: v.pipe(
                  v.picklist(['cash', 'card', 'other']),
                  v.metadata({ examples: ['cash'] }),
                ),
              }),
            ),
          ),
        ),
        title: v.optional(v.string()),
        total_amount: v.optional(
          v.pipe(v.nullable(v.pipe(v.number(), v.integer())), v.metadata({ examples: [275] })),
        ),
        total_discount: v.optional(
          v.pipe(v.nullable(v.pipe(v.number(), v.integer())), v.metadata({ examples: [300] })),
        ),
        total_refund: v.optional(
          v.pipe(v.nullable(v.pipe(v.number(), v.integer())), v.metadata({ examples: [0] })),
        ),
        total_service_charge: v.optional(
          v.pipe(v.nullable(v.pipe(v.number(), v.integer())), v.metadata({ examples: [0] })),
        ),
        total_tax: v.optional(
          v.pipe(v.nullable(v.pipe(v.number(), v.integer())), v.metadata({ examples: [275] })),
        ),
        total_tip: v.optional(
          v.pipe(v.nullable(v.pipe(v.number(), v.integer())), v.metadata({ examples: [700] })),
        ),
        updated_at: v.optional(UpdatedAtSchema),
        updated_by: v.optional(UpdatedBySchema),
        version: v.optional(VersionSchema),
        voided: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [false] }))),
        voided_at: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.metadata({ examples: ['2020-09-30T07:43:32.000Z'], readOnly: true }),
          ),
        ),
      }),
    )
    .output(CreateOrderResponseSchema),
  getPosPayments: oc
    .route({
      method: 'GET',
      path: '/pos/payments',
      tags: ['Payments'],
      summary: 'List Payments',
      description: 'List Payments',
      successDescription: 'PosPayments',
    })
    .input(
      v.object({
        raw: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        cursor: v.optional(v.nullable(v.string())),
        limit: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 200 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(200),
              ),
              '20',
            ),
            v.metadata({ default: 20 }),
          ),
        ),
        fields: v.optional(v.nullable(v.string())),
      }),
    )
    .output(GetPosPaymentsResponseSchema),
  postPosPayments: oc
    .route({
      method: 'POST',
      path: '/pos/payments',
      tags: ['Payments'],
      summary: 'Create Payment',
      description: 'Create Payment',
      successStatus: 201,
      successDescription: 'PosPayments',
    })
    .input(
      v.object({
        raw: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        amount: v.pipe(v.number(), v.metadata({ examples: [27.5] })),
        app_fee: v.optional(
          v.pipe(
            v.number(),
            v.description(
              'The amount the developer is taking as a fee for facilitating the payment on behalf of the seller.',
            ),
            v.metadata({ examples: [3] }),
          ),
        ),
        approved: v.optional(
          v.pipe(
            v.number(),
            v.description('The initial amount of money approved for this payment.'),
            v.metadata({ examples: [37.5] }),
          ),
        ),
        bank_account: v.optional(PosBankAccountSchema),
        card_details: v.optional(v.partial(v.object({ card: PaymentCardSchema }))),
        cash: v.optional(
          v.pipe(
            v.partial(
              v.object({
                amount: v.pipe(v.any(), v.description('The amount of cash given by the customer.')),
                charge_back_amount: v.pipe(
                  v.any(),
                  v.description(
                    'The amount of change due back to the buyer. For Square: this read-only field is calculated from the amount_money and buyer_supplied_money fields.',
                  ),
                ),
              }),
            ),
            v.description('Cash details for this payment'),
          ),
        ),
        change_back_cash_amount: v.optional(v.pipe(v.number(), v.metadata({ examples: [20] }))),
        created_at: v.optional(CreatedAtSchema),
        created_by: v.optional(CreatedBySchema),
        currency: CurrencySchema,
        customer_id: v.pipe(v.string(), v.metadata({ examples: ['12345'] })),
        device_id: v.optional(v.pipe(v.string(), v.metadata({ examples: ['12345'] }))),
        employee_id: v.optional(v.pipe(v.string(), v.metadata({ examples: ['12345'] }))),
        external_details: v.optional(
          v.pipe(
            v.object({
              source: v.pipe(
                v.pipe(v.string(), v.maxCodePoints(255)),
                v.description(
                  'A description of the external payment source. For example, \n"Food Delivery Service".',
                ),
              ),
              source_fee_amount: v.optional(
                v.pipe(
                  v.number(),
                  v.description(
                    'The fees paid to the source. The amount minus this field is the net amount seller receives.',
                  ),
                  v.metadata({ examples: [2.5] }),
                ),
              ),
              source_id: v.optional(
                v.pipe(
                  v.pipe(v.string(), v.maxCodePoints(255)),
                  v.description('An ID to associate the payment to its originating source.'),
                ),
              ),
              type: v.pipe(
                v.picklist([
                  'check',
                  'bank_transfer',
                  'other_gift_card',
                  'crypto',
                  'square_cash',
                  'social',
                  'external',
                  'emoney',
                  'card',
                  'stored_balance',
                  'food_voucher',
                  'other',
                ]),
                v.description(
                  'The type of external payment the seller received. It can be one of the following:\n- CHECK - Paid using a physical check.\n- BANK_TRANSFER - Paid using external bank transfer.\n- OTHER\\_GIFT\\_CARD - Paid using a non-Square gift card.\n- CRYPTO - Paid using a crypto currency.\n- SQUARE_CASH - Paid using Square Cash App.\n- SOCIAL - Paid using peer-to-peer payment applications.\n- EXTERNAL - A third-party application gathered this payment outside of Square.\n- EMONEY - Paid using an E-money provider.\n- CARD - A credit or debit card that Square does not support.\n- STORED_BALANCE - Use for house accounts, store credit, and so forth.\n- FOOD_VOUCHER - Restaurant voucher provided by employers to employees to pay for meals\n- OTHER - A type not listed here.',
                ),
              ),
            }),
            v.description('Details about an external payment.'),
          ),
        ),
        external_payment_id: v.optional(v.pipe(v.string(), v.metadata({ examples: ['12345'] }))),
        id: v.optional(IdSchema),
        idempotency_key: v.optional(IdempotencyKeySchema),
        location_id: v.optional(v.pipe(v.string(), v.metadata({ examples: ['12345'] }))),
        merchant_id: v.optional(v.pipe(v.string(), v.metadata({ examples: ['12345'] }))),
        order_id: v.pipe(v.string(), v.metadata({ examples: ['12345'] })),
        processing_fees: v.optional(
          v.pipe(
            v.array(
              v.partial(
                v.object({
                  amount: v.pipe(v.number(), v.metadata({ examples: [1.05] })),
                  effective_at: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ),
                    v.metadata({ examples: ['2020-09-30T07:43:32.000Z'] }),
                  ),
                  processing_type: v.picklist(['initial', 'adjustment']),
                }),
              ),
            ),
            v.metadata({
              examples: [
                [
                  {
                    amount: 1.05,
                    effective_at: '2020-09-30T07:43:32.000Z',
                    processing_type: 'initial',
                  },
                ],
              ],
            }),
          ),
        ),
        refunded: v.optional(
          v.pipe(
            v.number(),
            v.description('The initial amount of money approved for this payment.'),
            v.metadata({ examples: [37.5] }),
          ),
        ),
        service_charges: v.optional(ServiceChargesSchema),
        source: v.optional(
          v.pipe(
            v.picklist(['card', 'bank_account', 'wallet', 'bnpl', 'cash', 'external', 'other']),
            v.description('Source of this payment.'),
            v.metadata({ examples: ['external'] }),
          ),
        ),
        source_id: v.pipe(
          v.string(),
          v.description(
            'The ID for the source of funds for this payment. Square-only: This can be a payment token (card nonce) generated by the payment form or a card on file made linked to the customer. if recording a payment that the seller received outside of Square, specify either `CASH` or `EXTERNAL`.',
          ),
          v.metadata({ examples: ['12345'] }),
        ),
        status: v.optional(
          v.pipe(
            v.picklist(['approved', 'pending', 'completed', 'canceled', 'failed', 'other']),
            v.description('Status of this payment.'),
            v.metadata({ examples: ['approved'] }),
          ),
        ),
        tax: v.optional(v.pipe(v.number(), v.metadata({ examples: [20] }))),
        tender_id: v.pipe(v.string(), v.metadata({ examples: ['12345'] })),
        tip: v.optional(v.pipe(v.number(), v.metadata({ examples: [7] }))),
        total: v.optional(v.pipe(v.number(), v.metadata({ examples: [37.5] }))),
        updated_at: v.optional(UpdatedAtSchema),
        updated_by: v.optional(UpdatedBySchema),
        wallet: v.optional(
          v.pipe(
            v.partial(
              v.object({
                status: v.pipe(
                  v.picklist(['authorized', 'captured', 'voided', 'failed', 'other']),
                  v.description(
                    'The status of the wallet payment. The status can be AUTHORIZED, CAPTURED, VOIDED, or FAILED.',
                  ),
                ),
              }),
            ),
            v.description(
              'Wallet details for this payment. This field is currently not available. Reach out to our team for more info.',
            ),
          ),
        ),
      }),
    )
    .output(CreatePosPaymentResponseSchema),
  getPosPaymentsId: oc
    .route({
      method: 'GET',
      path: '/pos/payments/{id}',
      tags: ['Payments'],
      summary: 'Get Payment',
      description: 'Get Payment',
      successDescription: 'PosPayments',
    })
    .input(
      v.object({
        id: v.string(),
        raw: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        fields: v.optional(v.nullable(v.string())),
      }),
    )
    .output(GetPosPaymentResponseSchema),
  deletePosPaymentsId: oc
    .route({
      method: 'DELETE',
      path: '/pos/payments/{id}',
      tags: ['Payments'],
      summary: 'Delete Payment',
      description: 'Delete Payment',
      successDescription: 'PosPayments',
    })
    .input(
      v.object({
        id: v.string(),
        raw: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
      }),
    )
    .output(DeletePosPaymentResponseSchema),
  patchPosPaymentsId: oc
    .route({
      method: 'PATCH',
      path: '/pos/payments/{id}',
      tags: ['Payments'],
      summary: 'Update Payment',
      description: 'Update Payment',
      successDescription: 'PosPayments',
    })
    .input(
      v.object({
        id: v.string(),
        raw: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        amount: v.pipe(v.number(), v.metadata({ examples: [27.5] })),
        app_fee: v.optional(
          v.pipe(
            v.number(),
            v.description(
              'The amount the developer is taking as a fee for facilitating the payment on behalf of the seller.',
            ),
            v.metadata({ examples: [3] }),
          ),
        ),
        approved: v.optional(
          v.pipe(
            v.number(),
            v.description('The initial amount of money approved for this payment.'),
            v.metadata({ examples: [37.5] }),
          ),
        ),
        bank_account: v.optional(PosBankAccountSchema),
        card_details: v.optional(v.partial(v.object({ card: PaymentCardSchema }))),
        cash: v.optional(
          v.pipe(
            v.partial(
              v.object({
                amount: v.pipe(v.any(), v.description('The amount of cash given by the customer.')),
                charge_back_amount: v.pipe(
                  v.any(),
                  v.description(
                    'The amount of change due back to the buyer. For Square: this read-only field is calculated from the amount_money and buyer_supplied_money fields.',
                  ),
                ),
              }),
            ),
            v.description('Cash details for this payment'),
          ),
        ),
        change_back_cash_amount: v.optional(v.pipe(v.number(), v.metadata({ examples: [20] }))),
        created_at: v.optional(CreatedAtSchema),
        created_by: v.optional(CreatedBySchema),
        currency: CurrencySchema,
        customer_id: v.pipe(v.string(), v.metadata({ examples: ['12345'] })),
        device_id: v.optional(v.pipe(v.string(), v.metadata({ examples: ['12345'] }))),
        employee_id: v.optional(v.pipe(v.string(), v.metadata({ examples: ['12345'] }))),
        external_details: v.optional(
          v.pipe(
            v.object({
              source: v.pipe(
                v.pipe(v.string(), v.maxCodePoints(255)),
                v.description(
                  'A description of the external payment source. For example, \n"Food Delivery Service".',
                ),
              ),
              source_fee_amount: v.optional(
                v.pipe(
                  v.number(),
                  v.description(
                    'The fees paid to the source. The amount minus this field is the net amount seller receives.',
                  ),
                  v.metadata({ examples: [2.5] }),
                ),
              ),
              source_id: v.optional(
                v.pipe(
                  v.pipe(v.string(), v.maxCodePoints(255)),
                  v.description('An ID to associate the payment to its originating source.'),
                ),
              ),
              type: v.pipe(
                v.picklist([
                  'check',
                  'bank_transfer',
                  'other_gift_card',
                  'crypto',
                  'square_cash',
                  'social',
                  'external',
                  'emoney',
                  'card',
                  'stored_balance',
                  'food_voucher',
                  'other',
                ]),
                v.description(
                  'The type of external payment the seller received. It can be one of the following:\n- CHECK - Paid using a physical check.\n- BANK_TRANSFER - Paid using external bank transfer.\n- OTHER\\_GIFT\\_CARD - Paid using a non-Square gift card.\n- CRYPTO - Paid using a crypto currency.\n- SQUARE_CASH - Paid using Square Cash App.\n- SOCIAL - Paid using peer-to-peer payment applications.\n- EXTERNAL - A third-party application gathered this payment outside of Square.\n- EMONEY - Paid using an E-money provider.\n- CARD - A credit or debit card that Square does not support.\n- STORED_BALANCE - Use for house accounts, store credit, and so forth.\n- FOOD_VOUCHER - Restaurant voucher provided by employers to employees to pay for meals\n- OTHER - A type not listed here.',
                ),
              ),
            }),
            v.description('Details about an external payment.'),
          ),
        ),
        external_payment_id: v.optional(v.pipe(v.string(), v.metadata({ examples: ['12345'] }))),
        idempotency_key: v.optional(IdempotencyKeySchema),
        location_id: v.optional(v.pipe(v.string(), v.metadata({ examples: ['12345'] }))),
        merchant_id: v.optional(v.pipe(v.string(), v.metadata({ examples: ['12345'] }))),
        order_id: v.pipe(v.string(), v.metadata({ examples: ['12345'] })),
        processing_fees: v.optional(
          v.pipe(
            v.array(
              v.partial(
                v.object({
                  amount: v.pipe(v.number(), v.metadata({ examples: [1.05] })),
                  effective_at: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ),
                    v.metadata({ examples: ['2020-09-30T07:43:32.000Z'] }),
                  ),
                  processing_type: v.picklist(['initial', 'adjustment']),
                }),
              ),
            ),
            v.metadata({
              examples: [
                [
                  {
                    amount: 1.05,
                    effective_at: '2020-09-30T07:43:32.000Z',
                    processing_type: 'initial',
                  },
                ],
              ],
            }),
          ),
        ),
        refunded: v.optional(
          v.pipe(
            v.number(),
            v.description('The initial amount of money approved for this payment.'),
            v.metadata({ examples: [37.5] }),
          ),
        ),
        service_charges: v.optional(ServiceChargesSchema),
        source: v.optional(
          v.pipe(
            v.picklist(['card', 'bank_account', 'wallet', 'bnpl', 'cash', 'external', 'other']),
            v.description('Source of this payment.'),
            v.metadata({ examples: ['external'] }),
          ),
        ),
        source_id: v.pipe(
          v.string(),
          v.description(
            'The ID for the source of funds for this payment. Square-only: This can be a payment token (card nonce) generated by the payment form or a card on file made linked to the customer. if recording a payment that the seller received outside of Square, specify either `CASH` or `EXTERNAL`.',
          ),
          v.metadata({ examples: ['12345'] }),
        ),
        status: v.optional(
          v.pipe(
            v.picklist(['approved', 'pending', 'completed', 'canceled', 'failed', 'other']),
            v.description('Status of this payment.'),
            v.metadata({ examples: ['approved'] }),
          ),
        ),
        tax: v.optional(v.pipe(v.number(), v.metadata({ examples: [20] }))),
        tender_id: v.pipe(v.string(), v.metadata({ examples: ['12345'] })),
        tip: v.optional(v.pipe(v.number(), v.metadata({ examples: [7] }))),
        total: v.optional(v.pipe(v.number(), v.metadata({ examples: [37.5] }))),
        updated_at: v.optional(UpdatedAtSchema),
        updated_by: v.optional(UpdatedBySchema),
        wallet: v.optional(
          v.pipe(
            v.partial(
              v.object({
                status: v.pipe(
                  v.picklist(['authorized', 'captured', 'voided', 'failed', 'other']),
                  v.description(
                    'The status of the wallet payment. The status can be AUTHORIZED, CAPTURED, VOIDED, or FAILED.',
                  ),
                ),
              }),
            ),
            v.description(
              'Wallet details for this payment. This field is currently not available. Reach out to our team for more info.',
            ),
          ),
        ),
      }),
    )
    .output(UpdatePosPaymentResponseSchema),
  getPosTenders: oc
    .route({
      method: 'GET',
      path: '/pos/tenders',
      tags: ['Tenders'],
      summary: 'List Tenders',
      description: 'List Tenders',
      successDescription: 'Tenders',
    })
    .input(
      v.object({
        raw: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        cursor: v.optional(v.nullable(v.string())),
        limit: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 200 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(200),
              ),
              '20',
            ),
            v.metadata({ default: 20 }),
          ),
        ),
        fields: v.optional(v.nullable(v.string())),
      }),
    )
    .output(GetTendersResponseSchema),
  postPosTenders: oc
    .route({
      method: 'POST',
      path: '/pos/tenders',
      tags: ['Tenders'],
      summary: 'Create Tender',
      description: 'Create Tender',
      successStatus: 201,
      successDescription: 'Tenders',
    })
    .input(
      v.object({
        raw: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        active: v.optional(ActiveSchema),
        allows_tipping: v.optional(
          v.pipe(
            v.optional(v.boolean(), true),
            v.description('Allow tipping on payment from tender'),
          ),
        ),
        created_at: v.optional(CreatedAtSchema),
        created_by: v.optional(CreatedBySchema),
        editable: v.optional(HiddenSchema),
        hidden: v.optional(HiddenSchema),
        id: v.optional(IdSchema),
        key: v.optional(
          v.pipe(v.nullable(v.string()), v.metadata({ examples: ['com.clover.tender.cash'] })),
        ),
        label: v.optional(v.pipe(v.nullable(v.string()), v.metadata({ examples: ['Cash'] }))),
        opens_cash_drawer: v.optional(
          v.pipe(
            v.optional(v.boolean(), true),
            v.description('If this tender opens the cash drawer'),
          ),
        ),
        updated_at: v.optional(UpdatedAtSchema),
        updated_by: v.optional(UpdatedBySchema),
      }),
    )
    .output(CreateTenderResponseSchema),
  getPosTendersId: oc
    .route({
      method: 'GET',
      path: '/pos/tenders/{id}',
      tags: ['Tenders'],
      summary: 'Get Tender',
      description: 'Get Tender',
      successDescription: 'Tenders',
    })
    .input(
      v.object({
        id: v.string(),
        raw: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        fields: v.optional(v.nullable(v.string())),
      }),
    )
    .output(GetTenderResponseSchema),
  deletePosTendersId: oc
    .route({
      method: 'DELETE',
      path: '/pos/tenders/{id}',
      tags: ['Tenders'],
      summary: 'Delete Tender',
      description: 'Delete Tender',
      successDescription: 'Tenders',
    })
    .input(
      v.object({
        id: v.string(),
        raw: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
      }),
    )
    .output(DeleteTenderResponseSchema),
  patchPosTendersId: oc
    .route({
      method: 'PATCH',
      path: '/pos/tenders/{id}',
      tags: ['Tenders'],
      summary: 'Update Tender',
      description: 'Update Tender',
      successDescription: 'Tenders',
    })
    .input(
      v.object({
        id: v.string(),
        raw: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        active: v.optional(ActiveSchema),
        allows_tipping: v.optional(
          v.pipe(
            v.optional(v.boolean(), true),
            v.description('Allow tipping on payment from tender'),
          ),
        ),
        created_at: v.optional(CreatedAtSchema),
        created_by: v.optional(CreatedBySchema),
        editable: v.optional(HiddenSchema),
        hidden: v.optional(HiddenSchema),
        key: v.optional(
          v.pipe(v.nullable(v.string()), v.metadata({ examples: ['com.clover.tender.cash'] })),
        ),
        label: v.optional(v.pipe(v.nullable(v.string()), v.metadata({ examples: ['Cash'] }))),
        opens_cash_drawer: v.optional(
          v.pipe(
            v.optional(v.boolean(), true),
            v.description('If this tender opens the cash drawer'),
          ),
        ),
        updated_at: v.optional(UpdatedAtSchema),
        updated_by: v.optional(UpdatedBySchema),
      }),
    )
    .output(UpdateTenderResponseSchema),
}
