import { oc } from '@orpc/contract'
import { type } from 'arktype'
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
      type({
        'raw?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'cursor?': type('string | null'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 200'),
        'fields?': type('string | null'),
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
      type({
        'raw?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'abbreviation?': type('string'),
        'absent_at_location_ids?': type('string[]').describe(
          'A list of locations where the object is not present, even if present_at_all_locations is true. This can include locations that are deactivated.',
        ),
        'available?': AvailableSchema,
        'available_for_pickup?': type('boolean'),
        'available_online?': type('boolean'),
        'categories?': type(
          type({ 'id?': IdSchema, 'image_ids?': type(IdSchema).array(), 'name?': 'string' }),
        ).array(),
        'code?': type('string').describe('Product code, e.g. UPC or EAN'),
        'cost?': type('number'),
        'created_at?': CreatedAtSchema,
        'created_by?': CreatedBySchema,
        'deleted?': DeletedSchema,
        'description?': type('string'),
        'hidden?': HiddenSchema,
        'id?': type('string'),
        'idempotency_key?': IdempotencyKeySchema,
        'modifier_groups?': type(type({ 'id?': IdSchema })).array(),
        name: type('string'),
        'options?': type(type({ 'attribute_id?': 'string', 'id?': 'string', 'name?': 'string' }))
          .array()
          .describe("List of options pertaining to this item's attribute variation"),
        'present_at_all_locations?': type('boolean'),
        'price_amount?': type('number'),
        'price_currency?': CurrencySchema,
        'pricing_type?': type("'fixed' | 'variable' | 'per_unit' | 'other'"),
        'product_type?': type("'regular' | 'other'"),
        'sku?': type('string').describe('SKU of the item'),
        'tax_ids?': type('string[]').describe('A list of Tax IDs for the product.'),
        'updated_at?': UpdatedAtSchema,
        'updated_by?': UpdatedBySchema,
        'variations?': type(
          type({
            'created_at?': CreatedAtSchema,
            'id?': IdSchema,
            'item_id?': IdSchema,
            'name?': 'string',
            'present_at_all_locations?': 'boolean',
            'price_amount?': 'number',
            'price_currency?': CurrencySchema,
            'pricing_type?': "'fixed' | 'variable' | 'other'",
            'sequence?': SequenceSchema,
            'sku?': 'string',
            'stockable?': 'boolean',
            'updated_at?': UpdatedAtSchema,
            'version?': UpdatedBySchema,
          }),
        ).array(),
        'version?': UpdatedBySchema,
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
      type({
        id: type('string'),
        'raw?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'fields?': type('string | null'),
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
      type({
        id: type('string'),
        'raw?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
      type({
        id: type('string'),
        'raw?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'abbreviation?': type('string'),
        'absent_at_location_ids?': type('string[]').describe(
          'A list of locations where the object is not present, even if present_at_all_locations is true. This can include locations that are deactivated.',
        ),
        'available?': AvailableSchema,
        'available_for_pickup?': type('boolean'),
        'available_online?': type('boolean'),
        'categories?': type(
          type({ 'id?': IdSchema, 'image_ids?': type(IdSchema).array(), 'name?': 'string' }),
        ).array(),
        'code?': type('string').describe('Product code, e.g. UPC or EAN'),
        'cost?': type('number'),
        'created_at?': CreatedAtSchema,
        'created_by?': CreatedBySchema,
        'deleted?': DeletedSchema,
        'description?': type('string'),
        'hidden?': HiddenSchema,
        'idempotency_key?': IdempotencyKeySchema,
        'modifier_groups?': type(type({ 'id?': IdSchema })).array(),
        name: type('string'),
        'options?': type(type({ 'attribute_id?': 'string', 'id?': 'string', 'name?': 'string' }))
          .array()
          .describe("List of options pertaining to this item's attribute variation"),
        'present_at_all_locations?': type('boolean'),
        'price_amount?': type('number'),
        'price_currency?': CurrencySchema,
        'pricing_type?': type("'fixed' | 'variable' | 'per_unit' | 'other'"),
        'product_type?': type("'regular' | 'other'"),
        'sku?': type('string').describe('SKU of the item'),
        'tax_ids?': type('string[]').describe('A list of Tax IDs for the product.'),
        'updated_at?': UpdatedAtSchema,
        'updated_by?': UpdatedBySchema,
        'variations?': type(
          type({
            'created_at?': CreatedAtSchema,
            'id?': IdSchema,
            'item_id?': IdSchema,
            'name?': 'string',
            'present_at_all_locations?': 'boolean',
            'price_amount?': 'number',
            'price_currency?': CurrencySchema,
            'pricing_type?': "'fixed' | 'variable' | 'other'",
            'sequence?': SequenceSchema,
            'sku?': 'string',
            'stockable?': 'boolean',
            'updated_at?': UpdatedAtSchema,
            'version?': UpdatedBySchema,
          }),
        ).array(),
        'version?': UpdatedBySchema,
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
      type({
        'raw?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'cursor?': type('string | null'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 200'),
        'fields?': type('string | null'),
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
      type({
        'raw?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'address?': AddressSchema,
        'business_name?': type('string | null').describe('The business name of the location'),
        'created_at?': CreatedAtSchema,
        'created_by?': CreatedBySchema,
        'currency?': CurrencySchema,
        'id?': IdSchema,
        'merchant_id?': type('string'),
        'name?': type('string | null').describe('The name of the location'),
        'status?': type("'active' | 'inactive' | 'other' | null").describe(
          'Status of this location.',
        ),
        'updated_at?': UpdatedAtSchema,
        'updated_by?': UpdatedBySchema,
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
      type({
        id: type('string'),
        'raw?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'fields?': type('string | null'),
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
      type({
        id: type('string'),
        'raw?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
      type({
        id: type('string'),
        'raw?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'address?': AddressSchema,
        'business_name?': type('string | null').describe('The business name of the location'),
        'created_at?': CreatedAtSchema,
        'created_by?': CreatedBySchema,
        'currency?': CurrencySchema,
        'merchant_id?': type('string'),
        'name?': type('string | null').describe('The name of the location'),
        'status?': type("'active' | 'inactive' | 'other' | null").describe(
          'Status of this location.',
        ),
        'updated_at?': UpdatedAtSchema,
        'updated_by?': UpdatedBySchema,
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
      type({
        'raw?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'cursor?': type('string | null'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 200'),
        'fields?': type('string | null'),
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
      type({
        'raw?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'address?': AddressSchema,
        'created_at?': CreatedAtSchema,
        'created_by?': CreatedBySchema,
        'currency?': CurrencySchema,
        'id?': IdSchema,
        'language?': type('string | null').describe(
          'language code according to ISO 639-1. For the United States - EN',
        ),
        'main_location_id?': type('string | null').describe('The main location ID of the merchant'),
        'name?': type('string | null').describe('The name of the merchant'),
        'owner_id?': type('string'),
        'service_charges?': type(ServiceChargeSchema).array(),
        'status?': type("'active' | 'inactive' | 'other' | null").describe(
          'Status of this merchant.',
        ),
        'updated_at?': UpdatedAtSchema,
        'updated_by?': UpdatedBySchema,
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
      type({
        id: type('string'),
        'raw?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'fields?': type('string | null'),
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
      type({
        id: type('string'),
        'raw?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
      type({
        id: type('string'),
        'raw?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'address?': AddressSchema,
        'created_at?': CreatedAtSchema,
        'created_by?': CreatedBySchema,
        'currency?': CurrencySchema,
        'language?': type('string | null').describe(
          'language code according to ISO 639-1. For the United States - EN',
        ),
        'main_location_id?': type('string | null').describe('The main location ID of the merchant'),
        'name?': type('string | null').describe('The name of the merchant'),
        'owner_id?': type('string'),
        'service_charges?': type(ServiceChargeSchema).array(),
        'status?': type("'active' | 'inactive' | 'other' | null").describe(
          'Status of this merchant.',
        ),
        'updated_at?': UpdatedAtSchema,
        'updated_by?': UpdatedBySchema,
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
      type({
        'raw?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'cursor?': type('string | null'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 200'),
        'fields?': type('string | null'),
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
      type({
        'raw?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'alternate_name?': type('string'),
        'created_at?': CreatedAtSchema,
        'created_by?': CreatedBySchema,
        'deleted?': DeletedSchema,
        'id?': IdSchema,
        'maximum_allowed?': type('number.integer'),
        'minimum_required?': type('number.integer'),
        'modifiers?': type(
          type({
            'alternate_name?': 'string',
            'available?': AvailableSchema,
            'currency?': CurrencySchema,
            'id?': 'string',
            'name?': 'string',
            'price_amount?': 'number',
          }),
        ).array(),
        'name?': type('string'),
        'present_at_all_locations?': type('boolean'),
        'row_version?': RowVersionSchema,
        'selection_type?': type("'single' | 'multiple'"),
        'updated_at?': UpdatedAtSchema,
        'updated_by?': UpdatedBySchema,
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
      type({
        id: type('string'),
        'raw?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'fields?': type('string | null'),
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
      type({
        id: type('string'),
        'raw?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
      type({
        id: type('string'),
        'raw?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'alternate_name?': type('string'),
        'created_at?': CreatedAtSchema,
        'created_by?': CreatedBySchema,
        'deleted?': DeletedSchema,
        'maximum_allowed?': type('number.integer'),
        'minimum_required?': type('number.integer'),
        'modifiers?': type(
          type({
            'alternate_name?': 'string',
            'available?': AvailableSchema,
            'currency?': CurrencySchema,
            'id?': 'string',
            'name?': 'string',
            'price_amount?': 'number',
          }),
        ).array(),
        'name?': type('string'),
        'present_at_all_locations?': type('boolean'),
        'row_version?': RowVersionSchema,
        'selection_type?': type("'single' | 'multiple'"),
        'updated_at?': UpdatedAtSchema,
        'updated_by?': UpdatedBySchema,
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
      type({
        'raw?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'cursor?': type('string | null'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 200'),
        'fields?': type('string | null'),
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
      type({
        'raw?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'alternate_name?': type('string'),
        'available?': AvailableSchema,
        'created_at?': CreatedAtSchema,
        'created_by?': CreatedBySchema,
        'currency?': CurrencySchema,
        'id?': IdSchema,
        'idempotency_key?': IdempotencyKeySchema,
        modifier_group_id: type('string'),
        name: type('string'),
        'price_amount?': type('number'),
        'updated_at?': UpdatedAtSchema,
        'updated_by?': UpdatedBySchema,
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
      type({
        id: type('string'),
        'raw?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'filter?': ModifierGroupFilterSchema,
        'fields?': type('string | null'),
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
      type({
        id: type('string'),
        'raw?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'filter?': ModifierGroupFilterSchema,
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
      type({
        id: type('string'),
        'raw?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'alternate_name?': type('string'),
        'available?': AvailableSchema,
        'created_at?': CreatedAtSchema,
        'created_by?': CreatedBySchema,
        'currency?': CurrencySchema,
        'idempotency_key?': IdempotencyKeySchema,
        modifier_group_id: type('string'),
        name: type('string'),
        'price_amount?': type('number'),
        'updated_at?': UpdatedAtSchema,
        'updated_by?': UpdatedBySchema,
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
      type({
        'raw?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'cursor?': type('string | null'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 200'),
        'fields?': type('string | null'),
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
      type({
        'raw?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'created_at?': CreatedAtSchema,
        'created_by?': CreatedBySchema,
        'default?': type('boolean'),
        'id?': IdSchema,
        'name?': type('string'),
        'updated_at?': UpdatedAtSchema,
        'updated_by?': UpdatedBySchema,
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
      type({
        id: type('string'),
        'raw?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'fields?': type('string | null'),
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
      type({
        id: type('string'),
        'raw?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
      type({
        id: type('string'),
        'raw?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'created_at?': CreatedAtSchema,
        'created_by?': CreatedBySchema,
        'default?': type('boolean'),
        'name?': type('string'),
        'updated_at?': UpdatedAtSchema,
        'updated_by?': UpdatedBySchema,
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
      type({
        'raw?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'cursor?': type('string | null'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 200'),
        'location_id?': type('string'),
        'fields?': type('string | null'),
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
      type({
        'raw?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'closed_date?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ).or('null'),
        'created_at?': CreatedAtSchema,
        'created_by?': CreatedBySchema,
        'currency?': CurrencySchema,
        'customer_id?': type('string'),
        'customers?': type(
          type({
            'emails?': type(EmailSchema).array(),
            'first_name?': 'string | null',
            'id?': 'string',
            'last_name?': 'string | null',
            'middle_name?': 'string | null',
            'phone_numbers?': type(PhoneNumberSchema).array(),
          }),
        ).array(),
        'discounts?': type(
          type({
            'amount?': 'number.integer',
            'currency?': CurrencySchema,
            'id?': IdSchema,
            'name?': 'string',
            'product_id?': IdSchema,
            'scope?': "'order' | 'line_item'",
            'type?': "'percentage' | 'flat_fee'",
          }),
        ).array(),
        'employee_id?': type('string'),
        'fulfillments?': type(
          type({
            'id?': 'string',
            'pickup_details?': type({
              'accepted_at?': type(
                type(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).or('null'),
              'auto_complete_duration?': type('string | null').describe(
                "The duration of time after which an open and accepted pickup fulfillment is automatically moved to the COMPLETED state. The duration must be in RFC 3339 format (for example, 'P1W3D').",
              ),
              'cancel_reason?': type('string | null').describe(
                'A description of why the pickup was canceled.',
              ),
              'canceled_at?': type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ).describe(
                'Indicating when the fulfillment was canceled. The timestamp must be in RFC 3339 format\n(for example, "2016-09-04T23:59:33.123Z").',
              ),
              'curbside_pickup_details?': type({
                'buyer_arrived_at?': type(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ).describe(
                  'Indicating when the buyer arrived and is waiting for pickup. The timestamp must be in RFC 3339 format\n(for example, "2016-09-04T23:59:33.123Z").',
                ),
                'curbside_details?': type('string')
                  .narrow(
                    (data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'),
                  )
                  .describe(
                    'Specific details for curbside pickup, such as parking number and vehicle model.',
                  ),
              }).describe('Specific details for curbside pickup.'),
              'expired_at?': type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ).describe(
                'Indicating when the fulfillment expired. The timestamp must be in RFC 3339 format\n(for example, "2016-09-04T23:59:33.123Z").',
              ),
              'expires_at?': type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ).describe(
                'Indicating when this fulfillment expires if it is not accepted. The timestamp must be in RFC 3339 format\n(for example, "2016-09-04T23:59:33.123Z"). The expiration time can only be set up to 7 days in the future.\nIf `expires_at` is not set, this pickup fulfillment is automatically accepted when \nplaced.',
              ),
              'is_curbside_pickup?': type('boolean').describe(
                'If set to `true`, indicates that this pickup order is for curbside pickup, not in-store pickup.',
              ),
              'note?': type('string').describe(
                'A note meant to provide additional instructions about the pickup\nfulfillment displayed in the Square Point of Sale application and set by the API.',
              ),
              'picked_up_at?': type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ).describe(
                'Indicating when the fulfillment was picked up by the recipient. The timestamp must be in RFC 3339 format\n(for example, "2016-09-04T23:59:33.123Z").',
              ),
              'pickup_at?': type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ).describe(
                'The timestamp that represents the start of the pickup window. Must be in RFC 3339 timestamp format, e.g., \n"2016-09-04T23:59:33.123Z".\n\nFor fulfillments with the schedule type `ASAP`, this is automatically set\nto the current time plus the expected duration to prepare the fulfillment.',
              ),
              'pickup_window_duration?': type('string').describe(
                'The window of time in which the order should be picked up after the `pickup_at` timestamp.\nMust be in RFC 3339 duration format, e.g., "P1W3D". Can be used as an\ninformational guideline for merchants.',
              ),
              'placed_at?': type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ).describe(
                'Indicating when the fulfillment was placed. The timestamp must be in RFC 3339 format\n(for example, "2016-09-04T23:59:33.123Z").',
              ),
              'prep_time_duration?': type('string').describe(
                'The duration of time it takes to prepare this fulfillment.\nThe duration must be in RFC 3339 format (for example, "P1W3D").',
              ),
              'ready_at?': type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ).describe(
                'Indicating when the fulfillment is marked as ready for pickup. The timestamp must be in RFC 3339 format\n(for example, "2016-09-04T23:59:33.123Z").',
              ),
              'recipient?': type({
                'address?': AddressSchema,
                'customer_id?': 'string',
                'display_name?': 'string',
                'email?': EmailSchema,
                'phone_number?': PhoneNumberSchema,
              }),
              'rejected_at?': type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ).describe(
                'Indicating when the fulfillment was rejected. The timestamp must be in RFC 3339 format\n(for example, "2016-09-04T23:59:33.123Z").',
              ),
              'schedule_type?': type("'scheduled'").describe(
                'The schedule type of the pickup fulfillment.',
              ),
            }),
            'shipment_details?': type({}),
            'status?': type(
              "'proposed' | 'reserved' | 'prepared' | 'completed' | 'cancelled' | 'failed' | 'other'",
            ).describe('The state of the fulfillment.'),
            'type?': "'pickup' | 'shipment'",
          }),
        ).array(),
        'id?': IdSchema,
        'idempotency_key?': IdempotencyKeySchema,
        'line_items?': type(
          type({
            'applied_discounts?': type(
              type({
                'amount?': 'number.integer',
                'currency?': CurrencySchema,
                'discount_id?': 'string',
                'id?': IdSchema,
              }),
            ).array(),
            'applied_taxes?': type(
              type({
                'amount?': 'number.integer',
                'currency?': CurrencySchema,
                'id?': IdSchema,
                'tax_id?': 'string',
              }),
            ).array(),
            'id?': IdSchema,
            'item?': type({ 'id?': IdSchema }),
            'modifiers?': type(
              type({
                'alternate_name?': 'string',
                'amount?': 'number.integer',
                'currency?': CurrencySchema,
                'id?': 'string',
                'modifier_group_id?': 'string',
                'name?': 'string',
              }),
            )
              .array()
              .describe(
                'Customizable options – toppings, add-ons, or special requests – create item modifiers. Modifiers that are applied to items will display on your customers’ digital receipts',
              ),
            'name?': 'string',
            'quantity?': QuantitySchema,
            'total_amount?': 'number.integer | null',
            'total_discount?': 'number.integer | null',
            'total_tax?': 'number.integer | null',
            'unit_price?': UnitPriceSchema,
          }),
        ).array(),
        location_id: type('string'),
        merchant_id: type('string'),
        'note?': type('string').describe(
          'A note with information about this order, may be printed on the order receipt and displayed in apps',
        ),
        'order_date?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ).or('null'),
        'order_number?': type('string'),
        'order_type_id?': type('string'),
        'payment_status?': type(
          "'open' | 'paid' | 'refunded' | 'credited' | 'partially_paid' | 'partially_refunded' | 'unknown'",
        ).describe('Is this order paid or not?'),
        'payments?': type(
          type({ 'amount?': 'number.integer', 'currency?': CurrencySchema, 'id?': IdSchema }),
        ).array(),
        'reference_id?': type('string | null').describe(
          'An optional user-defined reference ID that associates this record with another entity in an external system. For example, a customer ID from an external customer management system.',
        ),
        'refunded?': type('boolean'),
        'refunds?': type(
          type({
            'amount?': 'number.integer',
            'currency?': CurrencySchema,
            'id?': IdSchema,
            'location_id?': IdSchema,
            'reason?': 'string',
            'status?': "'pending' | 'approved' | 'rejected' | 'failed'",
            'tender_id?': IdSchema,
            'transaction_id?': IdSchema,
          }),
        ).array(),
        'seat?': type('string'),
        'service_charges?': ServiceChargesSchema,
        'source?': type(
          "'in-store' | 'online' | 'opt' | 'api' | 'kiosk' | 'caller-id' | 'google' | 'invoice' | null",
        ).describe('Source of order. Indicates the way that the order was placed.'),
        'status?': type(
          "'open' | 'draft' | 'delivered' | 'delayed' | 'voided' | 'completed' | 'hidden'",
        ).describe(
          "Order status. Clover specific: If no value is set, the status defaults to hidden, which indicates a hidden order. A hidden order is not displayed in user interfaces and can only be retrieved by its id. When creating an order via the REST API the value must be manually set to 'open'. More info [https://docs.clover.com/reference/orderupdateorder]()",
        ),
        'table?': type('string'),
        'taxes?': type(
          type({
            'amount?': 'number.integer',
            'auto_applied?': type('boolean').describe(
              'Square-only: Determines whether the tax was automatically applied to the order based on the catalog configuration. For an example, see Automatically Apply Taxes to an Order. [https://developer.squareup.com/docs/orders-api/apply-taxes-and-discounts/auto-apply-taxes]()',
            ),
            'currency?': CurrencySchema,
            'id?': 'string',
            'name?': type('string').describe("The tax's name."),
            'percentage?': PercentageSchema,
            'scope?': "'order' | 'line_item'",
            'type?': "'unknown' | 'additive' | 'inclusive'",
          }),
        ).array(),
        'tenders?': type(
          type({
            'amount?': 'number',
            'buyer_tendered_cash_amount?': type('number.integer | null').describe(
              'The amount (in cents) of cash tendered by the buyer. Only applicable when the tender type is cash.',
            ),
            'card?': PaymentCardSchema,
            'card_entry_method?': type(
              "'evm' | 'swiped' | 'keyed' | 'on-file' | 'contactless' | null",
            ).describe(
              'The entry method of the card. Only applicable when the tender type is card.',
            ),
            'card_status?': type("'authorized' | 'captured' | 'failed' | 'voided' | null").describe(
              'The status of the card. Only applicable when the tender type is card.',
            ),
            'change_back_cash_amount?': type('number.integer | null').describe(
              'The amount (in cents) of cash returned to the buyer. Only applicable when the tender type is cash.',
            ),
            'currency?': CurrencySchema,
            'id?': IdSchema,
            'location_id?': IdSchema,
            'name?': 'string',
            'note?': 'string',
            'payment_id?': IdSchema,
            'percentage?': 'number',
            'total_amount?': 'number.integer | null',
            'total_discount?': 'number.integer | null',
            'total_processing_fee?': 'number.integer | null',
            'total_refund?': 'number.integer | null',
            'total_service_charge?': 'number.integer | null',
            'total_tax?': 'number.integer | null',
            'total_tip?': 'number.integer | null',
            'transaction_id?': IdSchema,
            'type?': "'cash' | 'card' | 'other'",
          }),
        ).array(),
        'title?': type('string'),
        'total_amount?': type('number.integer | null'),
        'total_discount?': type('number.integer | null'),
        'total_refund?': type('number.integer | null'),
        'total_service_charge?': type('number.integer | null'),
        'total_tax?': type('number.integer | null'),
        'total_tip?': type('number.integer | null'),
        'updated_at?': UpdatedAtSchema,
        'updated_by?': UpdatedBySchema,
        'version?': VersionSchema,
        'voided?': type('boolean'),
        'voided_at?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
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
      type({
        id: type('string'),
        'raw?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'fields?': type('string | null'),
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
      type({
        id: type('string'),
        'raw?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
      type({
        id: type('string'),
        'raw?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'closed_date?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ).or('null'),
        'created_at?': CreatedAtSchema,
        'created_by?': CreatedBySchema,
        'currency?': CurrencySchema,
        'customer_id?': type('string'),
        'customers?': type(
          type({
            'emails?': type(EmailSchema).array(),
            'first_name?': 'string | null',
            'id?': 'string',
            'last_name?': 'string | null',
            'middle_name?': 'string | null',
            'phone_numbers?': type(PhoneNumberSchema).array(),
          }),
        ).array(),
        'discounts?': type(
          type({
            'amount?': 'number.integer',
            'currency?': CurrencySchema,
            'id?': IdSchema,
            'name?': 'string',
            'product_id?': IdSchema,
            'scope?': "'order' | 'line_item'",
            'type?': "'percentage' | 'flat_fee'",
          }),
        ).array(),
        'employee_id?': type('string'),
        'fulfillments?': type(
          type({
            'id?': 'string',
            'pickup_details?': type({
              'accepted_at?': type(
                type(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).or('null'),
              'auto_complete_duration?': type('string | null').describe(
                "The duration of time after which an open and accepted pickup fulfillment is automatically moved to the COMPLETED state. The duration must be in RFC 3339 format (for example, 'P1W3D').",
              ),
              'cancel_reason?': type('string | null').describe(
                'A description of why the pickup was canceled.',
              ),
              'canceled_at?': type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ).describe(
                'Indicating when the fulfillment was canceled. The timestamp must be in RFC 3339 format\n(for example, "2016-09-04T23:59:33.123Z").',
              ),
              'curbside_pickup_details?': type({
                'buyer_arrived_at?': type(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ).describe(
                  'Indicating when the buyer arrived and is waiting for pickup. The timestamp must be in RFC 3339 format\n(for example, "2016-09-04T23:59:33.123Z").',
                ),
                'curbside_details?': type('string')
                  .narrow(
                    (data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'),
                  )
                  .describe(
                    'Specific details for curbside pickup, such as parking number and vehicle model.',
                  ),
              }).describe('Specific details for curbside pickup.'),
              'expired_at?': type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ).describe(
                'Indicating when the fulfillment expired. The timestamp must be in RFC 3339 format\n(for example, "2016-09-04T23:59:33.123Z").',
              ),
              'expires_at?': type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ).describe(
                'Indicating when this fulfillment expires if it is not accepted. The timestamp must be in RFC 3339 format\n(for example, "2016-09-04T23:59:33.123Z"). The expiration time can only be set up to 7 days in the future.\nIf `expires_at` is not set, this pickup fulfillment is automatically accepted when \nplaced.',
              ),
              'is_curbside_pickup?': type('boolean').describe(
                'If set to `true`, indicates that this pickup order is for curbside pickup, not in-store pickup.',
              ),
              'note?': type('string').describe(
                'A note meant to provide additional instructions about the pickup\nfulfillment displayed in the Square Point of Sale application and set by the API.',
              ),
              'picked_up_at?': type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ).describe(
                'Indicating when the fulfillment was picked up by the recipient. The timestamp must be in RFC 3339 format\n(for example, "2016-09-04T23:59:33.123Z").',
              ),
              'pickup_at?': type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ).describe(
                'The timestamp that represents the start of the pickup window. Must be in RFC 3339 timestamp format, e.g., \n"2016-09-04T23:59:33.123Z".\n\nFor fulfillments with the schedule type `ASAP`, this is automatically set\nto the current time plus the expected duration to prepare the fulfillment.',
              ),
              'pickup_window_duration?': type('string').describe(
                'The window of time in which the order should be picked up after the `pickup_at` timestamp.\nMust be in RFC 3339 duration format, e.g., "P1W3D". Can be used as an\ninformational guideline for merchants.',
              ),
              'placed_at?': type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ).describe(
                'Indicating when the fulfillment was placed. The timestamp must be in RFC 3339 format\n(for example, "2016-09-04T23:59:33.123Z").',
              ),
              'prep_time_duration?': type('string').describe(
                'The duration of time it takes to prepare this fulfillment.\nThe duration must be in RFC 3339 format (for example, "P1W3D").',
              ),
              'ready_at?': type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ).describe(
                'Indicating when the fulfillment is marked as ready for pickup. The timestamp must be in RFC 3339 format\n(for example, "2016-09-04T23:59:33.123Z").',
              ),
              'recipient?': type({
                'address?': AddressSchema,
                'customer_id?': 'string',
                'display_name?': 'string',
                'email?': EmailSchema,
                'phone_number?': PhoneNumberSchema,
              }),
              'rejected_at?': type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ).describe(
                'Indicating when the fulfillment was rejected. The timestamp must be in RFC 3339 format\n(for example, "2016-09-04T23:59:33.123Z").',
              ),
              'schedule_type?': type("'scheduled'").describe(
                'The schedule type of the pickup fulfillment.',
              ),
            }),
            'shipment_details?': type({}),
            'status?': type(
              "'proposed' | 'reserved' | 'prepared' | 'completed' | 'cancelled' | 'failed' | 'other'",
            ).describe('The state of the fulfillment.'),
            'type?': "'pickup' | 'shipment'",
          }),
        ).array(),
        'idempotency_key?': IdempotencyKeySchema,
        'line_items?': type(
          type({
            'applied_discounts?': type(
              type({
                'amount?': 'number.integer',
                'currency?': CurrencySchema,
                'discount_id?': 'string',
                'id?': IdSchema,
              }),
            ).array(),
            'applied_taxes?': type(
              type({
                'amount?': 'number.integer',
                'currency?': CurrencySchema,
                'id?': IdSchema,
                'tax_id?': 'string',
              }),
            ).array(),
            'id?': IdSchema,
            'item?': type({ 'id?': IdSchema }),
            'modifiers?': type(
              type({
                'alternate_name?': 'string',
                'amount?': 'number.integer',
                'currency?': CurrencySchema,
                'id?': 'string',
                'modifier_group_id?': 'string',
                'name?': 'string',
              }),
            )
              .array()
              .describe(
                'Customizable options – toppings, add-ons, or special requests – create item modifiers. Modifiers that are applied to items will display on your customers’ digital receipts',
              ),
            'name?': 'string',
            'quantity?': QuantitySchema,
            'total_amount?': 'number.integer | null',
            'total_discount?': 'number.integer | null',
            'total_tax?': 'number.integer | null',
            'unit_price?': UnitPriceSchema,
          }),
        ).array(),
        location_id: type('string'),
        merchant_id: type('string'),
        'note?': type('string').describe(
          'A note with information about this order, may be printed on the order receipt and displayed in apps',
        ),
        'order_date?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ).or('null'),
        'order_number?': type('string'),
        'order_type_id?': type('string'),
        'payment_status?': type(
          "'open' | 'paid' | 'refunded' | 'credited' | 'partially_paid' | 'partially_refunded' | 'unknown'",
        ).describe('Is this order paid or not?'),
        'payments?': type(
          type({ 'amount?': 'number.integer', 'currency?': CurrencySchema, 'id?': IdSchema }),
        ).array(),
        'reference_id?': type('string | null').describe(
          'An optional user-defined reference ID that associates this record with another entity in an external system. For example, a customer ID from an external customer management system.',
        ),
        'refunded?': type('boolean'),
        'refunds?': type(
          type({
            'amount?': 'number.integer',
            'currency?': CurrencySchema,
            'id?': IdSchema,
            'location_id?': IdSchema,
            'reason?': 'string',
            'status?': "'pending' | 'approved' | 'rejected' | 'failed'",
            'tender_id?': IdSchema,
            'transaction_id?': IdSchema,
          }),
        ).array(),
        'seat?': type('string'),
        'service_charges?': ServiceChargesSchema,
        'source?': type(
          "'in-store' | 'online' | 'opt' | 'api' | 'kiosk' | 'caller-id' | 'google' | 'invoice' | null",
        ).describe('Source of order. Indicates the way that the order was placed.'),
        'status?': type(
          "'open' | 'draft' | 'delivered' | 'delayed' | 'voided' | 'completed' | 'hidden'",
        ).describe(
          "Order status. Clover specific: If no value is set, the status defaults to hidden, which indicates a hidden order. A hidden order is not displayed in user interfaces and can only be retrieved by its id. When creating an order via the REST API the value must be manually set to 'open'. More info [https://docs.clover.com/reference/orderupdateorder]()",
        ),
        'table?': type('string'),
        'taxes?': type(
          type({
            'amount?': 'number.integer',
            'auto_applied?': type('boolean').describe(
              'Square-only: Determines whether the tax was automatically applied to the order based on the catalog configuration. For an example, see Automatically Apply Taxes to an Order. [https://developer.squareup.com/docs/orders-api/apply-taxes-and-discounts/auto-apply-taxes]()',
            ),
            'currency?': CurrencySchema,
            'id?': 'string',
            'name?': type('string').describe("The tax's name."),
            'percentage?': PercentageSchema,
            'scope?': "'order' | 'line_item'",
            'type?': "'unknown' | 'additive' | 'inclusive'",
          }),
        ).array(),
        'tenders?': type(
          type({
            'amount?': 'number',
            'buyer_tendered_cash_amount?': type('number.integer | null').describe(
              'The amount (in cents) of cash tendered by the buyer. Only applicable when the tender type is cash.',
            ),
            'card?': PaymentCardSchema,
            'card_entry_method?': type(
              "'evm' | 'swiped' | 'keyed' | 'on-file' | 'contactless' | null",
            ).describe(
              'The entry method of the card. Only applicable when the tender type is card.',
            ),
            'card_status?': type("'authorized' | 'captured' | 'failed' | 'voided' | null").describe(
              'The status of the card. Only applicable when the tender type is card.',
            ),
            'change_back_cash_amount?': type('number.integer | null').describe(
              'The amount (in cents) of cash returned to the buyer. Only applicable when the tender type is cash.',
            ),
            'currency?': CurrencySchema,
            'id?': IdSchema,
            'location_id?': IdSchema,
            'name?': 'string',
            'note?': 'string',
            'payment_id?': IdSchema,
            'percentage?': 'number',
            'total_amount?': 'number.integer | null',
            'total_discount?': 'number.integer | null',
            'total_processing_fee?': 'number.integer | null',
            'total_refund?': 'number.integer | null',
            'total_service_charge?': 'number.integer | null',
            'total_tax?': 'number.integer | null',
            'total_tip?': 'number.integer | null',
            'transaction_id?': IdSchema,
            'type?': "'cash' | 'card' | 'other'",
          }),
        ).array(),
        'title?': type('string'),
        'total_amount?': type('number.integer | null'),
        'total_discount?': type('number.integer | null'),
        'total_refund?': type('number.integer | null'),
        'total_service_charge?': type('number.integer | null'),
        'total_tax?': type('number.integer | null'),
        'total_tip?': type('number.integer | null'),
        'updated_at?': UpdatedAtSchema,
        'updated_by?': UpdatedBySchema,
        'version?': VersionSchema,
        'voided?': type('boolean'),
        'voided_at?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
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
      type({
        id: type('string'),
        'raw?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'fields?': type('string | null'),
        'closed_date?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ).or('null'),
        'created_at?': CreatedAtSchema,
        'created_by?': CreatedBySchema,
        'currency?': CurrencySchema,
        'customer_id?': type('string'),
        'customers?': type(
          type({
            'emails?': type(EmailSchema).array(),
            'first_name?': 'string | null',
            'id?': 'string',
            'last_name?': 'string | null',
            'middle_name?': 'string | null',
            'phone_numbers?': type(PhoneNumberSchema).array(),
          }),
        ).array(),
        'discounts?': type(
          type({
            'amount?': 'number.integer',
            'currency?': CurrencySchema,
            'id?': IdSchema,
            'name?': 'string',
            'product_id?': IdSchema,
            'scope?': "'order' | 'line_item'",
            'type?': "'percentage' | 'flat_fee'",
          }),
        ).array(),
        'employee_id?': type('string'),
        'fulfillments?': type(
          type({
            'id?': 'string',
            'pickup_details?': type({
              'accepted_at?': type(
                type(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).or('null'),
              'auto_complete_duration?': type('string | null').describe(
                "The duration of time after which an open and accepted pickup fulfillment is automatically moved to the COMPLETED state. The duration must be in RFC 3339 format (for example, 'P1W3D').",
              ),
              'cancel_reason?': type('string | null').describe(
                'A description of why the pickup was canceled.',
              ),
              'canceled_at?': type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ).describe(
                'Indicating when the fulfillment was canceled. The timestamp must be in RFC 3339 format\n(for example, "2016-09-04T23:59:33.123Z").',
              ),
              'curbside_pickup_details?': type({
                'buyer_arrived_at?': type(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ).describe(
                  'Indicating when the buyer arrived and is waiting for pickup. The timestamp must be in RFC 3339 format\n(for example, "2016-09-04T23:59:33.123Z").',
                ),
                'curbside_details?': type('string')
                  .narrow(
                    (data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'),
                  )
                  .describe(
                    'Specific details for curbside pickup, such as parking number and vehicle model.',
                  ),
              }).describe('Specific details for curbside pickup.'),
              'expired_at?': type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ).describe(
                'Indicating when the fulfillment expired. The timestamp must be in RFC 3339 format\n(for example, "2016-09-04T23:59:33.123Z").',
              ),
              'expires_at?': type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ).describe(
                'Indicating when this fulfillment expires if it is not accepted. The timestamp must be in RFC 3339 format\n(for example, "2016-09-04T23:59:33.123Z"). The expiration time can only be set up to 7 days in the future.\nIf `expires_at` is not set, this pickup fulfillment is automatically accepted when \nplaced.',
              ),
              'is_curbside_pickup?': type('boolean').describe(
                'If set to `true`, indicates that this pickup order is for curbside pickup, not in-store pickup.',
              ),
              'note?': type('string').describe(
                'A note meant to provide additional instructions about the pickup\nfulfillment displayed in the Square Point of Sale application and set by the API.',
              ),
              'picked_up_at?': type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ).describe(
                'Indicating when the fulfillment was picked up by the recipient. The timestamp must be in RFC 3339 format\n(for example, "2016-09-04T23:59:33.123Z").',
              ),
              'pickup_at?': type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ).describe(
                'The timestamp that represents the start of the pickup window. Must be in RFC 3339 timestamp format, e.g., \n"2016-09-04T23:59:33.123Z".\n\nFor fulfillments with the schedule type `ASAP`, this is automatically set\nto the current time plus the expected duration to prepare the fulfillment.',
              ),
              'pickup_window_duration?': type('string').describe(
                'The window of time in which the order should be picked up after the `pickup_at` timestamp.\nMust be in RFC 3339 duration format, e.g., "P1W3D". Can be used as an\ninformational guideline for merchants.',
              ),
              'placed_at?': type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ).describe(
                'Indicating when the fulfillment was placed. The timestamp must be in RFC 3339 format\n(for example, "2016-09-04T23:59:33.123Z").',
              ),
              'prep_time_duration?': type('string').describe(
                'The duration of time it takes to prepare this fulfillment.\nThe duration must be in RFC 3339 format (for example, "P1W3D").',
              ),
              'ready_at?': type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ).describe(
                'Indicating when the fulfillment is marked as ready for pickup. The timestamp must be in RFC 3339 format\n(for example, "2016-09-04T23:59:33.123Z").',
              ),
              'recipient?': type({
                'address?': AddressSchema,
                'customer_id?': 'string',
                'display_name?': 'string',
                'email?': EmailSchema,
                'phone_number?': PhoneNumberSchema,
              }),
              'rejected_at?': type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ).describe(
                'Indicating when the fulfillment was rejected. The timestamp must be in RFC 3339 format\n(for example, "2016-09-04T23:59:33.123Z").',
              ),
              'schedule_type?': type("'scheduled'").describe(
                'The schedule type of the pickup fulfillment.',
              ),
            }),
            'shipment_details?': type({}),
            'status?': type(
              "'proposed' | 'reserved' | 'prepared' | 'completed' | 'cancelled' | 'failed' | 'other'",
            ).describe('The state of the fulfillment.'),
            'type?': "'pickup' | 'shipment'",
          }),
        ).array(),
        'idempotency_key?': IdempotencyKeySchema,
        'line_items?': type(
          type({
            'applied_discounts?': type(
              type({
                'amount?': 'number.integer',
                'currency?': CurrencySchema,
                'discount_id?': 'string',
                'id?': IdSchema,
              }),
            ).array(),
            'applied_taxes?': type(
              type({
                'amount?': 'number.integer',
                'currency?': CurrencySchema,
                'id?': IdSchema,
                'tax_id?': 'string',
              }),
            ).array(),
            'id?': IdSchema,
            'item?': type({ 'id?': IdSchema }),
            'modifiers?': type(
              type({
                'alternate_name?': 'string',
                'amount?': 'number.integer',
                'currency?': CurrencySchema,
                'id?': 'string',
                'modifier_group_id?': 'string',
                'name?': 'string',
              }),
            )
              .array()
              .describe(
                'Customizable options – toppings, add-ons, or special requests – create item modifiers. Modifiers that are applied to items will display on your customers’ digital receipts',
              ),
            'name?': 'string',
            'quantity?': QuantitySchema,
            'total_amount?': 'number.integer | null',
            'total_discount?': 'number.integer | null',
            'total_tax?': 'number.integer | null',
            'unit_price?': UnitPriceSchema,
          }),
        ).array(),
        location_id: type('string'),
        merchant_id: type('string'),
        'note?': type('string').describe(
          'A note with information about this order, may be printed on the order receipt and displayed in apps',
        ),
        'order_date?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ).or('null'),
        'order_number?': type('string'),
        'order_type_id?': type('string'),
        'payment_status?': type(
          "'open' | 'paid' | 'refunded' | 'credited' | 'partially_paid' | 'partially_refunded' | 'unknown'",
        ).describe('Is this order paid or not?'),
        'payments?': type(
          type({ 'amount?': 'number.integer', 'currency?': CurrencySchema, 'id?': IdSchema }),
        ).array(),
        'reference_id?': type('string | null').describe(
          'An optional user-defined reference ID that associates this record with another entity in an external system. For example, a customer ID from an external customer management system.',
        ),
        'refunded?': type('boolean'),
        'refunds?': type(
          type({
            'amount?': 'number.integer',
            'currency?': CurrencySchema,
            'id?': IdSchema,
            'location_id?': IdSchema,
            'reason?': 'string',
            'status?': "'pending' | 'approved' | 'rejected' | 'failed'",
            'tender_id?': IdSchema,
            'transaction_id?': IdSchema,
          }),
        ).array(),
        'seat?': type('string'),
        'service_charges?': ServiceChargesSchema,
        'source?': type(
          "'in-store' | 'online' | 'opt' | 'api' | 'kiosk' | 'caller-id' | 'google' | 'invoice' | null",
        ).describe('Source of order. Indicates the way that the order was placed.'),
        'status?': type(
          "'open' | 'draft' | 'delivered' | 'delayed' | 'voided' | 'completed' | 'hidden'",
        ).describe(
          "Order status. Clover specific: If no value is set, the status defaults to hidden, which indicates a hidden order. A hidden order is not displayed in user interfaces and can only be retrieved by its id. When creating an order via the REST API the value must be manually set to 'open'. More info [https://docs.clover.com/reference/orderupdateorder]()",
        ),
        'table?': type('string'),
        'taxes?': type(
          type({
            'amount?': 'number.integer',
            'auto_applied?': type('boolean').describe(
              'Square-only: Determines whether the tax was automatically applied to the order based on the catalog configuration. For an example, see Automatically Apply Taxes to an Order. [https://developer.squareup.com/docs/orders-api/apply-taxes-and-discounts/auto-apply-taxes]()',
            ),
            'currency?': CurrencySchema,
            'id?': 'string',
            'name?': type('string').describe("The tax's name."),
            'percentage?': PercentageSchema,
            'scope?': "'order' | 'line_item'",
            'type?': "'unknown' | 'additive' | 'inclusive'",
          }),
        ).array(),
        'tenders?': type(
          type({
            'amount?': 'number',
            'buyer_tendered_cash_amount?': type('number.integer | null').describe(
              'The amount (in cents) of cash tendered by the buyer. Only applicable when the tender type is cash.',
            ),
            'card?': PaymentCardSchema,
            'card_entry_method?': type(
              "'evm' | 'swiped' | 'keyed' | 'on-file' | 'contactless' | null",
            ).describe(
              'The entry method of the card. Only applicable when the tender type is card.',
            ),
            'card_status?': type("'authorized' | 'captured' | 'failed' | 'voided' | null").describe(
              'The status of the card. Only applicable when the tender type is card.',
            ),
            'change_back_cash_amount?': type('number.integer | null').describe(
              'The amount (in cents) of cash returned to the buyer. Only applicable when the tender type is cash.',
            ),
            'currency?': CurrencySchema,
            'id?': IdSchema,
            'location_id?': IdSchema,
            'name?': 'string',
            'note?': 'string',
            'payment_id?': IdSchema,
            'percentage?': 'number',
            'total_amount?': 'number.integer | null',
            'total_discount?': 'number.integer | null',
            'total_processing_fee?': 'number.integer | null',
            'total_refund?': 'number.integer | null',
            'total_service_charge?': 'number.integer | null',
            'total_tax?': 'number.integer | null',
            'total_tip?': 'number.integer | null',
            'transaction_id?': IdSchema,
            'type?': "'cash' | 'card' | 'other'",
          }),
        ).array(),
        'title?': type('string'),
        'total_amount?': type('number.integer | null'),
        'total_discount?': type('number.integer | null'),
        'total_refund?': type('number.integer | null'),
        'total_service_charge?': type('number.integer | null'),
        'total_tax?': type('number.integer | null'),
        'total_tip?': type('number.integer | null'),
        'updated_at?': UpdatedAtSchema,
        'updated_by?': UpdatedBySchema,
        'version?': VersionSchema,
        'voided?': type('boolean'),
        'voided_at?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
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
      type({
        'raw?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'cursor?': type('string | null'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 200'),
        'fields?': type('string | null'),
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
      type({
        'raw?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        amount: type('number'),
        'app_fee?': type('number').describe(
          'The amount the developer is taking as a fee for facilitating the payment on behalf of the seller.',
        ),
        'approved?': type('number').describe(
          'The initial amount of money approved for this payment.',
        ),
        'bank_account?': PosBankAccountSchema,
        'card_details?': type({ 'card?': PaymentCardSchema }),
        'cash?': type({
          'amount?': type('unknown').describe('The amount of cash given by the customer.'),
          'charge_back_amount?': type('unknown').describe(
            'The amount of change due back to the buyer. For Square: this read-only field is calculated from the amount_money and buyer_supplied_money fields.',
          ),
        }).describe('Cash details for this payment'),
        'change_back_cash_amount?': type('number'),
        'created_at?': CreatedAtSchema,
        'created_by?': CreatedBySchema,
        currency: CurrencySchema,
        customer_id: type('string'),
        'device_id?': type('string'),
        'employee_id?': type('string'),
        'external_details?': type({
          source: type('string')
            .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
            .describe(
              'A description of the external payment source. For example, \n"Food Delivery Service".',
            ),
          'source_fee_amount?': type('number').describe(
            'The fees paid to the source. The amount minus this field is the net amount seller receives.',
          ),
          'source_id?': type('string')
            .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
            .describe('An ID to associate the payment to its originating source.'),
          type: type(
            "'check' | 'bank_transfer' | 'other_gift_card' | 'crypto' | 'square_cash' | 'social' | 'external' | 'emoney' | 'card' | 'stored_balance' | 'food_voucher' | 'other'",
          ).describe(
            'The type of external payment the seller received. It can be one of the following:\n- CHECK - Paid using a physical check.\n- BANK_TRANSFER - Paid using external bank transfer.\n- OTHER\\_GIFT\\_CARD - Paid using a non-Square gift card.\n- CRYPTO - Paid using a crypto currency.\n- SQUARE_CASH - Paid using Square Cash App.\n- SOCIAL - Paid using peer-to-peer payment applications.\n- EXTERNAL - A third-party application gathered this payment outside of Square.\n- EMONEY - Paid using an E-money provider.\n- CARD - A credit or debit card that Square does not support.\n- STORED_BALANCE - Use for house accounts, store credit, and so forth.\n- FOOD_VOUCHER - Restaurant voucher provided by employers to employees to pay for meals\n- OTHER - A type not listed here.',
          ),
        }).describe('Details about an external payment.'),
        'external_payment_id?': type('string'),
        'id?': IdSchema,
        'idempotency_key?': IdempotencyKeySchema,
        'location_id?': type('string'),
        'merchant_id?': type('string'),
        order_id: type('string'),
        'processing_fees?': type(
          type({
            'amount?': 'number',
            'effective_at?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
            'processing_type?': "'initial' | 'adjustment'",
          }),
        ).array(),
        'refunded?': type('number').describe(
          'The initial amount of money approved for this payment.',
        ),
        'service_charges?': ServiceChargesSchema,
        'source?': type(
          "'card' | 'bank_account' | 'wallet' | 'bnpl' | 'cash' | 'external' | 'other'",
        ).describe('Source of this payment.'),
        source_id: type('string').describe(
          'The ID for the source of funds for this payment. Square-only: This can be a payment token (card nonce) generated by the payment form or a card on file made linked to the customer. if recording a payment that the seller received outside of Square, specify either `CASH` or `EXTERNAL`.',
        ),
        'status?': type(
          "'approved' | 'pending' | 'completed' | 'canceled' | 'failed' | 'other'",
        ).describe('Status of this payment.'),
        'tax?': type('number'),
        tender_id: type('string'),
        'tip?': type('number'),
        'total?': type('number'),
        'updated_at?': UpdatedAtSchema,
        'updated_by?': UpdatedBySchema,
        'wallet?': type({
          'status?': type("'authorized' | 'captured' | 'voided' | 'failed' | 'other'").describe(
            'The status of the wallet payment. The status can be AUTHORIZED, CAPTURED, VOIDED, or FAILED.',
          ),
        }).describe(
          'Wallet details for this payment. This field is currently not available. Reach out to our team for more info.',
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
      type({
        id: type('string'),
        'raw?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'fields?': type('string | null'),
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
      type({
        id: type('string'),
        'raw?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
      type({
        id: type('string'),
        'raw?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        amount: type('number'),
        'app_fee?': type('number').describe(
          'The amount the developer is taking as a fee for facilitating the payment on behalf of the seller.',
        ),
        'approved?': type('number').describe(
          'The initial amount of money approved for this payment.',
        ),
        'bank_account?': PosBankAccountSchema,
        'card_details?': type({ 'card?': PaymentCardSchema }),
        'cash?': type({
          'amount?': type('unknown').describe('The amount of cash given by the customer.'),
          'charge_back_amount?': type('unknown').describe(
            'The amount of change due back to the buyer. For Square: this read-only field is calculated from the amount_money and buyer_supplied_money fields.',
          ),
        }).describe('Cash details for this payment'),
        'change_back_cash_amount?': type('number'),
        'created_at?': CreatedAtSchema,
        'created_by?': CreatedBySchema,
        currency: CurrencySchema,
        customer_id: type('string'),
        'device_id?': type('string'),
        'employee_id?': type('string'),
        'external_details?': type({
          source: type('string')
            .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
            .describe(
              'A description of the external payment source. For example, \n"Food Delivery Service".',
            ),
          'source_fee_amount?': type('number').describe(
            'The fees paid to the source. The amount minus this field is the net amount seller receives.',
          ),
          'source_id?': type('string')
            .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
            .describe('An ID to associate the payment to its originating source.'),
          type: type(
            "'check' | 'bank_transfer' | 'other_gift_card' | 'crypto' | 'square_cash' | 'social' | 'external' | 'emoney' | 'card' | 'stored_balance' | 'food_voucher' | 'other'",
          ).describe(
            'The type of external payment the seller received. It can be one of the following:\n- CHECK - Paid using a physical check.\n- BANK_TRANSFER - Paid using external bank transfer.\n- OTHER\\_GIFT\\_CARD - Paid using a non-Square gift card.\n- CRYPTO - Paid using a crypto currency.\n- SQUARE_CASH - Paid using Square Cash App.\n- SOCIAL - Paid using peer-to-peer payment applications.\n- EXTERNAL - A third-party application gathered this payment outside of Square.\n- EMONEY - Paid using an E-money provider.\n- CARD - A credit or debit card that Square does not support.\n- STORED_BALANCE - Use for house accounts, store credit, and so forth.\n- FOOD_VOUCHER - Restaurant voucher provided by employers to employees to pay for meals\n- OTHER - A type not listed here.',
          ),
        }).describe('Details about an external payment.'),
        'external_payment_id?': type('string'),
        'idempotency_key?': IdempotencyKeySchema,
        'location_id?': type('string'),
        'merchant_id?': type('string'),
        order_id: type('string'),
        'processing_fees?': type(
          type({
            'amount?': 'number',
            'effective_at?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
            'processing_type?': "'initial' | 'adjustment'",
          }),
        ).array(),
        'refunded?': type('number').describe(
          'The initial amount of money approved for this payment.',
        ),
        'service_charges?': ServiceChargesSchema,
        'source?': type(
          "'card' | 'bank_account' | 'wallet' | 'bnpl' | 'cash' | 'external' | 'other'",
        ).describe('Source of this payment.'),
        source_id: type('string').describe(
          'The ID for the source of funds for this payment. Square-only: This can be a payment token (card nonce) generated by the payment form or a card on file made linked to the customer. if recording a payment that the seller received outside of Square, specify either `CASH` or `EXTERNAL`.',
        ),
        'status?': type(
          "'approved' | 'pending' | 'completed' | 'canceled' | 'failed' | 'other'",
        ).describe('Status of this payment.'),
        'tax?': type('number'),
        tender_id: type('string'),
        'tip?': type('number'),
        'total?': type('number'),
        'updated_at?': UpdatedAtSchema,
        'updated_by?': UpdatedBySchema,
        'wallet?': type({
          'status?': type("'authorized' | 'captured' | 'voided' | 'failed' | 'other'").describe(
            'The status of the wallet payment. The status can be AUTHORIZED, CAPTURED, VOIDED, or FAILED.',
          ),
        }).describe(
          'Wallet details for this payment. This field is currently not available. Reach out to our team for more info.',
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
      type({
        'raw?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'cursor?': type('string | null'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 200'),
        'fields?': type('string | null'),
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
      type({
        'raw?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'active?': ActiveSchema,
        'allows_tipping?': type('boolean').describe('Allow tipping on payment from tender'),
        'created_at?': CreatedAtSchema,
        'created_by?': CreatedBySchema,
        'editable?': HiddenSchema,
        'hidden?': HiddenSchema,
        'id?': IdSchema,
        'key?': type('string | null'),
        'label?': type('string | null'),
        'opens_cash_drawer?': type('boolean').describe('If this tender opens the cash drawer'),
        'updated_at?': UpdatedAtSchema,
        'updated_by?': UpdatedBySchema,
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
      type({
        id: type('string'),
        'raw?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'fields?': type('string | null'),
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
      type({
        id: type('string'),
        'raw?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
      type({
        id: type('string'),
        'raw?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'active?': ActiveSchema,
        'allows_tipping?': type('boolean').describe('Allow tipping on payment from tender'),
        'created_at?': CreatedAtSchema,
        'created_by?': CreatedBySchema,
        'editable?': HiddenSchema,
        'hidden?': HiddenSchema,
        'key?': type('string | null'),
        'label?': type('string | null'),
        'opens_cash_drawer?': type('boolean').describe('If this tender opens the cash drawer'),
        'updated_at?': UpdatedAtSchema,
        'updated_by?': UpdatedBySchema,
      }),
    )
    .output(UpdateTenderResponseSchema),
}
