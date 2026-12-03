import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
} from '../components'

const t = initTRPC.create()

export const posRouter = t.router({
  getPosItems: t.procedure
    .input(
      z.object({
        raw: z.boolean().default(false).exactOptional(),
        cursor: z.string().nullable().exactOptional(),
        limit: z.int().min(1).max(200).default(20).exactOptional(),
        fields: z.string().nullable().exactOptional(),
      }),
    )
    .output(GetItemsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPosItems: t.procedure
    .input(
      z.object({
        raw: z.boolean().default(false).exactOptional(),
        abbreviation: z
          .string()
          .meta({ examples: ['Ch'] })
          .exactOptional(),
        absent_at_location_ids: z
          .array(z.string())
          .meta({
            description:
              'A list of locations where the object is not present, even if present_at_all_locations is true. This can include locations that are deactivated.',
            examples: [['12345', '67890']],
          })
          .exactOptional(),
        available: AvailableSchema.exactOptional(),
        available_for_pickup: z
          .boolean()
          .meta({ examples: [false] })
          .exactOptional(),
        available_online: z
          .boolean()
          .meta({ examples: [false] })
          .exactOptional(),
        categories: z
          .array(
            z.object({
              id: IdSchema.exactOptional(),
              image_ids: z.array(IdSchema).exactOptional(),
              name: z.string().exactOptional(),
            }),
          )
          .meta({ examples: [[{ id: '12345', image_ids: ['12345', '67890'], name: 'Food' }]] })
          .exactOptional(),
        code: z
          .string()
          .meta({ description: 'Product code, e.g. UPC or EAN', examples: ['11910345'] })
          .exactOptional(),
        cost: z
          .number()
          .meta({ examples: [2] })
          .exactOptional(),
        created_at: CreatedAtSchema.exactOptional(),
        created_by: CreatedBySchema.exactOptional(),
        deleted: DeletedSchema.exactOptional(),
        description: z
          .string()
          .meta({ examples: ['Hot Chocolate'] })
          .exactOptional(),
        hidden: HiddenSchema.exactOptional(),
        id: z
          .string()
          .meta({ examples: ['#cocoa'] })
          .exactOptional(),
        idempotency_key: IdempotencyKeySchema.exactOptional(),
        modifier_groups: z
          .array(z.object({ id: IdSchema.exactOptional() }))
          .meta({ examples: [[{ id: '12345' }]] })
          .exactOptional(),
        name: z.string().meta({ examples: ['Cocoa'] }),
        options: z
          .array(
            z.object({
              attribute_id: z
                .string()
                .meta({ examples: ['12345'] })
                .exactOptional(),
              id: z
                .string()
                .meta({ examples: ['12345'] })
                .exactOptional(),
              name: z
                .string()
                .meta({ examples: ['Option 1'] })
                .exactOptional(),
            }),
          )
          .meta({ description: "List of options pertaining to this item's attribute variation" })
          .exactOptional(),
        present_at_all_locations: z
          .boolean()
          .meta({ examples: [false] })
          .exactOptional(),
        price_amount: z
          .number()
          .meta({ examples: [10] })
          .exactOptional(),
        price_currency: CurrencySchema.exactOptional(),
        pricing_type: z
          .enum(['fixed', 'variable', 'per_unit', 'other'])
          .meta({ examples: ['fixed'] })
          .exactOptional(),
        product_type: z
          .enum(['regular', 'other'])
          .meta({ examples: ['regular'] })
          .exactOptional(),
        sku: z
          .string()
          .meta({ description: 'SKU of the item', examples: ['11910345'] })
          .exactOptional(),
        tax_ids: z
          .array(z.string())
          .meta({
            description: 'A list of Tax IDs for the product.',
            examples: [['12345', '67890']],
          })
          .exactOptional(),
        updated_at: UpdatedAtSchema.exactOptional(),
        updated_by: UpdatedBySchema.exactOptional(),
        variations: z
          .array(
            z.object({
              created_at: CreatedAtSchema.exactOptional(),
              id: IdSchema.exactOptional(),
              item_id: IdSchema.exactOptional(),
              name: z
                .string()
                .meta({ examples: ['Variation'] })
                .exactOptional(),
              present_at_all_locations: z
                .boolean()
                .meta({ examples: [false] })
                .exactOptional(),
              price_amount: z
                .number()
                .meta({ examples: [10] })
                .exactOptional(),
              price_currency: CurrencySchema.exactOptional(),
              pricing_type: z
                .enum(['fixed', 'variable', 'other'])
                .meta({ examples: ['fixed'] })
                .exactOptional(),
              sequence: SequenceSchema.exactOptional(),
              sku: z
                .string()
                .meta({ examples: ['11910345'] })
                .exactOptional(),
              stockable: z
                .boolean()
                .meta({ examples: [false] })
                .exactOptional(),
              updated_at: UpdatedAtSchema.exactOptional(),
              version: UpdatedBySchema.exactOptional(),
            }),
          )
          .meta({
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
          })
          .exactOptional(),
        version: UpdatedBySchema.exactOptional(),
      }),
    )
    .output(CreateItemResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPosItemsId: t.procedure
    .input(
      z.object({
        id: z.string(),
        raw: z.boolean().default(false).exactOptional(),
        fields: z.string().nullable().exactOptional(),
      }),
    )
    .output(GetItemResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePosItemsId: t.procedure
    .input(z.object({ id: z.string(), raw: z.boolean().default(false).exactOptional() }))
    .output(DeleteItemResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPosItemsId: t.procedure
    .input(
      z.object({
        id: z.string(),
        raw: z.boolean().default(false).exactOptional(),
        abbreviation: z
          .string()
          .meta({ examples: ['Ch'] })
          .exactOptional(),
        absent_at_location_ids: z
          .array(z.string())
          .meta({
            description:
              'A list of locations where the object is not present, even if present_at_all_locations is true. This can include locations that are deactivated.',
            examples: [['12345', '67890']],
          })
          .exactOptional(),
        available: AvailableSchema.exactOptional(),
        available_for_pickup: z
          .boolean()
          .meta({ examples: [false] })
          .exactOptional(),
        available_online: z
          .boolean()
          .meta({ examples: [false] })
          .exactOptional(),
        categories: z
          .array(
            z.object({
              id: IdSchema.exactOptional(),
              image_ids: z.array(IdSchema).exactOptional(),
              name: z.string().exactOptional(),
            }),
          )
          .meta({ examples: [[{ id: '12345', image_ids: ['12345', '67890'], name: 'Food' }]] })
          .exactOptional(),
        code: z
          .string()
          .meta({ description: 'Product code, e.g. UPC or EAN', examples: ['11910345'] })
          .exactOptional(),
        cost: z
          .number()
          .meta({ examples: [2] })
          .exactOptional(),
        created_at: CreatedAtSchema.exactOptional(),
        created_by: CreatedBySchema.exactOptional(),
        deleted: DeletedSchema.exactOptional(),
        description: z
          .string()
          .meta({ examples: ['Hot Chocolate'] })
          .exactOptional(),
        hidden: HiddenSchema.exactOptional(),
        idempotency_key: IdempotencyKeySchema.exactOptional(),
        modifier_groups: z
          .array(z.object({ id: IdSchema.exactOptional() }))
          .meta({ examples: [[{ id: '12345' }]] })
          .exactOptional(),
        name: z.string().meta({ examples: ['Cocoa'] }),
        options: z
          .array(
            z.object({
              attribute_id: z
                .string()
                .meta({ examples: ['12345'] })
                .exactOptional(),
              id: z
                .string()
                .meta({ examples: ['12345'] })
                .exactOptional(),
              name: z
                .string()
                .meta({ examples: ['Option 1'] })
                .exactOptional(),
            }),
          )
          .meta({ description: "List of options pertaining to this item's attribute variation" })
          .exactOptional(),
        present_at_all_locations: z
          .boolean()
          .meta({ examples: [false] })
          .exactOptional(),
        price_amount: z
          .number()
          .meta({ examples: [10] })
          .exactOptional(),
        price_currency: CurrencySchema.exactOptional(),
        pricing_type: z
          .enum(['fixed', 'variable', 'per_unit', 'other'])
          .meta({ examples: ['fixed'] })
          .exactOptional(),
        product_type: z
          .enum(['regular', 'other'])
          .meta({ examples: ['regular'] })
          .exactOptional(),
        sku: z
          .string()
          .meta({ description: 'SKU of the item', examples: ['11910345'] })
          .exactOptional(),
        tax_ids: z
          .array(z.string())
          .meta({
            description: 'A list of Tax IDs for the product.',
            examples: [['12345', '67890']],
          })
          .exactOptional(),
        updated_at: UpdatedAtSchema.exactOptional(),
        updated_by: UpdatedBySchema.exactOptional(),
        variations: z
          .array(
            z.object({
              created_at: CreatedAtSchema.exactOptional(),
              id: IdSchema.exactOptional(),
              item_id: IdSchema.exactOptional(),
              name: z
                .string()
                .meta({ examples: ['Variation'] })
                .exactOptional(),
              present_at_all_locations: z
                .boolean()
                .meta({ examples: [false] })
                .exactOptional(),
              price_amount: z
                .number()
                .meta({ examples: [10] })
                .exactOptional(),
              price_currency: CurrencySchema.exactOptional(),
              pricing_type: z
                .enum(['fixed', 'variable', 'other'])
                .meta({ examples: ['fixed'] })
                .exactOptional(),
              sequence: SequenceSchema.exactOptional(),
              sku: z
                .string()
                .meta({ examples: ['11910345'] })
                .exactOptional(),
              stockable: z
                .boolean()
                .meta({ examples: [false] })
                .exactOptional(),
              updated_at: UpdatedAtSchema.exactOptional(),
              version: UpdatedBySchema.exactOptional(),
            }),
          )
          .meta({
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
          })
          .exactOptional(),
        version: UpdatedBySchema.exactOptional(),
      }),
    )
    .output(UpdateItemResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPosLocations: t.procedure
    .input(
      z.object({
        raw: z.boolean().default(false).exactOptional(),
        cursor: z.string().nullable().exactOptional(),
        limit: z.int().min(1).max(200).default(20).exactOptional(),
        fields: z.string().nullable().exactOptional(),
      }),
    )
    .output(GetLocationsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPosLocations: t.procedure
    .input(
      z.object({
        raw: z.boolean().default(false).exactOptional(),
        address: AddressSchema.exactOptional(),
        business_name: z
          .string()
          .nullable()
          .meta({
            description: 'The business name of the location',
            examples: ['Dunkin Donuts LLC'],
          })
          .exactOptional(),
        created_at: CreatedAtSchema.exactOptional(),
        created_by: CreatedBySchema.exactOptional(),
        currency: CurrencySchema.exactOptional(),
        id: IdSchema.exactOptional(),
        merchant_id: z
          .string()
          .meta({ examples: ['12345'] })
          .exactOptional(),
        name: z
          .string()
          .nullable()
          .meta({ description: 'The name of the location', examples: ['Dunkin Donuts'] })
          .exactOptional(),
        status: z
          .enum(['active', 'inactive', 'other'])
          .nullable()
          .meta({ description: 'Status of this location.', examples: ['active'] })
          .exactOptional(),
        updated_at: UpdatedAtSchema.exactOptional(),
        updated_by: UpdatedBySchema.exactOptional(),
      }),
    )
    .output(CreateLocationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPosLocationsId: t.procedure
    .input(
      z.object({
        id: z.string(),
        raw: z.boolean().default(false).exactOptional(),
        fields: z.string().nullable().exactOptional(),
      }),
    )
    .output(GetLocationResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePosLocationsId: t.procedure
    .input(z.object({ id: z.string(), raw: z.boolean().default(false).exactOptional() }))
    .output(DeleteLocationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPosLocationsId: t.procedure
    .input(
      z.object({
        id: z.string(),
        raw: z.boolean().default(false).exactOptional(),
        address: AddressSchema.exactOptional(),
        business_name: z
          .string()
          .nullable()
          .meta({
            description: 'The business name of the location',
            examples: ['Dunkin Donuts LLC'],
          })
          .exactOptional(),
        created_at: CreatedAtSchema.exactOptional(),
        created_by: CreatedBySchema.exactOptional(),
        currency: CurrencySchema.exactOptional(),
        merchant_id: z
          .string()
          .meta({ examples: ['12345'] })
          .exactOptional(),
        name: z
          .string()
          .nullable()
          .meta({ description: 'The name of the location', examples: ['Dunkin Donuts'] })
          .exactOptional(),
        status: z
          .enum(['active', 'inactive', 'other'])
          .nullable()
          .meta({ description: 'Status of this location.', examples: ['active'] })
          .exactOptional(),
        updated_at: UpdatedAtSchema.exactOptional(),
        updated_by: UpdatedBySchema.exactOptional(),
      }),
    )
    .output(UpdateLocationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPosMerchants: t.procedure
    .input(
      z.object({
        raw: z.boolean().default(false).exactOptional(),
        cursor: z.string().nullable().exactOptional(),
        limit: z.int().min(1).max(200).default(20).exactOptional(),
        fields: z.string().nullable().exactOptional(),
      }),
    )
    .output(GetMerchantsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPosMerchants: t.procedure
    .input(
      z.object({
        raw: z.boolean().default(false).exactOptional(),
        address: AddressSchema.exactOptional(),
        created_at: CreatedAtSchema.exactOptional(),
        created_by: CreatedBySchema.exactOptional(),
        currency: CurrencySchema.exactOptional(),
        id: IdSchema.exactOptional(),
        language: z
          .string()
          .nullable()
          .meta({
            description: 'language code according to ISO 639-1. For the United States - EN',
            examples: ['EN'],
          })
          .exactOptional(),
        main_location_id: z
          .string()
          .nullable()
          .meta({ description: 'The main location ID of the merchant', examples: ['12345'] })
          .exactOptional(),
        name: z
          .string()
          .nullable()
          .meta({ description: 'The name of the merchant', examples: ['Dunkin Donuts'] })
          .exactOptional(),
        owner_id: z
          .string()
          .meta({ examples: ['12345'] })
          .exactOptional(),
        service_charges: z.array(ServiceChargeSchema).exactOptional(),
        status: z
          .enum(['active', 'inactive', 'other'])
          .nullable()
          .meta({ description: 'Status of this merchant.', examples: ['active'] })
          .exactOptional(),
        updated_at: UpdatedAtSchema.exactOptional(),
        updated_by: UpdatedBySchema.exactOptional(),
      }),
    )
    .output(CreateMerchantResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPosMerchantsId: t.procedure
    .input(
      z.object({
        id: z.string(),
        raw: z.boolean().default(false).exactOptional(),
        fields: z.string().nullable().exactOptional(),
      }),
    )
    .output(GetMerchantResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePosMerchantsId: t.procedure
    .input(z.object({ id: z.string(), raw: z.boolean().default(false).exactOptional() }))
    .output(DeleteMerchantResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPosMerchantsId: t.procedure
    .input(
      z.object({
        id: z.string(),
        raw: z.boolean().default(false).exactOptional(),
        address: AddressSchema.exactOptional(),
        created_at: CreatedAtSchema.exactOptional(),
        created_by: CreatedBySchema.exactOptional(),
        currency: CurrencySchema.exactOptional(),
        language: z
          .string()
          .nullable()
          .meta({
            description: 'language code according to ISO 639-1. For the United States - EN',
            examples: ['EN'],
          })
          .exactOptional(),
        main_location_id: z
          .string()
          .nullable()
          .meta({ description: 'The main location ID of the merchant', examples: ['12345'] })
          .exactOptional(),
        name: z
          .string()
          .nullable()
          .meta({ description: 'The name of the merchant', examples: ['Dunkin Donuts'] })
          .exactOptional(),
        owner_id: z
          .string()
          .meta({ examples: ['12345'] })
          .exactOptional(),
        service_charges: z.array(ServiceChargeSchema).exactOptional(),
        status: z
          .enum(['active', 'inactive', 'other'])
          .nullable()
          .meta({ description: 'Status of this merchant.', examples: ['active'] })
          .exactOptional(),
        updated_at: UpdatedAtSchema.exactOptional(),
        updated_by: UpdatedBySchema.exactOptional(),
      }),
    )
    .output(UpdateMerchantResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPosModifierGroups: t.procedure
    .input(
      z.object({
        raw: z.boolean().default(false).exactOptional(),
        cursor: z.string().nullable().exactOptional(),
        limit: z.int().min(1).max(200).default(20).exactOptional(),
        fields: z.string().nullable().exactOptional(),
      }),
    )
    .output(GetModifierGroupsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPosModifierGroups: t.procedure
    .input(
      z.object({
        raw: z.boolean().default(false).exactOptional(),
        alternate_name: z
          .string()
          .meta({ examples: ['Modifier New'] })
          .exactOptional(),
        created_at: CreatedAtSchema.exactOptional(),
        created_by: CreatedBySchema.exactOptional(),
        deleted: DeletedSchema.exactOptional(),
        id: IdSchema.exactOptional(),
        maximum_allowed: z
          .int()
          .meta({ examples: [5] })
          .exactOptional(),
        minimum_required: z
          .int()
          .meta({ examples: [1] })
          .exactOptional(),
        modifiers: z
          .array(
            z.object({
              alternate_name: z
                .string()
                .meta({ examples: ['Modifier New'] })
                .exactOptional(),
              available: AvailableSchema.exactOptional(),
              currency: CurrencySchema.exactOptional(),
              id: z
                .string()
                .meta({ examples: ['12345'] })
                .exactOptional(),
              name: z
                .string()
                .meta({ examples: ['Modifier'] })
                .exactOptional(),
              price_amount: z
                .number()
                .meta({ examples: [10] })
                .exactOptional(),
            }),
          )
          .exactOptional(),
        name: z
          .string()
          .meta({ examples: ['Modifier'] })
          .exactOptional(),
        present_at_all_locations: z
          .boolean()
          .meta({ examples: [false] })
          .exactOptional(),
        row_version: RowVersionSchema.exactOptional(),
        selection_type: z
          .enum(['single', 'multiple'])
          .meta({ examples: ['single'] })
          .exactOptional(),
        updated_at: UpdatedAtSchema.exactOptional(),
        updated_by: UpdatedBySchema.exactOptional(),
      }),
    )
    .output(CreateModifierGroupResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPosModifierGroupsId: t.procedure
    .input(
      z.object({
        id: z.string(),
        raw: z.boolean().default(false).exactOptional(),
        fields: z.string().nullable().exactOptional(),
      }),
    )
    .output(GetModifierGroupResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePosModifierGroupsId: t.procedure
    .input(z.object({ id: z.string(), raw: z.boolean().default(false).exactOptional() }))
    .output(DeleteModifierGroupResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPosModifierGroupsId: t.procedure
    .input(
      z.object({
        id: z.string(),
        raw: z.boolean().default(false).exactOptional(),
        alternate_name: z
          .string()
          .meta({ examples: ['Modifier New'] })
          .exactOptional(),
        created_at: CreatedAtSchema.exactOptional(),
        created_by: CreatedBySchema.exactOptional(),
        deleted: DeletedSchema.exactOptional(),
        maximum_allowed: z
          .int()
          .meta({ examples: [5] })
          .exactOptional(),
        minimum_required: z
          .int()
          .meta({ examples: [1] })
          .exactOptional(),
        modifiers: z
          .array(
            z.object({
              alternate_name: z
                .string()
                .meta({ examples: ['Modifier New'] })
                .exactOptional(),
              available: AvailableSchema.exactOptional(),
              currency: CurrencySchema.exactOptional(),
              id: z
                .string()
                .meta({ examples: ['12345'] })
                .exactOptional(),
              name: z
                .string()
                .meta({ examples: ['Modifier'] })
                .exactOptional(),
              price_amount: z
                .number()
                .meta({ examples: [10] })
                .exactOptional(),
            }),
          )
          .exactOptional(),
        name: z
          .string()
          .meta({ examples: ['Modifier'] })
          .exactOptional(),
        present_at_all_locations: z
          .boolean()
          .meta({ examples: [false] })
          .exactOptional(),
        row_version: RowVersionSchema.exactOptional(),
        selection_type: z
          .enum(['single', 'multiple'])
          .meta({ examples: ['single'] })
          .exactOptional(),
        updated_at: UpdatedAtSchema.exactOptional(),
        updated_by: UpdatedBySchema.exactOptional(),
      }),
    )
    .output(UpdateModifierGroupResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPosModifiers: t.procedure
    .input(
      z.object({
        raw: z.boolean().default(false).exactOptional(),
        cursor: z.string().nullable().exactOptional(),
        limit: z.int().min(1).max(200).default(20).exactOptional(),
        fields: z.string().nullable().exactOptional(),
      }),
    )
    .output(GetModifiersResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPosModifiers: t.procedure
    .input(
      z.object({
        raw: z.boolean().default(false).exactOptional(),
        alternate_name: z
          .string()
          .meta({ examples: ['Modifier New'] })
          .exactOptional(),
        available: AvailableSchema.exactOptional(),
        created_at: CreatedAtSchema.exactOptional(),
        created_by: CreatedBySchema.exactOptional(),
        currency: CurrencySchema.exactOptional(),
        id: IdSchema.exactOptional(),
        idempotency_key: IdempotencyKeySchema.exactOptional(),
        modifier_group_id: z.string().meta({ examples: ['123'] }),
        name: z.string().meta({ examples: ['Modifier'] }),
        price_amount: z
          .number()
          .meta({ examples: [10] })
          .exactOptional(),
        updated_at: UpdatedAtSchema.exactOptional(),
        updated_by: UpdatedBySchema.exactOptional(),
      }),
    )
    .output(CreateModifierResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPosModifiersId: t.procedure
    .input(
      z.object({
        id: z.string(),
        raw: z.boolean().default(false).exactOptional(),
        filter: ModifierGroupFilterSchema.exactOptional(),
        fields: z.string().nullable().exactOptional(),
      }),
    )
    .output(GetModifierResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePosModifiersId: t.procedure
    .input(
      z.object({
        id: z.string(),
        raw: z.boolean().default(false).exactOptional(),
        filter: ModifierGroupFilterSchema.exactOptional(),
      }),
    )
    .output(DeleteModifierResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPosModifiersId: t.procedure
    .input(
      z.object({
        id: z.string(),
        raw: z.boolean().default(false).exactOptional(),
        alternate_name: z
          .string()
          .meta({ examples: ['Modifier New'] })
          .exactOptional(),
        available: AvailableSchema.exactOptional(),
        created_at: CreatedAtSchema.exactOptional(),
        created_by: CreatedBySchema.exactOptional(),
        currency: CurrencySchema.exactOptional(),
        idempotency_key: IdempotencyKeySchema.exactOptional(),
        modifier_group_id: z.string().meta({ examples: ['123'] }),
        name: z.string().meta({ examples: ['Modifier'] }),
        price_amount: z
          .number()
          .meta({ examples: [10] })
          .exactOptional(),
        updated_at: UpdatedAtSchema.exactOptional(),
        updated_by: UpdatedBySchema.exactOptional(),
      }),
    )
    .output(UpdateModifierResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPosOrderTypes: t.procedure
    .input(
      z.object({
        raw: z.boolean().default(false).exactOptional(),
        cursor: z.string().nullable().exactOptional(),
        limit: z.int().min(1).max(200).default(20).exactOptional(),
        fields: z.string().nullable().exactOptional(),
      }),
    )
    .output(GetOrderTypesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPosOrderTypes: t.procedure
    .input(
      z.object({
        raw: z.boolean().default(false).exactOptional(),
        created_at: CreatedAtSchema.exactOptional(),
        created_by: CreatedBySchema.exactOptional(),
        default: z
          .boolean()
          .meta({ examples: [true] })
          .exactOptional(),
        id: IdSchema.exactOptional(),
        name: z
          .string()
          .meta({ examples: ['Default order type'] })
          .exactOptional(),
        updated_at: UpdatedAtSchema.exactOptional(),
        updated_by: UpdatedBySchema.exactOptional(),
      }),
    )
    .output(CreateOrderTypeResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPosOrderTypesId: t.procedure
    .input(
      z.object({
        id: z.string(),
        raw: z.boolean().default(false).exactOptional(),
        fields: z.string().nullable().exactOptional(),
      }),
    )
    .output(GetOrderTypeResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePosOrderTypesId: t.procedure
    .input(z.object({ id: z.string(), raw: z.boolean().default(false).exactOptional() }))
    .output(DeleteOrderTypeResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPosOrderTypesId: t.procedure
    .input(
      z.object({
        id: z.string(),
        raw: z.boolean().default(false).exactOptional(),
        created_at: CreatedAtSchema.exactOptional(),
        created_by: CreatedBySchema.exactOptional(),
        default: z
          .boolean()
          .meta({ examples: [true] })
          .exactOptional(),
        name: z
          .string()
          .meta({ examples: ['Default order type'] })
          .exactOptional(),
        updated_at: UpdatedAtSchema.exactOptional(),
        updated_by: UpdatedBySchema.exactOptional(),
      }),
    )
    .output(UpdateOrderTypeResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPosOrders: t.procedure
    .input(
      z.object({
        raw: z.boolean().default(false).exactOptional(),
        cursor: z.string().nullable().exactOptional(),
        limit: z.int().min(1).max(200).default(20).exactOptional(),
        location_id: z.string().exactOptional(),
        fields: z.string().nullable().exactOptional(),
      }),
    )
    .output(GetOrdersResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPosOrders: t.procedure
    .input(
      z.object({
        raw: z.boolean().default(false).exactOptional(),
        closed_date: z.iso
          .date()
          .nullable()
          .meta({ examples: ['2022-08-13'] })
          .exactOptional(),
        created_at: CreatedAtSchema.exactOptional(),
        created_by: CreatedBySchema.exactOptional(),
        currency: CurrencySchema.exactOptional(),
        customer_id: z
          .string()
          .meta({ examples: ['12345'] })
          .exactOptional(),
        customers: z
          .array(
            z.object({
              emails: z.array(EmailSchema).exactOptional(),
              first_name: z
                .string()
                .nullable()
                .meta({ examples: ['Elon'] })
                .exactOptional(),
              id: z
                .string()
                .meta({ examples: ['12345'] })
                .exactOptional(),
              last_name: z
                .string()
                .nullable()
                .meta({ examples: ['Musk'] })
                .exactOptional(),
              middle_name: z
                .string()
                .nullable()
                .meta({ examples: ['D.'] })
                .exactOptional(),
              phone_numbers: z.array(PhoneNumberSchema).exactOptional(),
            }),
          )
          .exactOptional(),
        discounts: z
          .array(
            z.object({
              amount: z
                .int()
                .meta({ examples: [27500] })
                .exactOptional(),
              currency: CurrencySchema.exactOptional(),
              id: IdSchema.exactOptional(),
              name: z
                .string()
                .meta({ examples: ['10% off'] })
                .exactOptional(),
              product_id: IdSchema.exactOptional(),
              scope: z
                .enum(['order', 'line_item'])
                .meta({ examples: ['order'] })
                .exactOptional(),
              type: z
                .enum(['percentage', 'flat_fee'])
                .meta({ examples: ['percentage'] })
                .exactOptional(),
            }),
          )
          .exactOptional(),
        employee_id: z
          .string()
          .meta({ examples: ['12345'] })
          .exactOptional(),
        fulfillments: z
          .array(
            z.object({
              id: z
                .string()
                .meta({ examples: ['12345'] })
                .exactOptional(),
              pickup_details: z
                .object({
                  accepted_at: z.iso
                    .datetime({ offset: true })
                    .nullable()
                    .meta({ examples: ['2020-09-30T07:43:32.000Z'], readOnly: true })
                    .exactOptional(),
                  auto_complete_duration: z
                    .string()
                    .nullable()
                    .meta({
                      description:
                        "The duration of time after which an open and accepted pickup fulfillment is automatically moved to the COMPLETED state. The duration must be in RFC 3339 format (for example, 'P1W3D').",
                      examples: ['P1W3D'],
                    })
                    .exactOptional(),
                  cancel_reason: z
                    .string()
                    .nullable()
                    .meta({
                      description: 'A description of why the pickup was canceled.',
                      examples: ['Not hungry'],
                    })
                    .exactOptional(),
                  canceled_at: z.iso
                    .datetime({ offset: true })
                    .meta({
                      description:
                        'Indicating when the fulfillment was canceled. The timestamp must be in RFC 3339 format\n(for example, "2016-09-04T23:59:33.123Z").',
                      examples: ['2016-09-04T23:59:33.123Z'],
                    })
                    .exactOptional(),
                  curbside_pickup_details: z
                    .object({
                      buyer_arrived_at: z.iso
                        .datetime({ offset: true })
                        .meta({
                          description:
                            'Indicating when the buyer arrived and is waiting for pickup. The timestamp must be in RFC 3339 format\n(for example, "2016-09-04T23:59:33.123Z").',
                          examples: ['2016-09-04T23:59:33.123Z'],
                        })
                        .exactOptional(),
                      curbside_details: z
                        .string()
                        .max(250)
                        .meta({
                          description:
                            'Specific details for curbside pickup, such as parking number and vehicle model.',
                        })
                        .exactOptional(),
                    })
                    .meta({ description: 'Specific details for curbside pickup.' })
                    .exactOptional(),
                  expired_at: z.iso
                    .datetime({ offset: true })
                    .meta({
                      description:
                        'Indicating when the fulfillment expired. The timestamp must be in RFC 3339 format\n(for example, "2016-09-04T23:59:33.123Z").',
                      examples: ['2016-09-04T23:59:33.123Z'],
                    })
                    .exactOptional(),
                  expires_at: z.iso
                    .datetime({ offset: true })
                    .meta({
                      description:
                        'Indicating when this fulfillment expires if it is not accepted. The timestamp must be in RFC 3339 format\n(for example, "2016-09-04T23:59:33.123Z"). The expiration time can only be set up to 7 days in the future.\nIf `expires_at` is not set, this pickup fulfillment is automatically accepted when \nplaced.',
                      examples: ['2016-09-04T23:59:33.123Z'],
                    })
                    .exactOptional(),
                  is_curbside_pickup: z
                    .boolean()
                    .meta({
                      description:
                        'If set to `true`, indicates that this pickup order is for curbside pickup, not in-store pickup.',
                    })
                    .exactOptional(),
                  note: z
                    .string()
                    .meta({
                      description:
                        'A note meant to provide additional instructions about the pickup\nfulfillment displayed in the Square Point of Sale application and set by the API.',
                      examples: ['Pickup in the back.'],
                    })
                    .exactOptional(),
                  picked_up_at: z.iso
                    .datetime({ offset: true })
                    .meta({
                      description:
                        'Indicating when the fulfillment was picked up by the recipient. The timestamp must be in RFC 3339 format\n(for example, "2016-09-04T23:59:33.123Z").',
                      examples: ['2016-09-04T23:59:33.123Z'],
                    })
                    .exactOptional(),
                  pickup_at: z.iso
                    .datetime({ offset: true })
                    .meta({
                      description:
                        'The timestamp that represents the start of the pickup window. Must be in RFC 3339 timestamp format, e.g., \n"2016-09-04T23:59:33.123Z".\n\nFor fulfillments with the schedule type `ASAP`, this is automatically set\nto the current time plus the expected duration to prepare the fulfillment.',
                      examples: ['2016-09-04T23:59:33.123Z'],
                    })
                    .exactOptional(),
                  pickup_window_duration: z
                    .string()
                    .meta({
                      description:
                        'The window of time in which the order should be picked up after the `pickup_at` timestamp.\nMust be in RFC 3339 duration format, e.g., "P1W3D". Can be used as an\ninformational guideline for merchants.',
                      examples: ['P1W3D'],
                    })
                    .exactOptional(),
                  placed_at: z.iso
                    .datetime({ offset: true })
                    .meta({
                      description:
                        'Indicating when the fulfillment was placed. The timestamp must be in RFC 3339 format\n(for example, "2016-09-04T23:59:33.123Z").',
                      examples: ['2016-09-04T23:59:33.123Z'],
                    })
                    .exactOptional(),
                  prep_time_duration: z
                    .string()
                    .meta({
                      description:
                        'The duration of time it takes to prepare this fulfillment.\nThe duration must be in RFC 3339 format (for example, "P1W3D").',
                      examples: ['P1W3D'],
                    })
                    .exactOptional(),
                  ready_at: z.iso
                    .datetime({ offset: true })
                    .meta({
                      description:
                        'Indicating when the fulfillment is marked as ready for pickup. The timestamp must be in RFC 3339 format\n(for example, "2016-09-04T23:59:33.123Z").',
                      examples: ['2016-09-04T23:59:33.123Z'],
                    })
                    .exactOptional(),
                  recipient: z
                    .object({
                      address: AddressSchema.exactOptional(),
                      customer_id: z
                        .string()
                        .meta({ examples: ['12345'] })
                        .exactOptional(),
                      display_name: z
                        .string()
                        .meta({ examples: ['Elon Musk'] })
                        .exactOptional(),
                      email: EmailSchema.exactOptional(),
                      phone_number: PhoneNumberSchema.exactOptional(),
                    })
                    .exactOptional(),
                  rejected_at: z.iso
                    .datetime({ offset: true })
                    .meta({
                      description:
                        'Indicating when the fulfillment was rejected. The timestamp must be in RFC 3339 format\n(for example, "2016-09-04T23:59:33.123Z").',
                      examples: ['2016-09-04T23:59:33.123Z'],
                    })
                    .exactOptional(),
                  schedule_type: z
                    .literal('scheduled')
                    .meta({ description: 'The schedule type of the pickup fulfillment.' })
                    .exactOptional(),
                })
                .exactOptional(),
              shipment_details: z.object({}).exactOptional(),
              status: z
                .enum([
                  'proposed',
                  'reserved',
                  'prepared',
                  'completed',
                  'cancelled',
                  'failed',
                  'other',
                ])
                .meta({ description: 'The state of the fulfillment.' })
                .exactOptional(),
              type: z
                .enum(['pickup', 'shipment'])
                .meta({ examples: ['shipment'] })
                .exactOptional(),
            }),
          )
          .exactOptional(),
        id: IdSchema.exactOptional(),
        idempotency_key: IdempotencyKeySchema.exactOptional(),
        line_items: z
          .array(
            z.object({
              applied_discounts: z
                .array(
                  z.object({
                    amount: z
                      .int()
                      .meta({ examples: [27500] })
                      .exactOptional(),
                    currency: CurrencySchema.exactOptional(),
                    discount_id: z
                      .string()
                      .meta({ examples: ['12345'] })
                      .exactOptional(),
                    id: IdSchema.exactOptional(),
                  }),
                )
                .exactOptional(),
              applied_taxes: z
                .array(
                  z.object({
                    amount: z
                      .int()
                      .meta({ examples: [27500] })
                      .exactOptional(),
                    currency: CurrencySchema.exactOptional(),
                    id: IdSchema.exactOptional(),
                    tax_id: z
                      .string()
                      .meta({ examples: ['sales-tax'] })
                      .exactOptional(),
                  }),
                )
                .exactOptional(),
              id: IdSchema.exactOptional(),
              item: z.object({ id: IdSchema.exactOptional() }).exactOptional(),
              modifiers: z
                .array(
                  z.object({
                    alternate_name: z
                      .string()
                      .meta({ examples: ['Modifier New'] })
                      .exactOptional(),
                    amount: z
                      .int()
                      .meta({ examples: [27500] })
                      .exactOptional(),
                    currency: CurrencySchema.exactOptional(),
                    id: z
                      .string()
                      .meta({ examples: ['12345'] })
                      .exactOptional(),
                    modifier_group_id: z
                      .string()
                      .meta({ examples: ['123'] })
                      .exactOptional(),
                    name: z
                      .string()
                      .meta({ examples: ['New York Strip Steak - no cheese'] })
                      .exactOptional(),
                  }),
                )
                .meta({
                  description:
                    'Customizable options – toppings, add-ons, or special requests – create item modifiers. Modifiers that are applied to items will display on your customers’ digital receipts',
                })
                .exactOptional(),
              name: z
                .string()
                .meta({ examples: ['New York Strip Steak'] })
                .exactOptional(),
              quantity: QuantitySchema.exactOptional(),
              total_amount: z
                .int()
                .nullable()
                .meta({ examples: [27500] })
                .exactOptional(),
              total_discount: z
                .int()
                .nullable()
                .meta({ examples: [3000] })
                .exactOptional(),
              total_tax: z
                .int()
                .nullable()
                .meta({ examples: [2000] })
                .exactOptional(),
              unit_price: UnitPriceSchema.exactOptional(),
            }),
          )
          .exactOptional(),
        location_id: z.string().meta({ examples: ['12345'] }),
        merchant_id: z.string().meta({ examples: ['12345'] }),
        note: z
          .string()
          .meta({
            description:
              'A note with information about this order, may be printed on the order receipt and displayed in apps',
          })
          .exactOptional(),
        order_date: z.iso
          .date()
          .nullable()
          .meta({ examples: ['2022-08-12'] })
          .exactOptional(),
        order_number: z
          .string()
          .meta({ examples: ['1F'] })
          .exactOptional(),
        order_type_id: z
          .string()
          .meta({ examples: ['12345'] })
          .exactOptional(),
        payment_status: z
          .enum([
            'open',
            'paid',
            'refunded',
            'credited',
            'partially_paid',
            'partially_refunded',
            'unknown',
          ])
          .meta({ description: 'Is this order paid or not?', examples: ['open'] })
          .exactOptional(),
        payments: z
          .array(
            z.object({
              amount: z
                .int()
                .meta({ examples: [27500] })
                .exactOptional(),
              currency: CurrencySchema.exactOptional(),
              id: IdSchema.exactOptional(),
            }),
          )
          .exactOptional(),
        reference_id: z
          .string()
          .nullable()
          .meta({
            description:
              'An optional user-defined reference ID that associates this record with another entity in an external system. For example, a customer ID from an external customer management system.',
            examples: ['my-order-001'],
          })
          .exactOptional(),
        refunded: z
          .boolean()
          .meta({ examples: [false] })
          .exactOptional(),
        refunds: z
          .array(
            z.object({
              amount: z
                .int()
                .meta({ examples: [27500] })
                .exactOptional(),
              currency: CurrencySchema.exactOptional(),
              id: IdSchema.exactOptional(),
              location_id: IdSchema.exactOptional(),
              reason: z
                .string()
                .meta({ examples: ['The reason for the refund being issued.'] })
                .exactOptional(),
              status: z.enum(['pending', 'approved', 'rejected', 'failed']).exactOptional(),
              tender_id: IdSchema.exactOptional(),
              transaction_id: IdSchema.exactOptional(),
            }),
          )
          .exactOptional(),
        seat: z
          .string()
          .meta({ examples: ['23F'] })
          .exactOptional(),
        service_charges: ServiceChargesSchema.exactOptional(),
        source: z
          .enum(['in-store', 'online', 'opt', 'api', 'kiosk', 'caller-id', 'google', 'invoice'])
          .nullable()
          .meta({
            description: 'Source of order. Indicates the way that the order was placed.',
            examples: ['api'],
            readOnly: true,
          })
          .exactOptional(),
        status: z
          .enum(['open', 'draft', 'delivered', 'delayed', 'voided', 'completed', 'hidden'])
          .meta({
            description:
              "Order status. Clover specific: If no value is set, the status defaults to hidden, which indicates a hidden order. A hidden order is not displayed in user interfaces and can only be retrieved by its id. When creating an order via the REST API the value must be manually set to 'open'. More info [https://docs.clover.com/reference/orderupdateorder]()",
            examples: ['open'],
          })
          .exactOptional(),
        table: z
          .string()
          .meta({ examples: ['1F'] })
          .exactOptional(),
        taxes: z
          .array(
            z.object({
              amount: z
                .int()
                .meta({ examples: [27500] })
                .exactOptional(),
              auto_applied: z
                .boolean()
                .meta({
                  description:
                    'Square-only: Determines whether the tax was automatically applied to the order based on the catalog configuration. For an example, see Automatically Apply Taxes to an Order. [https://developer.squareup.com/docs/orders-api/apply-taxes-and-discounts/auto-apply-taxes]()',
                  examples: [true],
                })
                .exactOptional(),
              currency: CurrencySchema.exactOptional(),
              id: z
                .string()
                .meta({ examples: ['state-sales-tax'] })
                .exactOptional(),
              name: z
                .string()
                .meta({ description: "The tax's name.", examples: ['State Sales Tax'] })
                .exactOptional(),
              percentage: PercentageSchema.exactOptional(),
              scope: z.enum(['order', 'line_item']).exactOptional(),
              type: z.enum(['unknown', 'additive', 'inclusive']).exactOptional(),
            }),
          )
          .exactOptional(),
        tenders: z
          .array(
            z.object({
              amount: z
                .number()
                .meta({ examples: [27500] })
                .exactOptional(),
              buyer_tendered_cash_amount: z
                .int()
                .nullable()
                .meta({
                  description:
                    'The amount (in cents) of cash tendered by the buyer. Only applicable when the tender type is cash.',
                  examples: [27500],
                })
                .exactOptional(),
              card: PaymentCardSchema.exactOptional(),
              card_entry_method: z
                .enum(['evm', 'swiped', 'keyed', 'on-file', 'contactless'])
                .nullable()
                .meta({
                  description:
                    'The entry method of the card. Only applicable when the tender type is card.',
                  examples: ['swiped'],
                })
                .exactOptional(),
              card_status: z
                .enum(['authorized', 'captured', 'failed', 'voided'])
                .nullable()
                .meta({
                  description:
                    'The status of the card. Only applicable when the tender type is card.',
                  examples: ['authorized'],
                })
                .exactOptional(),
              change_back_cash_amount: z
                .int()
                .nullable()
                .meta({
                  description:
                    'The amount (in cents) of cash returned to the buyer. Only applicable when the tender type is cash.',
                  examples: [27500],
                })
                .exactOptional(),
              currency: CurrencySchema.exactOptional(),
              id: IdSchema.exactOptional(),
              location_id: IdSchema.exactOptional(),
              name: z
                .string()
                .meta({ examples: ['10% off'] })
                .exactOptional(),
              note: z
                .string()
                .meta({
                  examples: ['An optional note associated with the tender at the time of payment.'],
                })
                .exactOptional(),
              payment_id: IdSchema.exactOptional(),
              percentage: z
                .number()
                .meta({ examples: [10] })
                .exactOptional(),
              total_amount: z
                .int()
                .nullable()
                .meta({ examples: [27.5] })
                .exactOptional(),
              total_discount: z
                .int()
                .nullable()
                .meta({ examples: [3] })
                .exactOptional(),
              total_processing_fee: z
                .int()
                .nullable()
                .meta({ examples: [0] })
                .exactOptional(),
              total_refund: z
                .int()
                .nullable()
                .meta({ examples: [0] })
                .exactOptional(),
              total_service_charge: z
                .int()
                .nullable()
                .meta({ examples: [0] })
                .exactOptional(),
              total_tax: z
                .int()
                .nullable()
                .meta({ examples: [2.75] })
                .exactOptional(),
              total_tip: z
                .int()
                .nullable()
                .meta({ examples: [7] })
                .exactOptional(),
              transaction_id: IdSchema.exactOptional(),
              type: z
                .enum(['cash', 'card', 'other'])
                .meta({ examples: ['cash'] })
                .exactOptional(),
            }),
          )
          .exactOptional(),
        title: z.string().exactOptional(),
        total_amount: z
          .int()
          .nullable()
          .meta({ examples: [275] })
          .exactOptional(),
        total_discount: z
          .int()
          .nullable()
          .meta({ examples: [300] })
          .exactOptional(),
        total_refund: z
          .int()
          .nullable()
          .meta({ examples: [0] })
          .exactOptional(),
        total_service_charge: z
          .int()
          .nullable()
          .meta({ examples: [0] })
          .exactOptional(),
        total_tax: z
          .int()
          .nullable()
          .meta({ examples: [275] })
          .exactOptional(),
        total_tip: z
          .int()
          .nullable()
          .meta({ examples: [700] })
          .exactOptional(),
        updated_at: UpdatedAtSchema.exactOptional(),
        updated_by: UpdatedBySchema.exactOptional(),
        version: VersionSchema.exactOptional(),
        voided: z
          .boolean()
          .meta({ examples: [false] })
          .exactOptional(),
        voided_at: z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2020-09-30T07:43:32.000Z'], readOnly: true })
          .exactOptional(),
      }),
    )
    .output(CreateOrderResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPosOrdersId: t.procedure
    .input(
      z.object({
        id: z.string(),
        raw: z.boolean().default(false).exactOptional(),
        fields: z.string().nullable().exactOptional(),
      }),
    )
    .output(GetOrderResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePosOrdersId: t.procedure
    .input(z.object({ id: z.string(), raw: z.boolean().default(false).exactOptional() }))
    .output(DeleteOrderResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPosOrdersId: t.procedure
    .input(
      z.object({
        id: z.string(),
        raw: z.boolean().default(false).exactOptional(),
        closed_date: z.iso
          .date()
          .nullable()
          .meta({ examples: ['2022-08-13'] })
          .exactOptional(),
        created_at: CreatedAtSchema.exactOptional(),
        created_by: CreatedBySchema.exactOptional(),
        currency: CurrencySchema.exactOptional(),
        customer_id: z
          .string()
          .meta({ examples: ['12345'] })
          .exactOptional(),
        customers: z
          .array(
            z.object({
              emails: z.array(EmailSchema).exactOptional(),
              first_name: z
                .string()
                .nullable()
                .meta({ examples: ['Elon'] })
                .exactOptional(),
              id: z
                .string()
                .meta({ examples: ['12345'] })
                .exactOptional(),
              last_name: z
                .string()
                .nullable()
                .meta({ examples: ['Musk'] })
                .exactOptional(),
              middle_name: z
                .string()
                .nullable()
                .meta({ examples: ['D.'] })
                .exactOptional(),
              phone_numbers: z.array(PhoneNumberSchema).exactOptional(),
            }),
          )
          .exactOptional(),
        discounts: z
          .array(
            z.object({
              amount: z
                .int()
                .meta({ examples: [27500] })
                .exactOptional(),
              currency: CurrencySchema.exactOptional(),
              id: IdSchema.exactOptional(),
              name: z
                .string()
                .meta({ examples: ['10% off'] })
                .exactOptional(),
              product_id: IdSchema.exactOptional(),
              scope: z
                .enum(['order', 'line_item'])
                .meta({ examples: ['order'] })
                .exactOptional(),
              type: z
                .enum(['percentage', 'flat_fee'])
                .meta({ examples: ['percentage'] })
                .exactOptional(),
            }),
          )
          .exactOptional(),
        employee_id: z
          .string()
          .meta({ examples: ['12345'] })
          .exactOptional(),
        fulfillments: z
          .array(
            z.object({
              id: z
                .string()
                .meta({ examples: ['12345'] })
                .exactOptional(),
              pickup_details: z
                .object({
                  accepted_at: z.iso
                    .datetime({ offset: true })
                    .nullable()
                    .meta({ examples: ['2020-09-30T07:43:32.000Z'], readOnly: true })
                    .exactOptional(),
                  auto_complete_duration: z
                    .string()
                    .nullable()
                    .meta({
                      description:
                        "The duration of time after which an open and accepted pickup fulfillment is automatically moved to the COMPLETED state. The duration must be in RFC 3339 format (for example, 'P1W3D').",
                      examples: ['P1W3D'],
                    })
                    .exactOptional(),
                  cancel_reason: z
                    .string()
                    .nullable()
                    .meta({
                      description: 'A description of why the pickup was canceled.',
                      examples: ['Not hungry'],
                    })
                    .exactOptional(),
                  canceled_at: z.iso
                    .datetime({ offset: true })
                    .meta({
                      description:
                        'Indicating when the fulfillment was canceled. The timestamp must be in RFC 3339 format\n(for example, "2016-09-04T23:59:33.123Z").',
                      examples: ['2016-09-04T23:59:33.123Z'],
                    })
                    .exactOptional(),
                  curbside_pickup_details: z
                    .object({
                      buyer_arrived_at: z.iso
                        .datetime({ offset: true })
                        .meta({
                          description:
                            'Indicating when the buyer arrived and is waiting for pickup. The timestamp must be in RFC 3339 format\n(for example, "2016-09-04T23:59:33.123Z").',
                          examples: ['2016-09-04T23:59:33.123Z'],
                        })
                        .exactOptional(),
                      curbside_details: z
                        .string()
                        .max(250)
                        .meta({
                          description:
                            'Specific details for curbside pickup, such as parking number and vehicle model.',
                        })
                        .exactOptional(),
                    })
                    .meta({ description: 'Specific details for curbside pickup.' })
                    .exactOptional(),
                  expired_at: z.iso
                    .datetime({ offset: true })
                    .meta({
                      description:
                        'Indicating when the fulfillment expired. The timestamp must be in RFC 3339 format\n(for example, "2016-09-04T23:59:33.123Z").',
                      examples: ['2016-09-04T23:59:33.123Z'],
                    })
                    .exactOptional(),
                  expires_at: z.iso
                    .datetime({ offset: true })
                    .meta({
                      description:
                        'Indicating when this fulfillment expires if it is not accepted. The timestamp must be in RFC 3339 format\n(for example, "2016-09-04T23:59:33.123Z"). The expiration time can only be set up to 7 days in the future.\nIf `expires_at` is not set, this pickup fulfillment is automatically accepted when \nplaced.',
                      examples: ['2016-09-04T23:59:33.123Z'],
                    })
                    .exactOptional(),
                  is_curbside_pickup: z
                    .boolean()
                    .meta({
                      description:
                        'If set to `true`, indicates that this pickup order is for curbside pickup, not in-store pickup.',
                    })
                    .exactOptional(),
                  note: z
                    .string()
                    .meta({
                      description:
                        'A note meant to provide additional instructions about the pickup\nfulfillment displayed in the Square Point of Sale application and set by the API.',
                      examples: ['Pickup in the back.'],
                    })
                    .exactOptional(),
                  picked_up_at: z.iso
                    .datetime({ offset: true })
                    .meta({
                      description:
                        'Indicating when the fulfillment was picked up by the recipient. The timestamp must be in RFC 3339 format\n(for example, "2016-09-04T23:59:33.123Z").',
                      examples: ['2016-09-04T23:59:33.123Z'],
                    })
                    .exactOptional(),
                  pickup_at: z.iso
                    .datetime({ offset: true })
                    .meta({
                      description:
                        'The timestamp that represents the start of the pickup window. Must be in RFC 3339 timestamp format, e.g., \n"2016-09-04T23:59:33.123Z".\n\nFor fulfillments with the schedule type `ASAP`, this is automatically set\nto the current time plus the expected duration to prepare the fulfillment.',
                      examples: ['2016-09-04T23:59:33.123Z'],
                    })
                    .exactOptional(),
                  pickup_window_duration: z
                    .string()
                    .meta({
                      description:
                        'The window of time in which the order should be picked up after the `pickup_at` timestamp.\nMust be in RFC 3339 duration format, e.g., "P1W3D". Can be used as an\ninformational guideline for merchants.',
                      examples: ['P1W3D'],
                    })
                    .exactOptional(),
                  placed_at: z.iso
                    .datetime({ offset: true })
                    .meta({
                      description:
                        'Indicating when the fulfillment was placed. The timestamp must be in RFC 3339 format\n(for example, "2016-09-04T23:59:33.123Z").',
                      examples: ['2016-09-04T23:59:33.123Z'],
                    })
                    .exactOptional(),
                  prep_time_duration: z
                    .string()
                    .meta({
                      description:
                        'The duration of time it takes to prepare this fulfillment.\nThe duration must be in RFC 3339 format (for example, "P1W3D").',
                      examples: ['P1W3D'],
                    })
                    .exactOptional(),
                  ready_at: z.iso
                    .datetime({ offset: true })
                    .meta({
                      description:
                        'Indicating when the fulfillment is marked as ready for pickup. The timestamp must be in RFC 3339 format\n(for example, "2016-09-04T23:59:33.123Z").',
                      examples: ['2016-09-04T23:59:33.123Z'],
                    })
                    .exactOptional(),
                  recipient: z
                    .object({
                      address: AddressSchema.exactOptional(),
                      customer_id: z
                        .string()
                        .meta({ examples: ['12345'] })
                        .exactOptional(),
                      display_name: z
                        .string()
                        .meta({ examples: ['Elon Musk'] })
                        .exactOptional(),
                      email: EmailSchema.exactOptional(),
                      phone_number: PhoneNumberSchema.exactOptional(),
                    })
                    .exactOptional(),
                  rejected_at: z.iso
                    .datetime({ offset: true })
                    .meta({
                      description:
                        'Indicating when the fulfillment was rejected. The timestamp must be in RFC 3339 format\n(for example, "2016-09-04T23:59:33.123Z").',
                      examples: ['2016-09-04T23:59:33.123Z'],
                    })
                    .exactOptional(),
                  schedule_type: z
                    .literal('scheduled')
                    .meta({ description: 'The schedule type of the pickup fulfillment.' })
                    .exactOptional(),
                })
                .exactOptional(),
              shipment_details: z.object({}).exactOptional(),
              status: z
                .enum([
                  'proposed',
                  'reserved',
                  'prepared',
                  'completed',
                  'cancelled',
                  'failed',
                  'other',
                ])
                .meta({ description: 'The state of the fulfillment.' })
                .exactOptional(),
              type: z
                .enum(['pickup', 'shipment'])
                .meta({ examples: ['shipment'] })
                .exactOptional(),
            }),
          )
          .exactOptional(),
        idempotency_key: IdempotencyKeySchema.exactOptional(),
        line_items: z
          .array(
            z.object({
              applied_discounts: z
                .array(
                  z.object({
                    amount: z
                      .int()
                      .meta({ examples: [27500] })
                      .exactOptional(),
                    currency: CurrencySchema.exactOptional(),
                    discount_id: z
                      .string()
                      .meta({ examples: ['12345'] })
                      .exactOptional(),
                    id: IdSchema.exactOptional(),
                  }),
                )
                .exactOptional(),
              applied_taxes: z
                .array(
                  z.object({
                    amount: z
                      .int()
                      .meta({ examples: [27500] })
                      .exactOptional(),
                    currency: CurrencySchema.exactOptional(),
                    id: IdSchema.exactOptional(),
                    tax_id: z
                      .string()
                      .meta({ examples: ['sales-tax'] })
                      .exactOptional(),
                  }),
                )
                .exactOptional(),
              id: IdSchema.exactOptional(),
              item: z.object({ id: IdSchema.exactOptional() }).exactOptional(),
              modifiers: z
                .array(
                  z.object({
                    alternate_name: z
                      .string()
                      .meta({ examples: ['Modifier New'] })
                      .exactOptional(),
                    amount: z
                      .int()
                      .meta({ examples: [27500] })
                      .exactOptional(),
                    currency: CurrencySchema.exactOptional(),
                    id: z
                      .string()
                      .meta({ examples: ['12345'] })
                      .exactOptional(),
                    modifier_group_id: z
                      .string()
                      .meta({ examples: ['123'] })
                      .exactOptional(),
                    name: z
                      .string()
                      .meta({ examples: ['New York Strip Steak - no cheese'] })
                      .exactOptional(),
                  }),
                )
                .meta({
                  description:
                    'Customizable options – toppings, add-ons, or special requests – create item modifiers. Modifiers that are applied to items will display on your customers’ digital receipts',
                })
                .exactOptional(),
              name: z
                .string()
                .meta({ examples: ['New York Strip Steak'] })
                .exactOptional(),
              quantity: QuantitySchema.exactOptional(),
              total_amount: z
                .int()
                .nullable()
                .meta({ examples: [27500] })
                .exactOptional(),
              total_discount: z
                .int()
                .nullable()
                .meta({ examples: [3000] })
                .exactOptional(),
              total_tax: z
                .int()
                .nullable()
                .meta({ examples: [2000] })
                .exactOptional(),
              unit_price: UnitPriceSchema.exactOptional(),
            }),
          )
          .exactOptional(),
        location_id: z.string().meta({ examples: ['12345'] }),
        merchant_id: z.string().meta({ examples: ['12345'] }),
        note: z
          .string()
          .meta({
            description:
              'A note with information about this order, may be printed on the order receipt and displayed in apps',
          })
          .exactOptional(),
        order_date: z.iso
          .date()
          .nullable()
          .meta({ examples: ['2022-08-12'] })
          .exactOptional(),
        order_number: z
          .string()
          .meta({ examples: ['1F'] })
          .exactOptional(),
        order_type_id: z
          .string()
          .meta({ examples: ['12345'] })
          .exactOptional(),
        payment_status: z
          .enum([
            'open',
            'paid',
            'refunded',
            'credited',
            'partially_paid',
            'partially_refunded',
            'unknown',
          ])
          .meta({ description: 'Is this order paid or not?', examples: ['open'] })
          .exactOptional(),
        payments: z
          .array(
            z.object({
              amount: z
                .int()
                .meta({ examples: [27500] })
                .exactOptional(),
              currency: CurrencySchema.exactOptional(),
              id: IdSchema.exactOptional(),
            }),
          )
          .exactOptional(),
        reference_id: z
          .string()
          .nullable()
          .meta({
            description:
              'An optional user-defined reference ID that associates this record with another entity in an external system. For example, a customer ID from an external customer management system.',
            examples: ['my-order-001'],
          })
          .exactOptional(),
        refunded: z
          .boolean()
          .meta({ examples: [false] })
          .exactOptional(),
        refunds: z
          .array(
            z.object({
              amount: z
                .int()
                .meta({ examples: [27500] })
                .exactOptional(),
              currency: CurrencySchema.exactOptional(),
              id: IdSchema.exactOptional(),
              location_id: IdSchema.exactOptional(),
              reason: z
                .string()
                .meta({ examples: ['The reason for the refund being issued.'] })
                .exactOptional(),
              status: z.enum(['pending', 'approved', 'rejected', 'failed']).exactOptional(),
              tender_id: IdSchema.exactOptional(),
              transaction_id: IdSchema.exactOptional(),
            }),
          )
          .exactOptional(),
        seat: z
          .string()
          .meta({ examples: ['23F'] })
          .exactOptional(),
        service_charges: ServiceChargesSchema.exactOptional(),
        source: z
          .enum(['in-store', 'online', 'opt', 'api', 'kiosk', 'caller-id', 'google', 'invoice'])
          .nullable()
          .meta({
            description: 'Source of order. Indicates the way that the order was placed.',
            examples: ['api'],
            readOnly: true,
          })
          .exactOptional(),
        status: z
          .enum(['open', 'draft', 'delivered', 'delayed', 'voided', 'completed', 'hidden'])
          .meta({
            description:
              "Order status. Clover specific: If no value is set, the status defaults to hidden, which indicates a hidden order. A hidden order is not displayed in user interfaces and can only be retrieved by its id. When creating an order via the REST API the value must be manually set to 'open'. More info [https://docs.clover.com/reference/orderupdateorder]()",
            examples: ['open'],
          })
          .exactOptional(),
        table: z
          .string()
          .meta({ examples: ['1F'] })
          .exactOptional(),
        taxes: z
          .array(
            z.object({
              amount: z
                .int()
                .meta({ examples: [27500] })
                .exactOptional(),
              auto_applied: z
                .boolean()
                .meta({
                  description:
                    'Square-only: Determines whether the tax was automatically applied to the order based on the catalog configuration. For an example, see Automatically Apply Taxes to an Order. [https://developer.squareup.com/docs/orders-api/apply-taxes-and-discounts/auto-apply-taxes]()',
                  examples: [true],
                })
                .exactOptional(),
              currency: CurrencySchema.exactOptional(),
              id: z
                .string()
                .meta({ examples: ['state-sales-tax'] })
                .exactOptional(),
              name: z
                .string()
                .meta({ description: "The tax's name.", examples: ['State Sales Tax'] })
                .exactOptional(),
              percentage: PercentageSchema.exactOptional(),
              scope: z.enum(['order', 'line_item']).exactOptional(),
              type: z.enum(['unknown', 'additive', 'inclusive']).exactOptional(),
            }),
          )
          .exactOptional(),
        tenders: z
          .array(
            z.object({
              amount: z
                .number()
                .meta({ examples: [27500] })
                .exactOptional(),
              buyer_tendered_cash_amount: z
                .int()
                .nullable()
                .meta({
                  description:
                    'The amount (in cents) of cash tendered by the buyer. Only applicable when the tender type is cash.',
                  examples: [27500],
                })
                .exactOptional(),
              card: PaymentCardSchema.exactOptional(),
              card_entry_method: z
                .enum(['evm', 'swiped', 'keyed', 'on-file', 'contactless'])
                .nullable()
                .meta({
                  description:
                    'The entry method of the card. Only applicable when the tender type is card.',
                  examples: ['swiped'],
                })
                .exactOptional(),
              card_status: z
                .enum(['authorized', 'captured', 'failed', 'voided'])
                .nullable()
                .meta({
                  description:
                    'The status of the card. Only applicable when the tender type is card.',
                  examples: ['authorized'],
                })
                .exactOptional(),
              change_back_cash_amount: z
                .int()
                .nullable()
                .meta({
                  description:
                    'The amount (in cents) of cash returned to the buyer. Only applicable when the tender type is cash.',
                  examples: [27500],
                })
                .exactOptional(),
              currency: CurrencySchema.exactOptional(),
              id: IdSchema.exactOptional(),
              location_id: IdSchema.exactOptional(),
              name: z
                .string()
                .meta({ examples: ['10% off'] })
                .exactOptional(),
              note: z
                .string()
                .meta({
                  examples: ['An optional note associated with the tender at the time of payment.'],
                })
                .exactOptional(),
              payment_id: IdSchema.exactOptional(),
              percentage: z
                .number()
                .meta({ examples: [10] })
                .exactOptional(),
              total_amount: z
                .int()
                .nullable()
                .meta({ examples: [27.5] })
                .exactOptional(),
              total_discount: z
                .int()
                .nullable()
                .meta({ examples: [3] })
                .exactOptional(),
              total_processing_fee: z
                .int()
                .nullable()
                .meta({ examples: [0] })
                .exactOptional(),
              total_refund: z
                .int()
                .nullable()
                .meta({ examples: [0] })
                .exactOptional(),
              total_service_charge: z
                .int()
                .nullable()
                .meta({ examples: [0] })
                .exactOptional(),
              total_tax: z
                .int()
                .nullable()
                .meta({ examples: [2.75] })
                .exactOptional(),
              total_tip: z
                .int()
                .nullable()
                .meta({ examples: [7] })
                .exactOptional(),
              transaction_id: IdSchema.exactOptional(),
              type: z
                .enum(['cash', 'card', 'other'])
                .meta({ examples: ['cash'] })
                .exactOptional(),
            }),
          )
          .exactOptional(),
        title: z.string().exactOptional(),
        total_amount: z
          .int()
          .nullable()
          .meta({ examples: [275] })
          .exactOptional(),
        total_discount: z
          .int()
          .nullable()
          .meta({ examples: [300] })
          .exactOptional(),
        total_refund: z
          .int()
          .nullable()
          .meta({ examples: [0] })
          .exactOptional(),
        total_service_charge: z
          .int()
          .nullable()
          .meta({ examples: [0] })
          .exactOptional(),
        total_tax: z
          .int()
          .nullable()
          .meta({ examples: [275] })
          .exactOptional(),
        total_tip: z
          .int()
          .nullable()
          .meta({ examples: [700] })
          .exactOptional(),
        updated_at: UpdatedAtSchema.exactOptional(),
        updated_by: UpdatedBySchema.exactOptional(),
        version: VersionSchema.exactOptional(),
        voided: z
          .boolean()
          .meta({ examples: [false] })
          .exactOptional(),
        voided_at: z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2020-09-30T07:43:32.000Z'], readOnly: true })
          .exactOptional(),
      }),
    )
    .output(UpdateOrderResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPosOrdersIdPay: t.procedure
    .input(
      z.object({
        id: z.string(),
        raw: z.boolean().default(false).exactOptional(),
        fields: z.string().nullable().exactOptional(),
        closed_date: z.iso
          .date()
          .nullable()
          .meta({ examples: ['2022-08-13'] })
          .exactOptional(),
        created_at: CreatedAtSchema.exactOptional(),
        created_by: CreatedBySchema.exactOptional(),
        currency: CurrencySchema.exactOptional(),
        customer_id: z
          .string()
          .meta({ examples: ['12345'] })
          .exactOptional(),
        customers: z
          .array(
            z.object({
              emails: z.array(EmailSchema).exactOptional(),
              first_name: z
                .string()
                .nullable()
                .meta({ examples: ['Elon'] })
                .exactOptional(),
              id: z
                .string()
                .meta({ examples: ['12345'] })
                .exactOptional(),
              last_name: z
                .string()
                .nullable()
                .meta({ examples: ['Musk'] })
                .exactOptional(),
              middle_name: z
                .string()
                .nullable()
                .meta({ examples: ['D.'] })
                .exactOptional(),
              phone_numbers: z.array(PhoneNumberSchema).exactOptional(),
            }),
          )
          .exactOptional(),
        discounts: z
          .array(
            z.object({
              amount: z
                .int()
                .meta({ examples: [27500] })
                .exactOptional(),
              currency: CurrencySchema.exactOptional(),
              id: IdSchema.exactOptional(),
              name: z
                .string()
                .meta({ examples: ['10% off'] })
                .exactOptional(),
              product_id: IdSchema.exactOptional(),
              scope: z
                .enum(['order', 'line_item'])
                .meta({ examples: ['order'] })
                .exactOptional(),
              type: z
                .enum(['percentage', 'flat_fee'])
                .meta({ examples: ['percentage'] })
                .exactOptional(),
            }),
          )
          .exactOptional(),
        employee_id: z
          .string()
          .meta({ examples: ['12345'] })
          .exactOptional(),
        fulfillments: z
          .array(
            z.object({
              id: z
                .string()
                .meta({ examples: ['12345'] })
                .exactOptional(),
              pickup_details: z
                .object({
                  accepted_at: z.iso
                    .datetime({ offset: true })
                    .nullable()
                    .meta({ examples: ['2020-09-30T07:43:32.000Z'], readOnly: true })
                    .exactOptional(),
                  auto_complete_duration: z
                    .string()
                    .nullable()
                    .meta({
                      description:
                        "The duration of time after which an open and accepted pickup fulfillment is automatically moved to the COMPLETED state. The duration must be in RFC 3339 format (for example, 'P1W3D').",
                      examples: ['P1W3D'],
                    })
                    .exactOptional(),
                  cancel_reason: z
                    .string()
                    .nullable()
                    .meta({
                      description: 'A description of why the pickup was canceled.',
                      examples: ['Not hungry'],
                    })
                    .exactOptional(),
                  canceled_at: z.iso
                    .datetime({ offset: true })
                    .meta({
                      description:
                        'Indicating when the fulfillment was canceled. The timestamp must be in RFC 3339 format\n(for example, "2016-09-04T23:59:33.123Z").',
                      examples: ['2016-09-04T23:59:33.123Z'],
                    })
                    .exactOptional(),
                  curbside_pickup_details: z
                    .object({
                      buyer_arrived_at: z.iso
                        .datetime({ offset: true })
                        .meta({
                          description:
                            'Indicating when the buyer arrived and is waiting for pickup. The timestamp must be in RFC 3339 format\n(for example, "2016-09-04T23:59:33.123Z").',
                          examples: ['2016-09-04T23:59:33.123Z'],
                        })
                        .exactOptional(),
                      curbside_details: z
                        .string()
                        .max(250)
                        .meta({
                          description:
                            'Specific details for curbside pickup, such as parking number and vehicle model.',
                        })
                        .exactOptional(),
                    })
                    .meta({ description: 'Specific details for curbside pickup.' })
                    .exactOptional(),
                  expired_at: z.iso
                    .datetime({ offset: true })
                    .meta({
                      description:
                        'Indicating when the fulfillment expired. The timestamp must be in RFC 3339 format\n(for example, "2016-09-04T23:59:33.123Z").',
                      examples: ['2016-09-04T23:59:33.123Z'],
                    })
                    .exactOptional(),
                  expires_at: z.iso
                    .datetime({ offset: true })
                    .meta({
                      description:
                        'Indicating when this fulfillment expires if it is not accepted. The timestamp must be in RFC 3339 format\n(for example, "2016-09-04T23:59:33.123Z"). The expiration time can only be set up to 7 days in the future.\nIf `expires_at` is not set, this pickup fulfillment is automatically accepted when \nplaced.',
                      examples: ['2016-09-04T23:59:33.123Z'],
                    })
                    .exactOptional(),
                  is_curbside_pickup: z
                    .boolean()
                    .meta({
                      description:
                        'If set to `true`, indicates that this pickup order is for curbside pickup, not in-store pickup.',
                    })
                    .exactOptional(),
                  note: z
                    .string()
                    .meta({
                      description:
                        'A note meant to provide additional instructions about the pickup\nfulfillment displayed in the Square Point of Sale application and set by the API.',
                      examples: ['Pickup in the back.'],
                    })
                    .exactOptional(),
                  picked_up_at: z.iso
                    .datetime({ offset: true })
                    .meta({
                      description:
                        'Indicating when the fulfillment was picked up by the recipient. The timestamp must be in RFC 3339 format\n(for example, "2016-09-04T23:59:33.123Z").',
                      examples: ['2016-09-04T23:59:33.123Z'],
                    })
                    .exactOptional(),
                  pickup_at: z.iso
                    .datetime({ offset: true })
                    .meta({
                      description:
                        'The timestamp that represents the start of the pickup window. Must be in RFC 3339 timestamp format, e.g., \n"2016-09-04T23:59:33.123Z".\n\nFor fulfillments with the schedule type `ASAP`, this is automatically set\nto the current time plus the expected duration to prepare the fulfillment.',
                      examples: ['2016-09-04T23:59:33.123Z'],
                    })
                    .exactOptional(),
                  pickup_window_duration: z
                    .string()
                    .meta({
                      description:
                        'The window of time in which the order should be picked up after the `pickup_at` timestamp.\nMust be in RFC 3339 duration format, e.g., "P1W3D". Can be used as an\ninformational guideline for merchants.',
                      examples: ['P1W3D'],
                    })
                    .exactOptional(),
                  placed_at: z.iso
                    .datetime({ offset: true })
                    .meta({
                      description:
                        'Indicating when the fulfillment was placed. The timestamp must be in RFC 3339 format\n(for example, "2016-09-04T23:59:33.123Z").',
                      examples: ['2016-09-04T23:59:33.123Z'],
                    })
                    .exactOptional(),
                  prep_time_duration: z
                    .string()
                    .meta({
                      description:
                        'The duration of time it takes to prepare this fulfillment.\nThe duration must be in RFC 3339 format (for example, "P1W3D").',
                      examples: ['P1W3D'],
                    })
                    .exactOptional(),
                  ready_at: z.iso
                    .datetime({ offset: true })
                    .meta({
                      description:
                        'Indicating when the fulfillment is marked as ready for pickup. The timestamp must be in RFC 3339 format\n(for example, "2016-09-04T23:59:33.123Z").',
                      examples: ['2016-09-04T23:59:33.123Z'],
                    })
                    .exactOptional(),
                  recipient: z
                    .object({
                      address: AddressSchema.exactOptional(),
                      customer_id: z
                        .string()
                        .meta({ examples: ['12345'] })
                        .exactOptional(),
                      display_name: z
                        .string()
                        .meta({ examples: ['Elon Musk'] })
                        .exactOptional(),
                      email: EmailSchema.exactOptional(),
                      phone_number: PhoneNumberSchema.exactOptional(),
                    })
                    .exactOptional(),
                  rejected_at: z.iso
                    .datetime({ offset: true })
                    .meta({
                      description:
                        'Indicating when the fulfillment was rejected. The timestamp must be in RFC 3339 format\n(for example, "2016-09-04T23:59:33.123Z").',
                      examples: ['2016-09-04T23:59:33.123Z'],
                    })
                    .exactOptional(),
                  schedule_type: z
                    .literal('scheduled')
                    .meta({ description: 'The schedule type of the pickup fulfillment.' })
                    .exactOptional(),
                })
                .exactOptional(),
              shipment_details: z.object({}).exactOptional(),
              status: z
                .enum([
                  'proposed',
                  'reserved',
                  'prepared',
                  'completed',
                  'cancelled',
                  'failed',
                  'other',
                ])
                .meta({ description: 'The state of the fulfillment.' })
                .exactOptional(),
              type: z
                .enum(['pickup', 'shipment'])
                .meta({ examples: ['shipment'] })
                .exactOptional(),
            }),
          )
          .exactOptional(),
        idempotency_key: IdempotencyKeySchema.exactOptional(),
        line_items: z
          .array(
            z.object({
              applied_discounts: z
                .array(
                  z.object({
                    amount: z
                      .int()
                      .meta({ examples: [27500] })
                      .exactOptional(),
                    currency: CurrencySchema.exactOptional(),
                    discount_id: z
                      .string()
                      .meta({ examples: ['12345'] })
                      .exactOptional(),
                    id: IdSchema.exactOptional(),
                  }),
                )
                .exactOptional(),
              applied_taxes: z
                .array(
                  z.object({
                    amount: z
                      .int()
                      .meta({ examples: [27500] })
                      .exactOptional(),
                    currency: CurrencySchema.exactOptional(),
                    id: IdSchema.exactOptional(),
                    tax_id: z
                      .string()
                      .meta({ examples: ['sales-tax'] })
                      .exactOptional(),
                  }),
                )
                .exactOptional(),
              id: IdSchema.exactOptional(),
              item: z.object({ id: IdSchema.exactOptional() }).exactOptional(),
              modifiers: z
                .array(
                  z.object({
                    alternate_name: z
                      .string()
                      .meta({ examples: ['Modifier New'] })
                      .exactOptional(),
                    amount: z
                      .int()
                      .meta({ examples: [27500] })
                      .exactOptional(),
                    currency: CurrencySchema.exactOptional(),
                    id: z
                      .string()
                      .meta({ examples: ['12345'] })
                      .exactOptional(),
                    modifier_group_id: z
                      .string()
                      .meta({ examples: ['123'] })
                      .exactOptional(),
                    name: z
                      .string()
                      .meta({ examples: ['New York Strip Steak - no cheese'] })
                      .exactOptional(),
                  }),
                )
                .meta({
                  description:
                    'Customizable options – toppings, add-ons, or special requests – create item modifiers. Modifiers that are applied to items will display on your customers’ digital receipts',
                })
                .exactOptional(),
              name: z
                .string()
                .meta({ examples: ['New York Strip Steak'] })
                .exactOptional(),
              quantity: QuantitySchema.exactOptional(),
              total_amount: z
                .int()
                .nullable()
                .meta({ examples: [27500] })
                .exactOptional(),
              total_discount: z
                .int()
                .nullable()
                .meta({ examples: [3000] })
                .exactOptional(),
              total_tax: z
                .int()
                .nullable()
                .meta({ examples: [2000] })
                .exactOptional(),
              unit_price: UnitPriceSchema.exactOptional(),
            }),
          )
          .exactOptional(),
        location_id: z.string().meta({ examples: ['12345'] }),
        merchant_id: z.string().meta({ examples: ['12345'] }),
        note: z
          .string()
          .meta({
            description:
              'A note with information about this order, may be printed on the order receipt and displayed in apps',
          })
          .exactOptional(),
        order_date: z.iso
          .date()
          .nullable()
          .meta({ examples: ['2022-08-12'] })
          .exactOptional(),
        order_number: z
          .string()
          .meta({ examples: ['1F'] })
          .exactOptional(),
        order_type_id: z
          .string()
          .meta({ examples: ['12345'] })
          .exactOptional(),
        payment_status: z
          .enum([
            'open',
            'paid',
            'refunded',
            'credited',
            'partially_paid',
            'partially_refunded',
            'unknown',
          ])
          .meta({ description: 'Is this order paid or not?', examples: ['open'] })
          .exactOptional(),
        payments: z
          .array(
            z.object({
              amount: z
                .int()
                .meta({ examples: [27500] })
                .exactOptional(),
              currency: CurrencySchema.exactOptional(),
              id: IdSchema.exactOptional(),
            }),
          )
          .exactOptional(),
        reference_id: z
          .string()
          .nullable()
          .meta({
            description:
              'An optional user-defined reference ID that associates this record with another entity in an external system. For example, a customer ID from an external customer management system.',
            examples: ['my-order-001'],
          })
          .exactOptional(),
        refunded: z
          .boolean()
          .meta({ examples: [false] })
          .exactOptional(),
        refunds: z
          .array(
            z.object({
              amount: z
                .int()
                .meta({ examples: [27500] })
                .exactOptional(),
              currency: CurrencySchema.exactOptional(),
              id: IdSchema.exactOptional(),
              location_id: IdSchema.exactOptional(),
              reason: z
                .string()
                .meta({ examples: ['The reason for the refund being issued.'] })
                .exactOptional(),
              status: z.enum(['pending', 'approved', 'rejected', 'failed']).exactOptional(),
              tender_id: IdSchema.exactOptional(),
              transaction_id: IdSchema.exactOptional(),
            }),
          )
          .exactOptional(),
        seat: z
          .string()
          .meta({ examples: ['23F'] })
          .exactOptional(),
        service_charges: ServiceChargesSchema.exactOptional(),
        source: z
          .enum(['in-store', 'online', 'opt', 'api', 'kiosk', 'caller-id', 'google', 'invoice'])
          .nullable()
          .meta({
            description: 'Source of order. Indicates the way that the order was placed.',
            examples: ['api'],
            readOnly: true,
          })
          .exactOptional(),
        status: z
          .enum(['open', 'draft', 'delivered', 'delayed', 'voided', 'completed', 'hidden'])
          .meta({
            description:
              "Order status. Clover specific: If no value is set, the status defaults to hidden, which indicates a hidden order. A hidden order is not displayed in user interfaces and can only be retrieved by its id. When creating an order via the REST API the value must be manually set to 'open'. More info [https://docs.clover.com/reference/orderupdateorder]()",
            examples: ['open'],
          })
          .exactOptional(),
        table: z
          .string()
          .meta({ examples: ['1F'] })
          .exactOptional(),
        taxes: z
          .array(
            z.object({
              amount: z
                .int()
                .meta({ examples: [27500] })
                .exactOptional(),
              auto_applied: z
                .boolean()
                .meta({
                  description:
                    'Square-only: Determines whether the tax was automatically applied to the order based on the catalog configuration. For an example, see Automatically Apply Taxes to an Order. [https://developer.squareup.com/docs/orders-api/apply-taxes-and-discounts/auto-apply-taxes]()',
                  examples: [true],
                })
                .exactOptional(),
              currency: CurrencySchema.exactOptional(),
              id: z
                .string()
                .meta({ examples: ['state-sales-tax'] })
                .exactOptional(),
              name: z
                .string()
                .meta({ description: "The tax's name.", examples: ['State Sales Tax'] })
                .exactOptional(),
              percentage: PercentageSchema.exactOptional(),
              scope: z.enum(['order', 'line_item']).exactOptional(),
              type: z.enum(['unknown', 'additive', 'inclusive']).exactOptional(),
            }),
          )
          .exactOptional(),
        tenders: z
          .array(
            z.object({
              amount: z
                .number()
                .meta({ examples: [27500] })
                .exactOptional(),
              buyer_tendered_cash_amount: z
                .int()
                .nullable()
                .meta({
                  description:
                    'The amount (in cents) of cash tendered by the buyer. Only applicable when the tender type is cash.',
                  examples: [27500],
                })
                .exactOptional(),
              card: PaymentCardSchema.exactOptional(),
              card_entry_method: z
                .enum(['evm', 'swiped', 'keyed', 'on-file', 'contactless'])
                .nullable()
                .meta({
                  description:
                    'The entry method of the card. Only applicable when the tender type is card.',
                  examples: ['swiped'],
                })
                .exactOptional(),
              card_status: z
                .enum(['authorized', 'captured', 'failed', 'voided'])
                .nullable()
                .meta({
                  description:
                    'The status of the card. Only applicable when the tender type is card.',
                  examples: ['authorized'],
                })
                .exactOptional(),
              change_back_cash_amount: z
                .int()
                .nullable()
                .meta({
                  description:
                    'The amount (in cents) of cash returned to the buyer. Only applicable when the tender type is cash.',
                  examples: [27500],
                })
                .exactOptional(),
              currency: CurrencySchema.exactOptional(),
              id: IdSchema.exactOptional(),
              location_id: IdSchema.exactOptional(),
              name: z
                .string()
                .meta({ examples: ['10% off'] })
                .exactOptional(),
              note: z
                .string()
                .meta({
                  examples: ['An optional note associated with the tender at the time of payment.'],
                })
                .exactOptional(),
              payment_id: IdSchema.exactOptional(),
              percentage: z
                .number()
                .meta({ examples: [10] })
                .exactOptional(),
              total_amount: z
                .int()
                .nullable()
                .meta({ examples: [27.5] })
                .exactOptional(),
              total_discount: z
                .int()
                .nullable()
                .meta({ examples: [3] })
                .exactOptional(),
              total_processing_fee: z
                .int()
                .nullable()
                .meta({ examples: [0] })
                .exactOptional(),
              total_refund: z
                .int()
                .nullable()
                .meta({ examples: [0] })
                .exactOptional(),
              total_service_charge: z
                .int()
                .nullable()
                .meta({ examples: [0] })
                .exactOptional(),
              total_tax: z
                .int()
                .nullable()
                .meta({ examples: [2.75] })
                .exactOptional(),
              total_tip: z
                .int()
                .nullable()
                .meta({ examples: [7] })
                .exactOptional(),
              transaction_id: IdSchema.exactOptional(),
              type: z
                .enum(['cash', 'card', 'other'])
                .meta({ examples: ['cash'] })
                .exactOptional(),
            }),
          )
          .exactOptional(),
        title: z.string().exactOptional(),
        total_amount: z
          .int()
          .nullable()
          .meta({ examples: [275] })
          .exactOptional(),
        total_discount: z
          .int()
          .nullable()
          .meta({ examples: [300] })
          .exactOptional(),
        total_refund: z
          .int()
          .nullable()
          .meta({ examples: [0] })
          .exactOptional(),
        total_service_charge: z
          .int()
          .nullable()
          .meta({ examples: [0] })
          .exactOptional(),
        total_tax: z
          .int()
          .nullable()
          .meta({ examples: [275] })
          .exactOptional(),
        total_tip: z
          .int()
          .nullable()
          .meta({ examples: [700] })
          .exactOptional(),
        updated_at: UpdatedAtSchema.exactOptional(),
        updated_by: UpdatedBySchema.exactOptional(),
        version: VersionSchema.exactOptional(),
        voided: z
          .boolean()
          .meta({ examples: [false] })
          .exactOptional(),
        voided_at: z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2020-09-30T07:43:32.000Z'], readOnly: true })
          .exactOptional(),
      }),
    )
    .output(CreateOrderResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPosPayments: t.procedure
    .input(
      z.object({
        raw: z.boolean().default(false).exactOptional(),
        cursor: z.string().nullable().exactOptional(),
        limit: z.int().min(1).max(200).default(20).exactOptional(),
        fields: z.string().nullable().exactOptional(),
      }),
    )
    .output(GetPosPaymentsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPosPayments: t.procedure
    .input(
      z.object({
        raw: z.boolean().default(false).exactOptional(),
        amount: z.number().meta({ examples: [27.5] }),
        app_fee: z
          .number()
          .meta({
            description:
              'The amount the developer is taking as a fee for facilitating the payment on behalf of the seller.',
            examples: [3],
          })
          .exactOptional(),
        approved: z
          .number()
          .meta({
            description: 'The initial amount of money approved for this payment.',
            examples: [37.5],
          })
          .exactOptional(),
        bank_account: PosBankAccountSchema.exactOptional(),
        card_details: z.object({ card: PaymentCardSchema.exactOptional() }).exactOptional(),
        cash: z
          .object({
            amount: z
              .any()
              .meta({ description: 'The amount of cash given by the customer.' })
              .exactOptional(),
            charge_back_amount: z
              .any()
              .meta({
                description:
                  'The amount of change due back to the buyer. For Square: this read-only field is calculated from the amount_money and buyer_supplied_money fields.',
              })
              .exactOptional(),
          })
          .meta({ description: 'Cash details for this payment' })
          .exactOptional(),
        change_back_cash_amount: z
          .number()
          .meta({ examples: [20] })
          .exactOptional(),
        created_at: CreatedAtSchema.exactOptional(),
        created_by: CreatedBySchema.exactOptional(),
        currency: CurrencySchema,
        customer_id: z.string().meta({ examples: ['12345'] }),
        device_id: z
          .string()
          .meta({ examples: ['12345'] })
          .exactOptional(),
        employee_id: z
          .string()
          .meta({ examples: ['12345'] })
          .exactOptional(),
        external_details: z
          .object({
            source: z
              .string()
              .max(255)
              .meta({
                description:
                  'A description of the external payment source. For example, \n"Food Delivery Service".',
              }),
            source_fee_amount: z
              .number()
              .meta({
                description:
                  'The fees paid to the source. The amount minus this field is the net amount seller receives.',
                examples: [2.5],
              })
              .exactOptional(),
            source_id: z
              .string()
              .max(255)
              .meta({ description: 'An ID to associate the payment to its originating source.' })
              .exactOptional(),
            type: z
              .enum([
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
              ])
              .meta({
                description:
                  'The type of external payment the seller received. It can be one of the following:\n- CHECK - Paid using a physical check.\n- BANK_TRANSFER - Paid using external bank transfer.\n- OTHER\\_GIFT\\_CARD - Paid using a non-Square gift card.\n- CRYPTO - Paid using a crypto currency.\n- SQUARE_CASH - Paid using Square Cash App.\n- SOCIAL - Paid using peer-to-peer payment applications.\n- EXTERNAL - A third-party application gathered this payment outside of Square.\n- EMONEY - Paid using an E-money provider.\n- CARD - A credit or debit card that Square does not support.\n- STORED_BALANCE - Use for house accounts, store credit, and so forth.\n- FOOD_VOUCHER - Restaurant voucher provided by employers to employees to pay for meals\n- OTHER - A type not listed here.',
              }),
          })
          .meta({ description: 'Details about an external payment.' })
          .exactOptional(),
        external_payment_id: z
          .string()
          .meta({ examples: ['12345'] })
          .exactOptional(),
        id: IdSchema.exactOptional(),
        idempotency_key: IdempotencyKeySchema.exactOptional(),
        location_id: z
          .string()
          .meta({ examples: ['12345'] })
          .exactOptional(),
        merchant_id: z
          .string()
          .meta({ examples: ['12345'] })
          .exactOptional(),
        order_id: z.string().meta({ examples: ['12345'] }),
        processing_fees: z
          .array(
            z.object({
              amount: z
                .number()
                .meta({ examples: [1.05] })
                .exactOptional(),
              effective_at: z.iso
                .datetime({ offset: true })
                .meta({ examples: ['2020-09-30T07:43:32.000Z'] })
                .exactOptional(),
              processing_type: z.enum(['initial', 'adjustment']).exactOptional(),
            }),
          )
          .meta({
            examples: [
              [
                {
                  amount: 1.05,
                  effective_at: '2020-09-30T07:43:32.000Z',
                  processing_type: 'initial',
                },
              ],
            ],
          })
          .exactOptional(),
        refunded: z
          .number()
          .meta({
            description: 'The initial amount of money approved for this payment.',
            examples: [37.5],
          })
          .exactOptional(),
        service_charges: ServiceChargesSchema.exactOptional(),
        source: z
          .enum(['card', 'bank_account', 'wallet', 'bnpl', 'cash', 'external', 'other'])
          .meta({ description: 'Source of this payment.', examples: ['external'] })
          .exactOptional(),
        source_id: z
          .string()
          .meta({
            description:
              'The ID for the source of funds for this payment. Square-only: This can be a payment token (card nonce) generated by the payment form or a card on file made linked to the customer. if recording a payment that the seller received outside of Square, specify either `CASH` or `EXTERNAL`.',
            examples: ['12345'],
          }),
        status: z
          .enum(['approved', 'pending', 'completed', 'canceled', 'failed', 'other'])
          .meta({ description: 'Status of this payment.', examples: ['approved'] })
          .exactOptional(),
        tax: z
          .number()
          .meta({ examples: [20] })
          .exactOptional(),
        tender_id: z.string().meta({ examples: ['12345'] }),
        tip: z
          .number()
          .meta({ examples: [7] })
          .exactOptional(),
        total: z
          .number()
          .meta({ examples: [37.5] })
          .exactOptional(),
        updated_at: UpdatedAtSchema.exactOptional(),
        updated_by: UpdatedBySchema.exactOptional(),
        wallet: z
          .object({
            status: z
              .enum(['authorized', 'captured', 'voided', 'failed', 'other'])
              .meta({
                description:
                  'The status of the wallet payment. The status can be AUTHORIZED, CAPTURED, VOIDED, or FAILED.',
              })
              .exactOptional(),
          })
          .meta({
            description:
              'Wallet details for this payment. This field is currently not available. Reach out to our team for more info.',
          })
          .exactOptional(),
      }),
    )
    .output(CreatePosPaymentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPosPaymentsId: t.procedure
    .input(
      z.object({
        id: z.string(),
        raw: z.boolean().default(false).exactOptional(),
        fields: z.string().nullable().exactOptional(),
      }),
    )
    .output(GetPosPaymentResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePosPaymentsId: t.procedure
    .input(z.object({ id: z.string(), raw: z.boolean().default(false).exactOptional() }))
    .output(DeletePosPaymentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPosPaymentsId: t.procedure
    .input(
      z.object({
        id: z.string(),
        raw: z.boolean().default(false).exactOptional(),
        amount: z.number().meta({ examples: [27.5] }),
        app_fee: z
          .number()
          .meta({
            description:
              'The amount the developer is taking as a fee for facilitating the payment on behalf of the seller.',
            examples: [3],
          })
          .exactOptional(),
        approved: z
          .number()
          .meta({
            description: 'The initial amount of money approved for this payment.',
            examples: [37.5],
          })
          .exactOptional(),
        bank_account: PosBankAccountSchema.exactOptional(),
        card_details: z.object({ card: PaymentCardSchema.exactOptional() }).exactOptional(),
        cash: z
          .object({
            amount: z
              .any()
              .meta({ description: 'The amount of cash given by the customer.' })
              .exactOptional(),
            charge_back_amount: z
              .any()
              .meta({
                description:
                  'The amount of change due back to the buyer. For Square: this read-only field is calculated from the amount_money and buyer_supplied_money fields.',
              })
              .exactOptional(),
          })
          .meta({ description: 'Cash details for this payment' })
          .exactOptional(),
        change_back_cash_amount: z
          .number()
          .meta({ examples: [20] })
          .exactOptional(),
        created_at: CreatedAtSchema.exactOptional(),
        created_by: CreatedBySchema.exactOptional(),
        currency: CurrencySchema,
        customer_id: z.string().meta({ examples: ['12345'] }),
        device_id: z
          .string()
          .meta({ examples: ['12345'] })
          .exactOptional(),
        employee_id: z
          .string()
          .meta({ examples: ['12345'] })
          .exactOptional(),
        external_details: z
          .object({
            source: z
              .string()
              .max(255)
              .meta({
                description:
                  'A description of the external payment source. For example, \n"Food Delivery Service".',
              }),
            source_fee_amount: z
              .number()
              .meta({
                description:
                  'The fees paid to the source. The amount minus this field is the net amount seller receives.',
                examples: [2.5],
              })
              .exactOptional(),
            source_id: z
              .string()
              .max(255)
              .meta({ description: 'An ID to associate the payment to its originating source.' })
              .exactOptional(),
            type: z
              .enum([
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
              ])
              .meta({
                description:
                  'The type of external payment the seller received. It can be one of the following:\n- CHECK - Paid using a physical check.\n- BANK_TRANSFER - Paid using external bank transfer.\n- OTHER\\_GIFT\\_CARD - Paid using a non-Square gift card.\n- CRYPTO - Paid using a crypto currency.\n- SQUARE_CASH - Paid using Square Cash App.\n- SOCIAL - Paid using peer-to-peer payment applications.\n- EXTERNAL - A third-party application gathered this payment outside of Square.\n- EMONEY - Paid using an E-money provider.\n- CARD - A credit or debit card that Square does not support.\n- STORED_BALANCE - Use for house accounts, store credit, and so forth.\n- FOOD_VOUCHER - Restaurant voucher provided by employers to employees to pay for meals\n- OTHER - A type not listed here.',
              }),
          })
          .meta({ description: 'Details about an external payment.' })
          .exactOptional(),
        external_payment_id: z
          .string()
          .meta({ examples: ['12345'] })
          .exactOptional(),
        idempotency_key: IdempotencyKeySchema.exactOptional(),
        location_id: z
          .string()
          .meta({ examples: ['12345'] })
          .exactOptional(),
        merchant_id: z
          .string()
          .meta({ examples: ['12345'] })
          .exactOptional(),
        order_id: z.string().meta({ examples: ['12345'] }),
        processing_fees: z
          .array(
            z.object({
              amount: z
                .number()
                .meta({ examples: [1.05] })
                .exactOptional(),
              effective_at: z.iso
                .datetime({ offset: true })
                .meta({ examples: ['2020-09-30T07:43:32.000Z'] })
                .exactOptional(),
              processing_type: z.enum(['initial', 'adjustment']).exactOptional(),
            }),
          )
          .meta({
            examples: [
              [
                {
                  amount: 1.05,
                  effective_at: '2020-09-30T07:43:32.000Z',
                  processing_type: 'initial',
                },
              ],
            ],
          })
          .exactOptional(),
        refunded: z
          .number()
          .meta({
            description: 'The initial amount of money approved for this payment.',
            examples: [37.5],
          })
          .exactOptional(),
        service_charges: ServiceChargesSchema.exactOptional(),
        source: z
          .enum(['card', 'bank_account', 'wallet', 'bnpl', 'cash', 'external', 'other'])
          .meta({ description: 'Source of this payment.', examples: ['external'] })
          .exactOptional(),
        source_id: z
          .string()
          .meta({
            description:
              'The ID for the source of funds for this payment. Square-only: This can be a payment token (card nonce) generated by the payment form or a card on file made linked to the customer. if recording a payment that the seller received outside of Square, specify either `CASH` or `EXTERNAL`.',
            examples: ['12345'],
          }),
        status: z
          .enum(['approved', 'pending', 'completed', 'canceled', 'failed', 'other'])
          .meta({ description: 'Status of this payment.', examples: ['approved'] })
          .exactOptional(),
        tax: z
          .number()
          .meta({ examples: [20] })
          .exactOptional(),
        tender_id: z.string().meta({ examples: ['12345'] }),
        tip: z
          .number()
          .meta({ examples: [7] })
          .exactOptional(),
        total: z
          .number()
          .meta({ examples: [37.5] })
          .exactOptional(),
        updated_at: UpdatedAtSchema.exactOptional(),
        updated_by: UpdatedBySchema.exactOptional(),
        wallet: z
          .object({
            status: z
              .enum(['authorized', 'captured', 'voided', 'failed', 'other'])
              .meta({
                description:
                  'The status of the wallet payment. The status can be AUTHORIZED, CAPTURED, VOIDED, or FAILED.',
              })
              .exactOptional(),
          })
          .meta({
            description:
              'Wallet details for this payment. This field is currently not available. Reach out to our team for more info.',
          })
          .exactOptional(),
      }),
    )
    .output(UpdatePosPaymentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPosTenders: t.procedure
    .input(
      z.object({
        raw: z.boolean().default(false).exactOptional(),
        cursor: z.string().nullable().exactOptional(),
        limit: z.int().min(1).max(200).default(20).exactOptional(),
        fields: z.string().nullable().exactOptional(),
      }),
    )
    .output(GetTendersResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPosTenders: t.procedure
    .input(
      z.object({
        raw: z.boolean().default(false).exactOptional(),
        active: ActiveSchema.exactOptional(),
        allows_tipping: z
          .boolean()
          .default(true)
          .meta({ description: 'Allow tipping on payment from tender' })
          .exactOptional(),
        created_at: CreatedAtSchema.exactOptional(),
        created_by: CreatedBySchema.exactOptional(),
        editable: HiddenSchema.exactOptional(),
        hidden: HiddenSchema.exactOptional(),
        id: IdSchema.exactOptional(),
        key: z
          .string()
          .nullable()
          .meta({ examples: ['com.clover.tender.cash'] })
          .exactOptional(),
        label: z
          .string()
          .nullable()
          .meta({ examples: ['Cash'] })
          .exactOptional(),
        opens_cash_drawer: z
          .boolean()
          .default(true)
          .meta({ description: 'If this tender opens the cash drawer' })
          .exactOptional(),
        updated_at: UpdatedAtSchema.exactOptional(),
        updated_by: UpdatedBySchema.exactOptional(),
      }),
    )
    .output(CreateTenderResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPosTendersId: t.procedure
    .input(
      z.object({
        id: z.string(),
        raw: z.boolean().default(false).exactOptional(),
        fields: z.string().nullable().exactOptional(),
      }),
    )
    .output(GetTenderResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePosTendersId: t.procedure
    .input(z.object({ id: z.string(), raw: z.boolean().default(false).exactOptional() }))
    .output(DeleteTenderResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPosTendersId: t.procedure
    .input(
      z.object({
        id: z.string(),
        raw: z.boolean().default(false).exactOptional(),
        active: ActiveSchema.exactOptional(),
        allows_tipping: z
          .boolean()
          .default(true)
          .meta({ description: 'Allow tipping on payment from tender' })
          .exactOptional(),
        created_at: CreatedAtSchema.exactOptional(),
        created_by: CreatedBySchema.exactOptional(),
        editable: HiddenSchema.exactOptional(),
        hidden: HiddenSchema.exactOptional(),
        key: z
          .string()
          .nullable()
          .meta({ examples: ['com.clover.tender.cash'] })
          .exactOptional(),
        label: z
          .string()
          .nullable()
          .meta({ examples: ['Cash'] })
          .exactOptional(),
        opens_cash_drawer: z
          .boolean()
          .default(true)
          .meta({ description: 'If this tender opens the cash drawer' })
          .exactOptional(),
        updated_at: UpdatedAtSchema.exactOptional(),
        updated_by: UpdatedBySchema.exactOptional(),
      }),
    )
    .output(UpdateTenderResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
