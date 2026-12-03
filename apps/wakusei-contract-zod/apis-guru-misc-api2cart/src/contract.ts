import { oc } from '@orpc/contract'
import * as z from 'zod'
import {
  A2CDateTimeSchema,
  AccountCartAddSchema,
  BasketLiveShippingServiceSchema,
  BasketSchema,
  BrandSchema,
  CartConfigUpdateSchema,
  CartCouponAddSchema,
  CartSchema,
  CartShippingZoneSchema,
  CategorySchema,
  ChildSchema,
  CurrencySchema,
  CustomerAddSchema,
  CustomerSchema,
  ModelResponseAttributeListSchema,
  ModelResponseCartCatalogPriceRulesListSchema,
  ModelResponseCartCouponListSchema,
  ModelResponseCartGiftCardListSchema,
  ModelResponseCartMetaDataListSchema,
  ModelResponseCartScriptListSchema,
  ModelResponseCategoryListSchema,
  ModelResponseCustomerAttributeListSchema,
  ModelResponseCustomerGroupListSchema,
  ModelResponseCustomerListSchema,
  ModelResponseOrderAbandonedListSchema,
  ModelResponseOrderListSchema,
  ModelResponseOrderPreestimateShippingListSchema,
  ModelResponseOrderShipmentListSchema,
  ModelResponseOrderTransactionListSchema,
  ModelResponseProductAttributeListSchema,
  ModelResponseProductChildItemListSchema,
  ModelResponseProductListSchema,
  OrderAddSchema,
  OrderPreestimateShippingListSchema,
  OrderRefundAddSchema,
  OrderSchema,
  OrderShipmentAddSchema,
  OrderShipmentTrackingAddSchema,
  OrderShipmentUpdateSchema,
  PluginListSchema,
  ProductAddSchema,
  ProductImageAddSchema,
  ProductOptionSchema,
  ProductPriceAddSchema,
  ProductPriceUpdateSchema,
  ProductReviewSchema,
  ProductSchema,
  ProductTaxAddSchema,
  ProductVariantAddSchema,
  ProductVariantImageAddSchema,
  ProductVariantPriceAddSchema,
  ProductVariantPriceUpdateSchema,
  StoreAttributeGroupSchema,
  StoreAttributeSchema,
  SubscriberSchema,
  TaxClassSchema,
  WebhookSchema,
} from './components'

export const contract = {
  postAccountCartAddJson: oc
    .route({
      method: 'POST',
      path: '/account.cart.add.json',
      tags: ['account'],
      description: 'Add store to the account',
      successDescription: 'successful operation',
    })
    .input(AccountCartAddSchema)
    .output(
      z.object({
        result: z.object({ store_key: z.string().exactOptional() }).exactOptional(),
        return_code: z.int().exactOptional(),
        return_message: z.string().exactOptional(),
      }),
    ),
  getAccountCartListJson: oc
    .route({
      method: 'GET',
      path: '/account.cart.list.json',
      tags: ['account'],
      description: 'Get list of carts.',
      successDescription: 'successful operation',
    })
    .input(
      z.object({
        params: z.string().default('force_all').exactOptional(),
        exclude: z.string().exactOptional(),
        request_from_date: z.string().exactOptional(),
        request_to_date: z.string().exactOptional(),
        store_url: z.string().exactOptional(),
        store_key: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        result: z
          .object({
            carts: z
              .array(
                z.object({
                  cart_id: z.string().exactOptional(),
                  id: z.string().exactOptional(),
                  store_key: z.string().exactOptional(),
                  total_calls: z.string().exactOptional(),
                  url: z.string().exactOptional(),
                }),
              )
              .exactOptional(),
            carts_count: z.int().exactOptional(),
          })
          .exactOptional(),
        return_code: z.int().exactOptional(),
        return_message: z.string().exactOptional(),
      }),
    ),
  putAccountConfigUpdateJson: oc
    .route({
      method: 'PUT',
      path: '/account.config.update.json',
      tags: ['account'],
      description: 'Update configs in the API2Cart database.',
      successDescription: 'successful operation',
    })
    .input(
      z.object({
        new_store_key: z.string().exactOptional(),
        bridge_url: z.string().exactOptional(),
        store_root: z.string().exactOptional(),
        db_tables_prefix: z.string().exactOptional(),
        '3dcart_private_key': z.string().exactOptional(),
        '3dcart_access_token': z.string().exactOptional(),
        '3dcartapi_api_key': z.string().exactOptional(),
        amazon_sp_client_id: z.string().exactOptional(),
        amazon_sp_client_secret: z.string().exactOptional(),
        amazon_sp_aws_user_key_id: z.string().exactOptional(),
        amazon_sp_aws_user_secret: z.string().exactOptional(),
        amazon_sp_aws_region: z.string().exactOptional(),
        amazon_sp_aws_role_arn: z.string().exactOptional(),
        amazon_sp_refresh_token: z.string().exactOptional(),
        amazon_sp_api_environment: z.string().default('production').exactOptional(),
        amazon_access_token: z.string().exactOptional(),
        amazon_seller_id: z.string().exactOptional(),
        amazon_marketplaces_ids: z.string().exactOptional(),
        amazon_secret_key: z.string().exactOptional(),
        amazon_access_key_id: z.string().exactOptional(),
        aspdotnetstorefront_api_user: z.string().exactOptional(),
        aspdotnetstorefront_api_pass: z.string().exactOptional(),
        bigcommerceapi_admin_account: z.string().exactOptional(),
        bigcommerceapi_api_path: z.string().exactOptional(),
        bigcommerceapi_api_key: z.string().exactOptional(),
        bigcommerceapi_client_id: z.string().exactOptional(),
        bigcommerceapi_access_token: z.string().exactOptional(),
        bigcommerceapi_context: z.string().exactOptional(),
        demandware_client_id: z.string().exactOptional(),
        demandware_api_password: z.string().exactOptional(),
        demandware_user_name: z.string().exactOptional(),
        demandware_user_password: z.string().exactOptional(),
        ebay_client_id: z.string().exactOptional(),
        ebay_client_secret: z.string().exactOptional(),
        ebay_runame: z.string().exactOptional(),
        ebay_access_token: z.string().exactOptional(),
        ebay_refresh_token: z.string().exactOptional(),
        ebay_environment: z.string().exactOptional(),
        ebay_site_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(0)
          .exactOptional(),
        ecwid_acess_token: z.string().exactOptional(),
        ecwid_store_id: z.string().exactOptional(),
        etsy_keystring: z.string().exactOptional(),
        etsy_shared_secret: z.string().exactOptional(),
        etsy_access_token: z.string().exactOptional(),
        etsy_token_secret: z.string().exactOptional(),
        etsy_client_id: z.string().exactOptional(),
        etsy_refresh_token: z.string().exactOptional(),
        neto_api_key: z.string().exactOptional(),
        neto_api_username: z.string().exactOptional(),
        shopify_api_key: z.string().exactOptional(),
        shopify_api_password: z.string().exactOptional(),
        shopify_shared_secret: z.string().exactOptional(),
        shopify_access_token: z.string().exactOptional(),
        shopware_access_key: z.string().exactOptional(),
        shopware_api_key: z.string().exactOptional(),
        shopware_api_secret: z.string().exactOptional(),
        volusion_login: z.string().exactOptional(),
        volusion_password: z.string().exactOptional(),
        walmart_client_id: z.string().exactOptional(),
        walmart_client_secret: z.string().exactOptional(),
        walmart_environment: z.string().default('production').exactOptional(),
        walmart_channel_type: z.string().exactOptional(),
        squarespace_api_key: z.string().exactOptional(),
        hybris_client_id: z.string().exactOptional(),
        hybris_client_secret: z.string().exactOptional(),
        hybris_username: z.string().exactOptional(),
        hybris_password: z.string().exactOptional(),
        hybris_websites: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        lightspeed_api_key: z.string().exactOptional(),
        lightspeed_api_secret: z.string().exactOptional(),
        commercehq_api_key: z.string().exactOptional(),
        commercehq_api_password: z.string().exactOptional(),
        wc_consumer_key: z.string().exactOptional(),
        wc_consumer_secret: z.string().exactOptional(),
        magento_consumer_key: z.string().exactOptional(),
        magento_consumer_secret: z.string().exactOptional(),
        magento_access_token: z.string().exactOptional(),
        magento_token_secret: z.string().exactOptional(),
        prestashop_webservice_key: z.string().exactOptional(),
        wix_app_id: z.string().exactOptional(),
        wix_app_secret_key: z.string().exactOptional(),
        wix_refresh_token: z.string().exactOptional(),
        mercado_libre_app_id: z.string().exactOptional(),
        mercado_libre_app_secret_key: z.string().exactOptional(),
        mercado_libre_refresh_token: z.string().exactOptional(),
        zid_client_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        zid_client_secret: z.string().exactOptional(),
        zid_access_token: z.string().exactOptional(),
        zid_authorization: z.string().exactOptional(),
        zid_refresh_token: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        result: z.object({ updated_items: z.int().exactOptional() }).exactOptional(),
        return_code: z.int().exactOptional(),
        return_message: z.string().exactOptional(),
      }),
    ),
  getAccountFailedWebhooksJson: oc
    .route({
      method: 'GET',
      path: '/account.failed_webhooks.json',
      tags: ['account'],
      description: 'List webhooks that was not delivered to the callback.',
      successDescription: 'successful operation',
    })
    .input(
      z.object({
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(10)
          .exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(0)
          .exactOptional(),
        ids: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        result: z
          .object({
            all_failed_webhook: z.string().exactOptional(),
            webhook: z
              .array(
                z.object({
                  entity_id: z.string().exactOptional(),
                  time: A2CDateTimeSchema.exactOptional(),
                  webhook_id: z.int().exactOptional(),
                }),
              )
              .exactOptional(),
          })
          .exactOptional(),
        return_code: z.int().exactOptional(),
        return_message: z.string().exactOptional(),
      }),
    ),
  getAccountSupportedPlatformsJson: oc
    .route({
      method: 'GET',
      path: '/account.supported_platforms.json',
      tags: ['account'],
      description: 'Get list of supported platforms',
      successDescription: 'successful operation',
    })
    .output(
      z.object({
        result: z
          .object({
            supported_platforms: z
              .array(
                z.object({
                  cart_id: z.string().exactOptional(),
                  cart_method: z.string().exactOptional(),
                  cart_name: z.string().exactOptional(),
                  cart_versions: z.string().exactOptional(),
                  params: z
                    .object({
                      additional: z
                        .array(
                          z.object({
                            description: z.string().exactOptional(),
                            name: z.string().exactOptional(),
                          }),
                        )
                        .exactOptional(),
                      required: z
                        .array(
                          z.array(
                            z.object({
                              description: z.string().exactOptional(),
                              name: z.string().exactOptional(),
                            }),
                          ),
                        )
                        .exactOptional(),
                    })
                    .exactOptional(),
                }),
              )
              .exactOptional(),
          })
          .exactOptional(),
        return_code: z.int().exactOptional(),
        return_message: z.string().exactOptional(),
      }),
    ),
  postAttributeAddJson: oc
    .route({
      method: 'POST',
      path: '/attribute.add.json',
      tags: ['attribute'],
      description: 'Add new attribute',
      successDescription: 'successful operation',
    })
    .input(
      z.object({
        type: z.enum(['text', 'select', 'textarea', 'date', 'price', 'multiselect', 'boolean']),
        code: z.string().exactOptional(),
        name: z.string(),
        store_id: z.string().exactOptional(),
        lang_id: z.string().exactOptional(),
        visible: z.stringbool().default(false).exactOptional(),
        required: z.stringbool().default(false).exactOptional(),
        position: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(0)
          .exactOptional(),
        attribute_group_id: z.string().exactOptional(),
        is_global: z.string().default('Store').exactOptional(),
        is_searchable: z.stringbool().default(false).exactOptional(),
        is_filterable: z.string().default('No').exactOptional(),
        is_comparable: z.stringbool().default(false).exactOptional(),
        is_html_allowed_on_front: z.stringbool().default(false).exactOptional(),
        is_filterable_in_search: z.stringbool().default(false).exactOptional(),
        is_configurable: z.stringbool().default(false).exactOptional(),
        is_visible_in_advanced_search: z.stringbool().default(false).exactOptional(),
        is_used_for_promo_rules: z.stringbool().default(false).exactOptional(),
        used_in_product_listing: z.stringbool().default(false).exactOptional(),
        used_for_sort_by: z.stringbool().default(false).exactOptional(),
        apply_to: z.string().default('all_types').exactOptional(),
      }),
    )
    .output(
      z.object({
        result: z.object({ id: z.string().exactOptional() }).exactOptional(),
        return_code: z.int().exactOptional(),
        return_message: z.string().exactOptional(),
      }),
    ),
  postAttributeAssignGroupJson: oc
    .route({
      method: 'POST',
      path: '/attribute.assign.group.json',
      tags: ['attribute'],
      description: 'Assign attribute to the group',
      successDescription: 'successful operation',
    })
    .input(
      z.object({
        id: z.string(),
        group_id: z.string(),
        attribute_set_id: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        result: z.object({ assigned: z.string().exactOptional() }).exactOptional(),
        return_code: z.int().exactOptional(),
        return_message: z.string().exactOptional(),
      }),
    ),
  postAttributeAssignSetJson: oc
    .route({
      method: 'POST',
      path: '/attribute.assign.set.json',
      tags: ['attribute'],
      description: 'Assign attribute to the attribute set',
      successDescription: 'successful operation',
    })
    .input(
      z.object({
        id: z.string(),
        group_id: z.string().exactOptional(),
        attribute_set_id: z.string(),
      }),
    )
    .output(
      z.object({
        result: z.object({ assigned: z.string().exactOptional() }).exactOptional(),
        return_code: z.int().exactOptional(),
        return_message: z.string().exactOptional(),
      }),
    ),
  getAttributeAttributesetListJson: oc
    .route({
      method: 'GET',
      path: '/attribute.attributeset.list.json',
      tags: ['attribute'],
      description: 'Get attribute_set list',
      successDescription: 'successful operation',
    })
    .input(
      z.object({
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(0)
          .exactOptional(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(10)
          .exactOptional(),
        params: z.string().default('id,name').exactOptional(),
        exclude: z.string().exactOptional(),
        response_fields: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        result: z.array(StoreAttributeGroupSchema).exactOptional(),
        return_code: z.int().exactOptional(),
        return_message: z.string().exactOptional(),
      }),
    ),
  getAttributeCountJson: oc
    .route({
      method: 'GET',
      path: '/attribute.count.json',
      tags: ['attribute'],
      description: 'Get attributes count',
      successDescription: 'successful operation',
    })
    .input(
      z.object({
        type: z.string().exactOptional(),
        store_id: z.string().exactOptional(),
        lang_id: z.string().exactOptional(),
        visible: z.stringbool().exactOptional(),
        required: z.stringbool().exactOptional(),
        system: z.stringbool().exactOptional(),
      }),
    )
    .output(
      z.object({
        result: z.object({ attributes_count: z.int().exactOptional() }).exactOptional(),
        return_code: z.int().exactOptional(),
        return_message: z.string().exactOptional(),
      }),
    ),
  deleteAttributeDeleteJson: oc
    .route({
      method: 'DELETE',
      path: '/attribute.delete.json',
      tags: ['attribute'],
      description: 'Delete attribute from store',
      successDescription: 'successful operation',
    })
    .input(z.object({ store_id: z.string().exactOptional(), id: z.string() }))
    .output(
      z.object({
        result: z.object({ deleted: z.string().exactOptional() }).exactOptional(),
        return_code: z.int().exactOptional(),
        return_message: z.string().exactOptional(),
      }),
    ),
  getAttributeGroupListJson: oc
    .route({
      method: 'GET',
      path: '/attribute.group.list.json',
      tags: ['attribute'],
      description: 'Get attribute group list',
      successDescription: 'successful operation',
    })
    .input(
      z.object({
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(0)
          .exactOptional(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(10)
          .exactOptional(),
        lang_id: z.string().exactOptional(),
        params: z.string().default('id,name').exactOptional(),
        exclude: z.string().exactOptional(),
        response_fields: z.string().exactOptional(),
        attribute_set_id: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        result: z.array(StoreAttributeGroupSchema).exactOptional(),
        return_code: z.int().exactOptional(),
        return_message: z.string().exactOptional(),
      }),
    ),
  getAttributeInfoJson: oc
    .route({
      method: 'GET',
      path: '/attribute.info.json',
      tags: ['attribute'],
      description: 'Get attribute info',
      successDescription: 'successful operation',
    })
    .input(
      z.object({
        id: z.string(),
        store_id: z.string().exactOptional(),
        lang_id: z.string().exactOptional(),
        params: z.string().default('force_all').exactOptional(),
        exclude: z.string().exactOptional(),
        response_fields: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        result: StoreAttributeSchema.exactOptional(),
        return_code: z.int().exactOptional(),
        return_message: z.string().exactOptional(),
      }),
    ),
  getAttributeListJson: oc
    .route({
      method: 'GET',
      path: '/attribute.list.json',
      tags: ['attribute'],
      description: 'Get attributes list',
      successDescription: 'successful operation',
    })
    .input(
      z.object({
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(0)
          .exactOptional(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(10)
          .exactOptional(),
        type: z.string().exactOptional(),
        attribute_ids: z.string().exactOptional(),
        store_id: z.string().exactOptional(),
        lang_id: z.string().exactOptional(),
        params: z.string().default('id,name,code,type').exactOptional(),
        exclude: z.string().exactOptional(),
        response_fields: z.string().exactOptional(),
        visible: z.stringbool().exactOptional(),
        required: z.stringbool().exactOptional(),
        system: z.stringbool().exactOptional(),
      }),
    )
    .output(ModelResponseAttributeListSchema),
  getAttributeTypeListJson: oc
    .route({
      method: 'GET',
      path: '/attribute.type.list.json',
      tags: ['attribute'],
      description: 'Get list of supported attributes types',
      successDescription: 'successful operation',
    })
    .output(
      z.object({
        result: z.object({ attribute_type: z.array(z.string()).exactOptional() }).exactOptional(),
        return_code: z.int().exactOptional(),
        return_message: z.string().exactOptional(),
      }),
    ),
  postAttributeUnassignGroupJson: oc
    .route({
      method: 'POST',
      path: '/attribute.unassign.group.json',
      tags: ['attribute'],
      description: 'Unassign attribute from group',
      successDescription: 'successful operation',
    })
    .input(z.object({ id: z.string(), group_id: z.string() }))
    .output(
      z.object({
        result: z.object({ unassigned: z.string().exactOptional() }).exactOptional(),
        return_code: z.int().exactOptional(),
        return_message: z.string().exactOptional(),
      }),
    ),
  postAttributeUnassignSetJson: oc
    .route({
      method: 'POST',
      path: '/attribute.unassign.set.json',
      tags: ['attribute'],
      description: 'Unassign attribute from attribute set',
      successDescription: 'successful operation',
    })
    .input(z.object({ id: z.string(), attribute_set_id: z.string() }))
    .output(
      z.object({
        result: z.object({ unassigned: z.string().exactOptional() }).exactOptional(),
        return_code: z.int().exactOptional(),
        return_message: z.string().exactOptional(),
      }),
    ),
  postAttributeUpdateJson: oc
    .route({
      method: 'POST',
      path: '/attribute.update.json',
      tags: ['attribute'],
      description: 'Update attribute data',
      successDescription: 'successful operation',
    })
    .input(
      z.object({
        id: z.string(),
        name: z.string(),
        store_id: z.string().exactOptional(),
        lang_id: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        result: z.object({ updated: z.boolean().exactOptional() }).exactOptional(),
        return_code: z.int().exactOptional(),
        return_message: z.string().exactOptional(),
      }),
    ),
  getBasketInfoJson: oc
    .route({
      method: 'GET',
      path: '/basket.info.json',
      tags: ['basket'],
      description: 'Retrieve basket information.',
      successDescription: 'successful operation',
    })
    .input(
      z.object({
        id: z.string(),
        store_id: z.string().exactOptional(),
        params: z.string().default('force_all').exactOptional(),
        exclude: z.string().exactOptional(),
        response_fields: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        result: BasketSchema.exactOptional(),
        return_code: z.int().exactOptional(),
        return_message: z.string().exactOptional(),
      }),
    ),
  postBasketItemAddJson: oc
    .route({
      method: 'POST',
      path: '/basket.item.add.json',
      tags: ['basket'],
      description: 'Add item to basket',
      successDescription: 'successful operation',
    })
    .input(
      z.object({
        customer_id: z.string(),
        product_id: z.string(),
        variant_id: z.string().exactOptional(),
        quantity: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .default(0)
          .exactOptional(),
        store_id: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        result: z.object({ added: z.boolean().exactOptional() }).exactOptional(),
        return_code: z.int().exactOptional(),
        return_message: z.string().exactOptional(),
      }),
    ),
  postBasketLiveShippingServiceCreateJson: oc
    .route({
      method: 'POST',
      path: '/basket.live_shipping_service.create.json',
      tags: ['basket'],
      description: 'Create live shipping rate service. (Beta)',
      successDescription: 'successful operation',
    })
    .input(
      z.object({ store_id: z.string().exactOptional(), name: z.string(), callback: z.string() }),
    )
    .output(
      z.object({
        result: z.object({ id: z.int().exactOptional() }).exactOptional(),
        return_code: z.int().exactOptional(),
        return_message: z.string().exactOptional(),
      }),
    ),
  deleteBasketLiveShippingServiceDeleteJson: oc
    .route({
      method: 'DELETE',
      path: '/basket.live_shipping_service.delete.json',
      tags: ['basket'],
      description: 'Delete live shipping rate service. (Beta)',
      successDescription: 'successful operation',
    })
    .input(
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(
      z.object({
        result: z.object({ status: z.boolean().exactOptional() }).exactOptional(),
        return_code: z.int().exactOptional(),
        return_message: z.string().exactOptional(),
      }),
    ),
  getBasketLiveShippingServiceListJson: oc
    .route({
      method: 'GET',
      path: '/basket.live_shipping_service.list.json',
      tags: ['basket'],
      description: 'Retrieve a list of live shipping rate services. (Beta)',
      successDescription: 'successful operation',
    })
    .input(
      z.object({
        store_id: z.string().exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(0)
          .exactOptional(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(10)
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        result: z
          .object({
            live_shipping_services: z.array(BasketLiveShippingServiceSchema).exactOptional(),
          })
          .exactOptional(),
        return_code: z.int().exactOptional(),
        return_message: z.string().exactOptional(),
      }),
    ),
  postBridgeDeleteJson: oc
    .route({
      method: 'POST',
      path: '/bridge.delete.json',
      tags: ['bridge'],
      description: 'Delete bridge from the store.',
      successDescription: 'successful operation',
    })
    .output(
      z.object({
        result: z.object({ deleted: z.boolean().exactOptional() }).exactOptional(),
        return_code: z.int().exactOptional(),
        return_message: z.string().exactOptional(),
      }),
    ),
  getBridgeDownloadFile: oc
    .route({
      method: 'GET',
      path: '/bridge.download.file',
      tags: ['cart'],
      description: 'Download bridge for store',
      successDescription: 'successful operation',
    })
    .input(z.object({ whitelabel: z.stringbool().default(false).exactOptional() })),
  postBridgeUpdateJson: oc
    .route({
      method: 'POST',
      path: '/bridge.update.json',
      tags: ['bridge'],
      description: 'Update bridge in the store.',
      successDescription: 'successful operation',
    })
    .output(
      z.object({
        result: z.object({ updated: z.boolean().exactOptional() }).exactOptional(),
        return_code: z.int().exactOptional(),
        return_message: z.string().exactOptional(),
      }),
    ),
  getCartBridgeJson: oc
    .route({
      method: 'GET',
      path: '/cart.bridge.json',
      tags: ['cart'],
      description: 'Get bridge key and store key',
      successDescription: 'successful operation',
    })
    .output(
      z.object({
        result: z
          .object({ bridge: z.string().exactOptional(), store_key: z.string().exactOptional() })
          .exactOptional(),
        return_code: z.int().exactOptional(),
        return_message: z.string().exactOptional(),
      }),
    ),
  getCartCatalogPriceRulesCountJson: oc
    .route({
      method: 'GET',
      path: '/cart.catalog_price_rules.count.json',
      tags: ['cart'],
      description: 'Get count of cart catalog price rules discounts.',
      successDescription: 'successful operation',
    })
    .output(
      z.object({
        result: z.object({ catalog_price_rules_count: z.string().exactOptional() }).exactOptional(),
        return_code: z.int().exactOptional(),
        return_message: z.string().exactOptional(),
      }),
    ),
  getCartCatalogPriceRulesListJson: oc
    .route({
      method: 'GET',
      path: '/cart.catalog_price_rules.list.json',
      tags: ['cart'],
      description: 'Get cart catalog price rules discounts.',
      successDescription: 'successful operation',
    })
    .input(
      z.object({
        page_cursor: z.string().exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(0)
          .exactOptional(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(10)
          .exactOptional(),
        ids: z.string().exactOptional(),
        params: z.string().default('id,name,description').exactOptional(),
        response_fields: z.string().exactOptional(),
        exclude: z.string().exactOptional(),
      }),
    )
    .output(ModelResponseCartCatalogPriceRulesListSchema),
  postCartClearCacheJson: oc
    .route({
      method: 'POST',
      path: '/cart.clear_cache.json',
      tags: ['cart'],
      description: 'Clear cache on store.',
      successDescription: 'successful operation',
    })
    .input(z.object({ cache_type: z.string() }))
    .output(
      z.object({
        result: z.object({ cache_cleared: z.string().exactOptional() }).exactOptional(),
        return_code: z.int().exactOptional(),
        return_message: z.string().exactOptional(),
      }),
    ),
  getCartConfigJson: oc
    .route({
      method: 'GET',
      path: '/cart.config.json',
      tags: ['cart'],
      description: 'Get list of cart configs',
      successDescription: 'successful operation',
    })
    .input(
      z.object({
        params: z.string().default('store_name,store_url,db_prefix').exactOptional(),
        exclude: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        result: z
          .object({
            db_prefix: z.string().exactOptional(),
            store_name: z.string().exactOptional(),
            store_url: z.string().exactOptional(),
          })
          .exactOptional(),
        return_code: z.int().exactOptional(),
        return_message: z.string().exactOptional(),
      }),
    ),
  putCartConfigUpdateJson: oc
    .route({
      method: 'PUT',
      path: '/cart.config.update.json',
      tags: ['cart'],
      description: 'Use this API method to update custom data in client database.',
      deprecated: true,
      successDescription: 'successful operation',
    })
    .input(CartConfigUpdateSchema)
    .output(
      z.object({
        result: z.object({}).exactOptional(),
        return_code: z.int().exactOptional(),
        return_message: z.string().exactOptional(),
      }),
    ),
  postCartCouponAddJson: oc
    .route({
      method: 'POST',
      path: '/cart.coupon.add.json',
      tags: ['cart'],
      description: 'Create new coupon',
      successDescription: 'successful operation',
    })
    .input(CartCouponAddSchema)
    .output(
      z.object({
        result: z.object({ coupon_id: z.string().exactOptional() }).exactOptional(),
        return_code: z.int().exactOptional(),
        return_message: z.string().exactOptional(),
      }),
    ),
  postCartCouponConditionAddJson: oc
    .route({
      method: 'POST',
      path: '/cart.coupon.condition.add.json',
      tags: ['cart'],
      description: 'Create new coupon condition',
      successDescription: 'successful operation',
    })
    .input(
      z.object({
        store_id: z.string().exactOptional(),
        coupon_id: z.string(),
        target: z.string().default('coupon_prerequisite').exactOptional(),
        entity: z.enum(['order', 'order_shipping_address', 'product', 'customer']),
        key: z.enum([
          'total',
          'subtotal',
          'shipping_total',
          'total_quantity',
          'total_weight',
          'country',
          'product_id',
          'variant_id',
          'category_id',
          'customer_id',
          'item_price',
          'item_total_price',
          'item_quantity',
        ]),
        operator: z.enum(['==', '<', '<=', '>', '>=', 'ONE_OF']),
        value: z.string(),
      }),
    )
    .output(
      z.object({
        result: z.object({ status: z.boolean().exactOptional() }).exactOptional(),
        return_code: z.int().exactOptional(),
        return_message: z.string().exactOptional(),
      }),
    ),
  getCartCouponCountJson: oc
    .route({
      method: 'GET',
      path: '/cart.coupon.count.json',
      tags: ['cart'],
      description: 'Get cart coupons count.',
      successDescription: 'successful operation',
    })
    .input(
      z.object({
        store_id: z.string().exactOptional(),
        date_start_from: z.string().exactOptional(),
        date_start_to: z.string().exactOptional(),
        date_end_from: z.string().exactOptional(),
        date_end_to: z.string().exactOptional(),
        avail: z.stringbool().default(true).exactOptional(),
      }),
    )
    .output(
      z.object({
        result: z.object({ coupons_count: z.string().exactOptional() }).exactOptional(),
        return_code: z.int().exactOptional(),
        return_message: z.string().exactOptional(),
      }),
    ),
  deleteCartCouponDeleteJson: oc
    .route({
      method: 'DELETE',
      path: '/cart.coupon.delete.json',
      tags: ['cart'],
      description: 'Delete coupon',
      successDescription: 'successful operation',
    })
    .input(z.object({ id: z.string(), store_id: z.string().exactOptional() }))
    .output(
      z.object({
        result: z.object({ deleted: z.string().exactOptional() }).exactOptional(),
        return_code: z.int().exactOptional(),
        return_message: z.string().exactOptional(),
      }),
    ),
  getCartCouponListJson: oc
    .route({
      method: 'GET',
      path: '/cart.coupon.list.json',
      tags: ['cart'],
      description: 'Get cart coupon discounts.',
      successDescription: 'successful operation',
    })
    .input(
      z.object({
        page_cursor: z.string().exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(0)
          .exactOptional(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(10)
          .exactOptional(),
        coupons_ids: z.string().exactOptional(),
        store_id: z.string().exactOptional(),
        date_start_from: z.string().exactOptional(),
        date_start_to: z.string().exactOptional(),
        date_end_from: z.string().exactOptional(),
        date_end_to: z.string().exactOptional(),
        avail: z.stringbool().exactOptional(),
        lang_id: z.string().exactOptional(),
        params: z.string().default('id,code,name,description').exactOptional(),
        response_fields: z.string().exactOptional(),
        exclude: z.string().exactOptional(),
      }),
    )
    .output(ModelResponseCartCouponListSchema),
  postCartCreateJson: oc
    .route({
      method: 'POST',
      path: '/cart.create.json',
      tags: ['cart'],
      description: 'Add store to the account',
      deprecated: true,
      successDescription: 'successful operation',
    })
    .input(
      z.object({
        cart_id: z.enum([
          '3DCart',
          '3DCartApi',
          'AceShop',
          'AmazonSP',
          'Amazon',
          'AspDotNetStorefront',
          'BigcommerceApi',
          'Creloaded',
          'CommerceHQ',
          'Cscart',
          'Cubecart',
          'Demandware',
          'EBay',
          'Ecwid',
          'Etsy',
          'EtsyAPIv3',
          'Gambio',
          'Interspire',
          'JooCart',
          'Magento1212',
          'Magento2Api',
          'MijoShop',
          'Neto',
          'Opencart14',
          'LightSpeed',
          'Oscmax2',
          'Oscommerce22ms2',
          'Oxid',
          'Pinnacle',
          'Prestashop',
          'PrestashopApi',
          'SSPremium',
          'Shopify',
          'Squarespace',
          'Shopware',
          'ShopwareApi',
          'Tomatocart',
          'Ubercart',
          'Virtuemart',
          'Volusion',
          'WPecommerce',
          'Walmart',
          'WebAsyst',
          'Woocommerce',
          'WoocommerceApi',
          'Wix',
          'Xcart',
          'Xtcommerce',
          'XtcommerceVeyton',
          'Zencart137',
          'Hybris',
          'MercadoLibre',
          'Zid',
        ]),
        store_url: z.string(),
        bridge_url: z.string().exactOptional(),
        store_root: z.string().exactOptional(),
        store_key: z.string().exactOptional(),
        shared_secret: z.string().exactOptional(),
        validate_version: z.stringbool().default(false).exactOptional(),
        verify: z.stringbool().default(true).exactOptional(),
        db_tables_prefix: z.string().exactOptional(),
        ftp_host: z.string().exactOptional(),
        ftp_user: z.string().exactOptional(),
        ftp_password: z.string().exactOptional(),
        ftp_port: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        ftp_store_dir: z.string().exactOptional(),
        apiKey_3dcart: z.string().exactOptional(),
        AdminAccount: z.string().exactOptional(),
        ApiPath: z.string().exactOptional(),
        ApiKey: z.string().exactOptional(),
        client_id: z.string().exactOptional(),
        accessToken: z.string().exactOptional(),
        context: z.string().exactOptional(),
        access_token: z.string().exactOptional(),
        apiKey_shopify: z.string().exactOptional(),
        apiPassword: z.string().exactOptional(),
        accessToken_shopify: z.string().exactOptional(),
        apiKey: z.string().exactOptional(),
        apiUsername: z.string().exactOptional(),
        EncryptedPassword: z.string().exactOptional(),
        Login: z.string().exactOptional(),
        apiUser_adnsf: z.string().exactOptional(),
        apiPass: z.string().exactOptional(),
        accessKey_scelite: z.string().exactOptional(),
        apiKey_scelite: z.string().exactOptional(),
        apiSecretKey_scelite: z.string().exactOptional(),
        privateKey: z.string().exactOptional(),
        appToken: z.string().exactOptional(),
        etsy_keystring: z.string().exactOptional(),
        etsy_shared_secret: z.string().exactOptional(),
        tokenSecret: z.string().exactOptional(),
        etsy_client_id: z.string(),
        etsy_refresh_token: z.string(),
        ebay_client_id: z.string().exactOptional(),
        ebay_client_secret: z.string().exactOptional(),
        ebay_runame: z.string().exactOptional(),
        ebay_access_token: z.string().exactOptional(),
        ebay_refresh_token: z.string().exactOptional(),
        ebay_environment: z.string().default('production').exactOptional(),
        ebay_site_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(0)
          .exactOptional(),
        dw_client_id: z.string().exactOptional(),
        dw_api_pass: z.string().exactOptional(),
        demandware_user_name: z.string().exactOptional(),
        demandware_user_password: z.string().exactOptional(),
        store_id: z.string(),
        seller_id: z.string().exactOptional(),
        amazon_secret_key: z.string().exactOptional(),
        amazon_access_key_id: z.string().exactOptional(),
        marketplaces_ids: z.string().exactOptional(),
        environment: z.string().default('production').exactOptional(),
        hybris_client_id: z.string().exactOptional(),
        hybris_client_secret: z.string().exactOptional(),
        hybris_username: z.string().exactOptional(),
        hybris_password: z.string().exactOptional(),
        hybris_websites: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        walmart_client_id: z.string().exactOptional(),
        walmart_client_secret: z.string().exactOptional(),
        walmart_environment: z.string().default('production').exactOptional(),
        walmart_channel_type: z.string().exactOptional(),
        lightspeed_api_key: z.string().exactOptional(),
        lightspeed_api_secret: z.string().exactOptional(),
        shopware_access_key: z.string().exactOptional(),
        shopware_api_key: z.string().exactOptional(),
        shopware_api_secret: z.string().exactOptional(),
        commercehq_api_key: z.string().exactOptional(),
        commercehq_api_password: z.string().exactOptional(),
        '3dcart_private_key': z.string().exactOptional(),
        '3dcart_access_token': z.string().exactOptional(),
        wc_consumer_key: z.string().exactOptional(),
        wc_consumer_secret: z.string().exactOptional(),
        magento_consumer_key: z.string().exactOptional(),
        magento_consumer_secret: z.string().exactOptional(),
        magento_access_token: z.string().exactOptional(),
        magento_token_secret: z.string().exactOptional(),
        prestashop_webservice_key: z.string().exactOptional(),
        wix_app_id: z.string().exactOptional(),
        wix_app_secret_key: z.string().exactOptional(),
        wix_refresh_token: z.string().exactOptional(),
        mercado_libre_app_id: z.string().exactOptional(),
        mercado_libre_app_secret_key: z.string().exactOptional(),
        mercado_libre_refresh_token: z.string().exactOptional(),
        zid_client_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        zid_client_secret: z.string().exactOptional(),
        zid_access_token: z.string().exactOptional(),
        zid_authorization: z.string().exactOptional(),
        zid_refresh_token: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        result: z.object({ store_key: z.string().exactOptional() }).exactOptional(),
        return_code: z.int().exactOptional(),
        return_message: z.string().exactOptional(),
      }),
    ),
  deleteCartDeleteJson: oc
    .route({
      method: 'DELETE',
      path: '/cart.delete.json',
      tags: ['cart'],
      description: 'Remove store from API2Cart',
      successDescription: 'successful operation',
    })
    .input(z.object({ delete_bridge: z.stringbool().default(true).exactOptional() }))
    .output(
      z.object({
        result: z.object({ store: z.string().exactOptional() }).exactOptional(),
        return_code: z.int().exactOptional(),
        return_message: z.string().exactOptional(),
      }),
    ),
  getCartDisconnectJson: oc
    .route({
      method: 'GET',
      path: '/cart.disconnect.json',
      tags: ['cart'],
      description: 'Disconnect with the store and clear store session data.',
      deprecated: true,
      successDescription: 'successful operation',
    })
    .input(z.object({ delete_bridge: z.stringbool().default(false).exactOptional() }))
    .output(
      z.object({
        result: z.object({ connection: z.string().exactOptional() }).exactOptional(),
        return_code: z.int().exactOptional(),
        return_message: z.string().exactOptional(),
      }),
    ),
  postCartGiftcardAddJson: oc
    .route({
      method: 'POST',
      path: '/cart.giftcard.add.json',
      tags: ['cart'],
      description: 'Create new gift card',
      successDescription: 'successful operation',
    })
    .input(
      z.object({
        amount: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        ),
        code: z.string().exactOptional(),
        owner_email: z.string().exactOptional(),
        recipient_email: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        result: z
          .object({ code: z.string().exactOptional(), id: z.string().exactOptional() })
          .exactOptional(),
        return_code: z.int().exactOptional(),
        return_message: z.string().exactOptional(),
      }),
    ),
  getCartGiftcardCountJson: oc
    .route({
      method: 'GET',
      path: '/cart.giftcard.count.json',
      tags: ['cart'],
      description: 'Get gift cards count.',
      successDescription: 'successful operation',
    })
    .input(z.object({ store_id: z.string().exactOptional() }))
    .output(
      z.object({
        result: z.object({ gift_cards_count: z.string().exactOptional() }).exactOptional(),
        return_code: z.int().exactOptional(),
        return_message: z.string().exactOptional(),
      }),
    ),
  getCartGiftcardListJson: oc
    .route({
      method: 'GET',
      path: '/cart.giftcard.list.json',
      tags: ['cart'],
      description: 'Get gift cards list.',
      successDescription: 'successful operation',
    })
    .input(
      z.object({
        page_cursor: z.string().exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(0)
          .exactOptional(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(10)
          .exactOptional(),
        store_id: z.string().exactOptional(),
        params: z.string().default('id,code,name').exactOptional(),
        response_fields: z.string().exactOptional(),
        exclude: z.string().exactOptional(),
      }),
    )
    .output(ModelResponseCartGiftCardListSchema),
  getCartInfoJson: oc
    .route({
      method: 'GET',
      path: '/cart.info.json',
      tags: ['cart'],
      description: 'Get cart information',
      successDescription: 'successful operation',
    })
    .input(
      z.object({
        params: z.string().default('store_name,store_url,db_prefix').exactOptional(),
        response_fields: z.string().exactOptional(),
        exclude: z.string().exactOptional(),
        store_id: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        result: CartSchema.exactOptional(),
        return_code: z.int().exactOptional(),
        return_message: z.string().exactOptional(),
      }),
    ),
  getCartListJson: oc
    .route({
      method: 'GET',
      path: '/cart.list.json',
      tags: ['cart'],
      description: 'Get list of supported carts',
      deprecated: true,
      successDescription: 'successful operation',
    })
    .output(
      z.object({
        result: z
          .object({
            supported_carts: z
              .array(
                z.object({
                  cart_id: z.string().exactOptional(),
                  cart_name: z.string().exactOptional(),
                  cart_versions: z.string().exactOptional(),
                  params: z.array(z.string()).exactOptional(),
                }),
              )
              .exactOptional(),
          })
          .exactOptional(),
        return_code: z.int().exactOptional(),
        return_message: z.string().exactOptional(),
      }),
    ),
  getCartMetaDataListJson: oc
    .route({
      method: 'GET',
      path: '/cart.meta_data.list.json',
      tags: ['cart'],
      description: 'Get entity meta data',
      successDescription: 'successful operation',
    })
    .input(
      z.object({
        entity_id: z.string(),
        entity: z.string().default('product').exactOptional(),
        store_id: z.string().exactOptional(),
        key: z.string().exactOptional(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(10)
          .exactOptional(),
        page_cursor: z.string().exactOptional(),
        params: z.string().default('key,value').exactOptional(),
        response_fields: z.string().exactOptional(),
        exclude: z.string().exactOptional(),
      }),
    )
    .output(ModelResponseCartMetaDataListSchema),
  postCartMetaDataSetJson: oc
    .route({
      method: 'POST',
      path: '/cart.meta_data.set.json',
      tags: ['cart'],
      description: 'Set meta data for a specific entity',
      successDescription: 'successful operation',
    })
    .input(
      z.object({
        entity_id: z.string(),
        entity: z.string().default('product').exactOptional(),
        store_id: z.string().exactOptional(),
        key: z.string(),
        value: z.string(),
        namespace: z.string(),
      }),
    )
    .output(
      z.object({
        result: z.object({ id: z.string().exactOptional() }).exactOptional(),
        return_code: z.int().exactOptional(),
        return_message: z.string().exactOptional(),
      }),
    ),
  deleteCartMetaDataUnsetJson: oc
    .route({
      method: 'DELETE',
      path: '/cart.meta_data.unset.json',
      tags: ['cart'],
      description: 'Unset meta data for a specific entity',
      successDescription: 'successful operation',
    })
    .input(
      z.object({
        entity_id: z.string(),
        entity: z.string().default('product').exactOptional(),
        store_id: z.string().exactOptional(),
        key: z.string(),
        id: z.string(),
      }),
    )
    .output(
      z.object({
        result: z.object({ status: z.boolean().exactOptional() }).exactOptional(),
        return_code: z.int().exactOptional(),
        return_message: z.string().exactOptional(),
      }),
    ),
  getCartMethodsJson: oc
    .route({
      method: 'GET',
      path: '/cart.methods.json',
      tags: ['cart'],
      description: 'Get list of cart methods',
      successDescription: 'successful operation',
    })
    .output(
      z.object({
        result: z.object({ method: z.array(z.string()).exactOptional() }).exactOptional(),
        return_code: z.int().exactOptional(),
        return_message: z.string().exactOptional(),
      }),
    ),
  getCartPluginListJson: oc
    .route({
      method: 'GET',
      path: '/cart.plugin.list.json',
      tags: ['cart'],
      description: 'Get list of installed plugins',
      successDescription: 'successful operation',
    })
    .input(
      z.object({
        store_key: z.string().exactOptional(),
        store_id: z.string().exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(0)
          .exactOptional(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(10)
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        result: z
          .object({
            all_plugins: z.int().exactOptional(),
            plugins: z.array(PluginListSchema).exactOptional(),
          })
          .exactOptional(),
        return_code: z.int().exactOptional(),
        return_message: z.string().exactOptional(),
      }),
    ),
  postCartScriptAddJson: oc
    .route({
      method: 'POST',
      path: '/cart.script.add.json',
      tags: ['cart'],
      description: 'Add new script to the storefront',
      successDescription: 'successful operation',
    })
    .input(
      z.object({
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        html: z.string().exactOptional(),
        src: z.string().exactOptional(),
        load_method: z.string().exactOptional(),
        scope: z.string().default('storefront').exactOptional(),
        store_id: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        result: z.object({ script_id: z.string().exactOptional() }).exactOptional(),
        return_code: z.int().exactOptional(),
        return_message: z.string().exactOptional(),
      }),
    ),
  deleteCartScriptDeleteJson: oc
    .route({
      method: 'DELETE',
      path: '/cart.script.delete.json',
      tags: ['cart'],
      description: 'Remove script from the storefront',
      successDescription: 'successful operation',
    })
    .input(z.object({ id: z.string(), store_id: z.string().exactOptional() }))
    .output(
      z.object({
        result: z.object({ deleted: z.boolean().exactOptional() }).exactOptional(),
        return_code: z.int().exactOptional(),
        return_message: z.string().exactOptional(),
      }),
    ),
  getCartScriptListJson: oc
    .route({
      method: 'GET',
      path: '/cart.script.list.json',
      tags: ['cart'],
      description: 'Get scripts installed to the storefront',
      successDescription: 'successful operation',
    })
    .input(
      z.object({
        page_cursor: z.string().exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(0)
          .exactOptional(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(10)
          .exactOptional(),
        created_from: z.string().exactOptional(),
        created_to: z.string().exactOptional(),
        modified_from: z.string().exactOptional(),
        modified_to: z.string().exactOptional(),
        script_ids: z.string().exactOptional(),
        store_id: z.string().exactOptional(),
        params: z.string().default('id,name,description').exactOptional(),
        response_fields: z.string().exactOptional(),
        exclude: z.string().exactOptional(),
      }),
    )
    .output(ModelResponseCartScriptListSchema),
  getCartShippingZonesListJson: oc
    .route({
      method: 'GET',
      path: '/cart.shipping_zones.list.json',
      tags: ['cart'],
      description: 'Get list of shipping zones',
      successDescription: 'successful operation',
    })
    .input(
      z.object({
        store_id: z.string().exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(0)
          .exactOptional(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(10)
          .exactOptional(),
        params: z.string().default('id,name,enabled').exactOptional(),
        response_fields: z.string().exactOptional(),
        exclude: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        result: CartShippingZoneSchema.exactOptional(),
        return_code: z.int().exactOptional(),
        return_message: z.string().exactOptional(),
      }),
    ),
  getCartValidateJson: oc
    .route({
      method: 'GET',
      path: '/cart.validate.json',
      tags: ['cart'],
      description:
        'Check store availability, bridge connection for the downloadable carts, identify DB prefix, validate API accesses for API carts.',
      successDescription: 'successful operation',
    })
    .input(z.object({ validate_version: z.stringbool().default(false).exactOptional() }))
    .output(
      z.object({
        result: z.object({ status: z.string().exactOptional() }).exactOptional(),
        return_code: z.int().exactOptional(),
        return_message: z.string().exactOptional(),
      }),
    ),
  postCategoryAddJson: oc
    .route({
      method: 'POST',
      path: '/category.add.json',
      tags: ['category'],
      description: 'Add new category in store',
      successDescription: 'successful operation',
    })
    .input(
      z.object({
        name: z.string(),
        parent_id: z.string().exactOptional(),
        stores_ids: z.string().default('0').exactOptional(),
        store_id: z.string().exactOptional(),
        lang_id: z.string().exactOptional(),
        avail: z.stringbool().default(true).exactOptional(),
        sort_order: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(0)
          .exactOptional(),
        created_time: z.string().exactOptional(),
        modified_time: z.string().exactOptional(),
        description: z.string().exactOptional(),
        meta_title: z.string().exactOptional(),
        meta_description: z.string().exactOptional(),
        meta_keywords: z.string().exactOptional(),
        seo_url: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        result: z.object({ category_id: z.string().exactOptional() }).exactOptional(),
        return_code: z.int().exactOptional(),
        return_message: z.string().exactOptional(),
      }),
    ),
  postCategoryAssignJson: oc
    .route({
      method: 'POST',
      path: '/category.assign.json',
      tags: ['category'],
      description: 'Assign category to product',
      successDescription: 'successful operation',
    })
    .input(
      z.object({
        product_id: z.string(),
        category_id: z.string(),
        store_id: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        result: z.object({}).exactOptional(),
        return_code: z.int().exactOptional(),
        return_message: z.string().exactOptional(),
      }),
    ),
  getCategoryCountJson: oc
    .route({
      method: 'GET',
      path: '/category.count.json',
      tags: ['category'],
      description: 'Count categories in store.',
      successDescription: 'successful operation',
    })
    .input(
      z.object({
        parent_id: z.string().exactOptional(),
        store_id: z.string().exactOptional(),
        lang_id: z.string().exactOptional(),
        created_from: z.string().exactOptional(),
        created_to: z.string().exactOptional(),
        modified_from: z.string().exactOptional(),
        modified_to: z.string().exactOptional(),
        avail: z.stringbool().default(true).exactOptional(),
      }),
    )
    .output(
      z.object({
        result: z.object({ categories_count: z.int().exactOptional() }).exactOptional(),
        return_code: z.int().exactOptional(),
        return_message: z.string().exactOptional(),
      }),
    ),
  deleteCategoryDeleteJson: oc
    .route({
      method: 'DELETE',
      path: '/category.delete.json',
      tags: ['category'],
      description: 'Delete category in store',
      successDescription: 'successful operation',
    })
    .input(z.object({ id: z.string() }))
    .output(
      z.object({
        result: z.object({ deleted: z.boolean().exactOptional() }).exactOptional(),
        return_code: z.int().exactOptional(),
        return_message: z.string().exactOptional(),
      }),
    ),
  getCategoryFindJson: oc
    .route({
      method: 'GET',
      path: '/category.find.json',
      tags: ['category'],
      description: 'Search category in store. "Laptop" is specified here by default.',
      successDescription: 'successful operation',
    })
    .input(
      z.object({
        find_value: z.string(),
        find_where: z.string().default('name').exactOptional(),
        find_params: z.string().default('whole_words').exactOptional(),
        store_id: z.string().exactOptional(),
        lang_id: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        result: z
          .object({
            category: z
              .array(
                z.object({
                  description: z.string().exactOptional(),
                  id: z.string().exactOptional(),
                  name: z.string().exactOptional(),
                }),
              )
              .exactOptional(),
          })
          .exactOptional(),
        return_code: z.int().exactOptional(),
        return_message: z.string().exactOptional(),
      }),
    ),
  postCategoryImageAddJson: oc
    .route({
      method: 'POST',
      path: '/category.image.add.json',
      tags: ['category'],
      description: 'Add image to category',
      successDescription: 'successful operation',
    })
    .input(
      z.object({
        category_id: z.string(),
        image_name: z.string(),
        url: z.string(),
        label: z.string().exactOptional(),
        mime: z.string().exactOptional(),
        type: z.enum(['base', 'thumbnail']),
        position: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(0)
          .exactOptional(),
        store_id: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        result: z.object({ image_path: z.string().exactOptional() }).exactOptional(),
        return_code: z.int().exactOptional(),
        return_message: z.string().exactOptional(),
      }),
    ),
  deleteCategoryImageDeleteJson: oc
    .route({
      method: 'DELETE',
      path: '/category.image.delete.json',
      tags: ['category'],
      description: 'Delete image',
      successDescription: 'successful operation',
    })
    .input(
      z.object({
        category_id: z.string(),
        image_id: z.string(),
        store_id: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        result: z.object({ deleted: z.string().exactOptional() }).exactOptional(),
        return_code: z.int().exactOptional(),
        return_message: z.string().exactOptional(),
      }),
    ),
  getCategoryInfoJson: oc
    .route({
      method: 'GET',
      path: '/category.info.json',
      tags: ['category'],
      description: 'Get category info about category ID*** or specify other category ID.',
      successDescription: 'successful operation',
    })
    .input(
      z.object({
        id: z.string(),
        params: z.string().default('id,parent_id,name,description').exactOptional(),
        response_fields: z.string().exactOptional(),
        exclude: z.string().exactOptional(),
        store_id: z.string().exactOptional(),
        lang_id: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        result: CategorySchema.exactOptional(),
        return_code: z.int().exactOptional(),
        return_message: z.string().exactOptional(),
      }),
    ),
  getCategoryListJson: oc
    .route({
      method: 'GET',
      path: '/category.list.json',
      tags: ['category'],
      description: 'Get list of categories from store.',
      successDescription: 'successful operation',
    })
    .input(
      z.object({
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(0)
          .exactOptional(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(10)
          .exactOptional(),
        page_cursor: z.string().exactOptional(),
        parent_id: z.string().exactOptional(),
        params: z.string().default('id,parent_id,name,description').exactOptional(),
        response_fields: z.string().exactOptional(),
        exclude: z.string().exactOptional(),
        store_id: z.string().exactOptional(),
        lang_id: z.string().exactOptional(),
        created_from: z.string().exactOptional(),
        created_to: z.string().exactOptional(),
        modified_from: z.string().exactOptional(),
        modified_to: z.string().exactOptional(),
        avail: z.stringbool().default(true).exactOptional(),
      }),
    )
    .output(ModelResponseCategoryListSchema),
  postCategoryUnassignJson: oc
    .route({
      method: 'POST',
      path: '/category.unassign.json',
      tags: ['category'],
      description: 'Unassign category to product',
      successDescription: 'successful operation',
    })
    .input(
      z.object({
        category_id: z.string(),
        product_id: z.string(),
        store_id: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        result: z.object({}).exactOptional(),
        return_code: z.int().exactOptional(),
        return_message: z.string().exactOptional(),
      }),
    ),
  putCategoryUpdateJson: oc
    .route({
      method: 'PUT',
      path: '/category.update.json',
      tags: ['category'],
      description: 'Update category in store',
      successDescription: 'successful operation',
    })
    .input(
      z.object({
        id: z.string(),
        name: z.string().exactOptional(),
        parent_id: z.string().exactOptional(),
        stores_ids: z.string().default('0').exactOptional(),
        avail: z.stringbool().exactOptional(),
        sort_order: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        modified_time: z.string().exactOptional(),
        description: z.string().exactOptional(),
        meta_title: z.string().exactOptional(),
        meta_description: z.string().exactOptional(),
        meta_keywords: z.string().exactOptional(),
        seo_url: z.string().exactOptional(),
        lang_id: z.string().exactOptional(),
        store_id: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        result: z.object({ updated_items: z.int().exactOptional() }).exactOptional(),
        return_code: z.int().exactOptional(),
        return_message: z.string().exactOptional(),
      }),
    ),
  postCustomerAddJson: oc
    .route({
      method: 'POST',
      path: '/customer.add.json',
      tags: ['customer'],
      description: 'Add customer into store.',
      successDescription: 'successful operation',
    })
    .input(CustomerAddSchema)
    .output(
      z.object({
        result: z.object({ customer_id: z.string().exactOptional() }).exactOptional(),
        return_code: z.int().exactOptional(),
        return_message: z.string().exactOptional(),
      }),
    ),
  getCustomerAttributeListJson: oc
    .route({
      method: 'GET',
      path: '/customer.attribute.list.json',
      tags: ['customer'],
      description: 'Get attributes for specific customer',
      successDescription: 'successful operation',
    })
    .input(
      z.object({
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(10)
          .exactOptional(),
        page_cursor: z.string().exactOptional(),
        customer_id: z.string(),
        store_id: z.string().exactOptional(),
        lang_id: z.string().exactOptional(),
        params: z.string().default('force_all').exactOptional(),
        exclude: z.string().exactOptional(),
        response_fields: z.string().exactOptional(),
      }),
    )
    .output(ModelResponseCustomerAttributeListSchema),
  getCustomerCountJson: oc
    .route({
      method: 'GET',
      path: '/customer.count.json',
      tags: ['customer'],
      description: 'Get number of customers from store.',
      successDescription: 'successful operation',
    })
    .input(
      z.object({
        group_id: z.string().exactOptional(),
        created_from: z.string().exactOptional(),
        created_to: z.string().exactOptional(),
        modified_from: z.string().exactOptional(),
        modified_to: z.string().exactOptional(),
        store_id: z.string().exactOptional(),
        customer_list_id: z.string().exactOptional(),
        avail: z.stringbool().default(true).exactOptional(),
      }),
    )
    .output(
      z.object({
        result: z.object({ customers_count: z.int().exactOptional() }).exactOptional(),
        return_code: z.int().exactOptional(),
        return_message: z.string().exactOptional(),
      }),
    ),
  getCustomerFindJson: oc
    .route({
      method: 'GET',
      path: '/customer.find.json',
      tags: ['customer'],
      description: 'Find customers in store.',
      successDescription: 'successful operation',
    })
    .input(
      z.object({
        find_value: z.string(),
        find_where: z.string().default('email').exactOptional(),
        find_params: z.string().default('whole_words').exactOptional(),
        store_id: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        result: z
          .object({
            email: z.string().exactOptional(),
            first_name: z.string().exactOptional(),
            id: z.string().exactOptional(),
            last_name: z.string().exactOptional(),
          })
          .exactOptional(),
        return_code: z.int().exactOptional(),
        return_message: z.string().exactOptional(),
      }),
    ),
  postCustomerGroupAddJson: oc
    .route({
      method: 'POST',
      path: '/customer.group.add.json',
      tags: ['customer'],
      description: 'Create customer group.',
      successDescription: 'successful operation',
    })
    .input(
      z.object({
        name: z.string(),
        store_id: z.string().exactOptional(),
        stores_ids: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        result: z.object({}).exactOptional(),
        return_code: z.int().exactOptional(),
        return_message: z.string().exactOptional(),
      }),
    ),
  getCustomerGroupListJson: oc
    .route({
      method: 'GET',
      path: '/customer.group.list.json',
      tags: ['customer'],
      description: 'Get list of customers groups.',
      successDescription: 'successful operation',
    })
    .input(
      z.object({
        page_cursor: z.string().exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(0)
          .exactOptional(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(10)
          .exactOptional(),
        store_id: z.string().exactOptional(),
        lang_id: z.string().exactOptional(),
        group_ids: z.string().exactOptional(),
        params: z.string().default('id,name,additional_fields').exactOptional(),
        exclude: z.string().exactOptional(),
        response_fields: z.string().exactOptional(),
      }),
    )
    .output(ModelResponseCustomerGroupListSchema),
  getCustomerInfoJson: oc
    .route({
      method: 'GET',
      path: '/customer.info.json',
      tags: ['customer'],
      description: "Get customers' details from store.",
      successDescription: 'successful operation',
    })
    .input(
      z.object({
        id: z.string(),
        params: z.string().default('id,email,first_name,last_name').exactOptional(),
        response_fields: z.string().exactOptional(),
        exclude: z.string().exactOptional(),
        store_id: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        result: CustomerSchema.exactOptional(),
        return_code: z.int().exactOptional(),
        return_message: z.string().exactOptional(),
      }),
    ),
  getCustomerListJson: oc
    .route({
      method: 'GET',
      path: '/customer.list.json',
      tags: ['customer'],
      description: 'Get list of customers from store.',
      successDescription: 'successful operation',
    })
    .input(
      z.object({
        page_cursor: z.string().exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(0)
          .exactOptional(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(10)
          .exactOptional(),
        created_from: z.string().exactOptional(),
        created_to: z.string().exactOptional(),
        modified_from: z.string().exactOptional(),
        modified_to: z.string().exactOptional(),
        params: z.string().default('id,email,first_name,last_name').exactOptional(),
        response_fields: z.string().exactOptional(),
        exclude: z.string().exactOptional(),
        group_id: z.string().exactOptional(),
        store_id: z.string().exactOptional(),
        customer_list_id: z.string().exactOptional(),
        avail: z.stringbool().default(true).exactOptional(),
      }),
    )
    .output(ModelResponseCustomerListSchema),
  putCustomerUpdateJson: oc
    .route({
      method: 'PUT',
      path: '/customer.update.json',
      tags: ['customer'],
      description: 'Update information of customer in store.',
      successDescription: 'successful operation',
    })
    .input(
      z.object({
        id: z.string(),
        group_id: z.string().exactOptional(),
        group_ids: z.string().exactOptional(),
        first_name: z.string().exactOptional(),
        last_name: z.string().exactOptional(),
        news_letter_subscription: z.stringbool().exactOptional(),
        tags: z.string().exactOptional(),
        'address_book_id_{x}': z.string().exactOptional(),
        'address_book_first_name_{x}': z.string().exactOptional(),
        'address_book_last_name_{x}': z.string().exactOptional(),
        'address_book_company_{x}': z.string().exactOptional(),
        'address_book_phone_{x}': z.string().exactOptional(),
        'address_book_address1_{x}': z.string().exactOptional(),
        'address_book_address2_{x}': z.string().exactOptional(),
        'address_book_city_{x}': z.string().exactOptional(),
        'address_book_country_{x}': z.string().exactOptional(),
        'address_book_state_{x}': z.string().exactOptional(),
        'address_book_postcode_{x}': z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        result: z.object({ updated: z.string().exactOptional() }).exactOptional(),
        return_code: z.int().exactOptional(),
        return_message: z.string().exactOptional(),
      }),
    ),
  getOrderAbandonedListJson: oc
    .route({
      method: 'GET',
      path: '/order.abandoned.list.json',
      tags: ['order'],
      description: 'Get list of orders that were left by customers before completing the order.',
      successDescription: 'successful operation',
    })
    .input(
      z.object({
        customer_id: z.string().exactOptional(),
        customer_email: z.string().exactOptional(),
        created_to: z.string().exactOptional(),
        created_from: z.string().exactOptional(),
        modified_to: z.string().exactOptional(),
        modified_from: z.string().exactOptional(),
        skip_empty_email: z.stringbool().default(false).exactOptional(),
        store_id: z.string().exactOptional(),
        page_cursor: z.string().exactOptional(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(10)
          .exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(0)
          .exactOptional(),
        params: z.string().default('customer,totals,items').exactOptional(),
        response_fields: z.string().exactOptional(),
        exclude: z.string().exactOptional(),
      }),
    )
    .output(ModelResponseOrderAbandonedListSchema),
  postOrderAddJson: oc
    .route({
      method: 'POST',
      path: '/order.add.json',
      tags: ['order'],
      description: 'Add a new order to the cart.',
      successDescription: 'successful operation',
    })
    .input(OrderAddSchema)
    .output(
      z.object({
        result: z.object({ order_id: z.string().exactOptional() }).exactOptional(),
        return_code: z.int().exactOptional(),
        return_message: z.string().exactOptional(),
      }),
    ),
  getOrderCountJson: oc
    .route({
      method: 'GET',
      path: '/order.count.json',
      tags: ['order'],
      description: 'Count orders in store',
      successDescription: 'successful operation',
    })
    .input(
      z.object({
        customer_id: z.string().exactOptional(),
        customer_email: z.string().exactOptional(),
        order_status: z.string().exactOptional(),
        order_status_ids: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        created_to: z.string().exactOptional(),
        created_from: z.string().exactOptional(),
        modified_to: z.string().exactOptional(),
        modified_from: z.string().exactOptional(),
        store_id: z.string().exactOptional(),
        ids: z.string().exactOptional(),
        order_ids: z.string().exactOptional(),
        ebay_order_status: z.string().exactOptional(),
        financial_status: z.string().exactOptional(),
        fulfillment_status: z.string().exactOptional(),
        shipping_method: z.string().exactOptional(),
        delivery_method: z.string().exactOptional(),
        ship_node_type: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        result: z.object({ orders_count: z.int().exactOptional() }).exactOptional(),
        return_code: z.int().exactOptional(),
        return_message: z.string().exactOptional(),
      }),
    ),
  getOrderFinancialStatusListJson: oc
    .route({
      method: 'GET',
      path: '/order.financial_status.list.json',
      tags: ['order'],
      description: 'Retrieve list of financial statuses',
      successDescription: 'successful operation',
    })
    .output(
      z.object({
        result: z
          .object({
            order_financial_statuses: z
              .array(z.object({ id: z.string().exactOptional(), name: z.string().exactOptional() }))
              .exactOptional(),
          })
          .exactOptional(),
        return_code: z.int().exactOptional(),
        return_message: z.string().exactOptional(),
      }),
    ),
  getOrderFindJson: oc
    .route({
      method: 'GET',
      path: '/order.find.json',
      tags: ['order'],
      description:
        'This method is deprecated and won\'t be supported in the future. Please use "order.list" instead.',
      deprecated: true,
      successDescription: 'successful operation',
    })
    .input(
      z.object({
        customer_id: z.string().exactOptional(),
        customer_email: z.string().exactOptional(),
        order_status: z.string().exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(0)
          .exactOptional(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(10)
          .exactOptional(),
        params: z
          .string()
          .default('order_id,customer,totals,address,items,bundles,status')
          .exactOptional(),
        exclude: z.string().exactOptional(),
        created_to: z.string().exactOptional(),
        created_from: z.string().exactOptional(),
        modified_to: z.string().exactOptional(),
        modified_from: z.string().exactOptional(),
        financial_status: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        result: z.object({ order: z.array(OrderSchema).exactOptional() }).exactOptional(),
        return_code: z.int().exactOptional(),
        return_message: z.string().exactOptional(),
      }),
    ),
  getOrderFulfillmentStatusListJson: oc
    .route({
      method: 'GET',
      path: '/order.fulfillment_status.list.json',
      tags: ['order'],
      description: 'Retrieve list of fulfillment statuses',
      successDescription: 'successful operation',
    })
    .output(
      z.object({
        result: z
          .object({
            order_fulfillment_statuses: z
              .array(z.object({ id: z.string().exactOptional(), name: z.string().exactOptional() }))
              .exactOptional(),
          })
          .exactOptional(),
        return_code: z.int().exactOptional(),
        return_message: z.string().exactOptional(),
      }),
    ),
  getOrderInfoJson: oc
    .route({
      method: 'GET',
      path: '/order.info.json',
      tags: ['order'],
      description: 'Info about a specific order by ID',
      successDescription: 'successful operation',
    })
    .input(
      z.object({
        order_id: z.string().exactOptional(),
        id: z.string().exactOptional(),
        params: z
          .string()
          .default('order_id,customer,totals,address,items,bundles,status')
          .exactOptional(),
        response_fields: z.string().exactOptional(),
        exclude: z.string().exactOptional(),
        store_id: z.string().exactOptional(),
        enable_cache: z.stringbool().default(false).exactOptional(),
      }),
    )
    .output(
      z.object({
        result: OrderSchema.exactOptional(),
        return_code: z.int().exactOptional(),
        return_message: z.string().exactOptional(),
      }),
    ),
  getOrderListJson: oc
    .route({
      method: 'GET',
      path: '/order.list.json',
      tags: ['order'],
      description: 'Get list of orders from store.',
      successDescription: 'successful operation',
    })
    .input(
      z.object({
        customer_id: z.string().exactOptional(),
        customer_email: z.string().exactOptional(),
        phone: z.string().exactOptional(),
        order_status: z.string().exactOptional(),
        order_status_ids: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(0)
          .exactOptional(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(10)
          .exactOptional(),
        page_cursor: z.string().exactOptional(),
        sort_by: z.string().default('order_id').exactOptional(),
        sort_direction: z.string().default('asc').exactOptional(),
        params: z
          .string()
          .default('order_id,customer,totals,address,items,bundles,status')
          .exactOptional(),
        response_fields: z.string().exactOptional(),
        exclude: z.string().exactOptional(),
        created_to: z.string().exactOptional(),
        created_from: z.string().exactOptional(),
        modified_to: z.string().exactOptional(),
        modified_from: z.string().exactOptional(),
        store_id: z.string().exactOptional(),
        ids: z.string().exactOptional(),
        order_ids: z.string().exactOptional(),
        ebay_order_status: z.string().exactOptional(),
        basket_id: z.string().exactOptional(),
        financial_status: z.string().exactOptional(),
        fulfillment_status: z.string().exactOptional(),
        shipping_method: z.string().exactOptional(),
        skip_order_ids: z.string().exactOptional(),
        since_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        is_deleted: z.stringbool().exactOptional(),
        shipping_country_iso3: z.string().exactOptional(),
        enable_cache: z.stringbool().default(false).exactOptional(),
        delivery_method: z.string().exactOptional(),
        ship_node_type: z.string().exactOptional(),
        currency_id: z.string().exactOptional(),
      }),
    )
    .output(ModelResponseOrderListSchema),
  postOrderPreestimateShippingListJson: oc
    .route({
      method: 'POST',
      path: '/order.preestimate_shipping.list.json',
      tags: ['order'],
      description: 'Retrieve list of order preestimated shipping methods',
      successDescription: 'successful operation',
    })
    .input(OrderPreestimateShippingListSchema)
    .output(ModelResponseOrderPreestimateShippingListSchema),
  postOrderRefundAddJson: oc
    .route({
      method: 'POST',
      path: '/order.refund.add.json',
      tags: ['order'],
      description: 'Add a refund to the order.',
      successDescription: 'successful operation',
    })
    .input(OrderRefundAddSchema)
    .output(
      z.object({
        result: z.object({ refund_id: z.string().exactOptional() }).exactOptional(),
        return_code: z.int().exactOptional(),
        return_message: z.string().exactOptional(),
      }),
    ),
  postOrderShipmentAddJson: oc
    .route({
      method: 'POST',
      path: '/order.shipment.add.json',
      tags: ['order'],
      description: 'Add a shipment to the order.',
      successDescription: 'successful operation',
    })
    .input(OrderShipmentAddSchema)
    .output(
      z.object({
        result: z.object({ shipment_id: z.string().exactOptional() }).exactOptional(),
        return_code: z.int().exactOptional(),
        return_message: z.string().exactOptional(),
      }),
    ),
  deleteOrderShipmentDeleteJson: oc
    .route({
      method: 'DELETE',
      path: '/order.shipment.delete.json',
      tags: ['order'],
      description: "Delete order's shipment.",
      successDescription: 'successful operation',
    })
    .input(
      z.object({
        shipment_id: z.string(),
        order_id: z.string(),
        store_id: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        result: z.object({ status: z.int().exactOptional() }).exactOptional(),
        return_code: z.int().exactOptional(),
        return_message: z.string().exactOptional(),
      }),
    ),
  getOrderShipmentInfoJson: oc
    .route({
      method: 'GET',
      path: '/order.shipment.info.json',
      tags: ['order'],
      description: 'Get information of shipment.',
      successDescription: 'successful operation',
    })
    .input(
      z.object({
        id: z.string(),
        order_id: z.string(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(0)
          .exactOptional(),
        params: z.string().default('id,order_id,items,tracking_numbers').exactOptional(),
        response_fields: z.string().exactOptional(),
        exclude: z.string().exactOptional(),
        store_id: z.string().exactOptional(),
      }),
    )
    .output(ModelResponseOrderShipmentListSchema),
  getOrderShipmentListJson: oc
    .route({
      method: 'GET',
      path: '/order.shipment.list.json',
      tags: ['order'],
      description: 'Get list of shipments by orders.',
      successDescription: 'successful operation',
    })
    .input(
      z.object({
        order_id: z.string(),
        page_cursor: z.string().exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(0)
          .exactOptional(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(10)
          .exactOptional(),
        params: z.string().default('id,order_id,items,tracking_numbers').exactOptional(),
        response_fields: z.string().exactOptional(),
        exclude: z.string().exactOptional(),
        created_from: z.string().exactOptional(),
        created_to: z.string().exactOptional(),
        modified_from: z.string().exactOptional(),
        modified_to: z.string().exactOptional(),
        store_id: z.string().exactOptional(),
      }),
    )
    .output(ModelResponseOrderShipmentListSchema),
  postOrderShipmentTrackingAddJson: oc
    .route({
      method: 'POST',
      path: '/order.shipment.tracking.add.json',
      tags: ['order'],
      description: "Add order shipment's tracking info.",
      successDescription: 'successful operation',
    })
    .input(OrderShipmentTrackingAddSchema)
    .output(
      z.object({
        result: z.object({ tracking_id: z.string().exactOptional() }).exactOptional(),
        return_code: z.int().exactOptional(),
        return_message: z.string().exactOptional(),
      }),
    ),
  putOrderShipmentUpdateJson: oc
    .route({
      method: 'PUT',
      path: '/order.shipment.update.json',
      tags: ['order'],
      description: "Update order's shipment information.",
      successDescription: 'successful operation',
    })
    .input(OrderShipmentUpdateSchema)
    .output(
      z.object({
        result: z.object({ updated_items: z.int().exactOptional() }).exactOptional(),
        return_code: z.int().exactOptional(),
        return_message: z.string().exactOptional(),
      }),
    ),
  getOrderStatusListJson: oc
    .route({
      method: 'GET',
      path: '/order.status.list.json',
      tags: ['order'],
      description: 'Retrieve list of statuses',
      successDescription: 'successful operation',
    })
    .input(z.object({ store_id: z.string().exactOptional() }))
    .output(
      z.object({
        result: z
          .object({
            cart_order_statuses: z
              .array(z.object({ id: z.string().exactOptional(), name: z.string().exactOptional() }))
              .exactOptional(),
          })
          .exactOptional(),
        return_code: z.int().exactOptional(),
        return_message: z.string().exactOptional(),
      }),
    ),
  getOrderTransactionListJson: oc
    .route({
      method: 'GET',
      path: '/order.transaction.list.json',
      tags: ['order'],
      description: 'Retrieve list of order transaction',
      successDescription: 'successful operation',
    })
    .input(
      z.object({
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(10)
          .exactOptional(),
        order_ids: z.string(),
        store_id: z.string().exactOptional(),
        params: z.string().default('id,order_id,amount,description').exactOptional(),
        response_fields: z.string().exactOptional(),
        exclude: z.string().exactOptional(),
        page_cursor: z.string().exactOptional(),
      }),
    )
    .output(ModelResponseOrderTransactionListSchema),
  putOrderUpdateJson: oc
    .route({
      method: 'PUT',
      path: '/order.update.json',
      tags: ['order'],
      description: 'Update existing order.',
      successDescription: 'successful operation',
    })
    .input(
      z.object({
        order_id: z.string(),
        store_id: z.string().exactOptional(),
        order_status: z.string().exactOptional(),
        comment: z.string().exactOptional(),
        admin_comment: z.string().exactOptional(),
        admin_private_comment: z.string().exactOptional(),
        date_modified: z.string().exactOptional(),
        date_finished: z.string().exactOptional(),
        financial_status: z.string().exactOptional(),
        fulfillment_status: z.string().exactOptional(),
        order_payment_method: z.string().exactOptional(),
        send_notifications: z.stringbool().default(false).exactOptional(),
      }),
    )
    .output(
      z.object({
        result: z.object({ updated_items: z.int().exactOptional() }).exactOptional(),
        return_code: z.int().exactOptional(),
        return_message: z.string().exactOptional(),
      }),
    ),
  postProductAddJson: oc
    .route({
      method: 'POST',
      path: '/product.add.json',
      tags: ['product'],
      description: 'Add new product to store.',
      successDescription: 'successful operation',
    })
    .input(ProductAddSchema)
    .output(
      z.object({
        result: z.object({ product_id: z.string().exactOptional() }).exactOptional(),
        return_code: z.int().exactOptional(),
        return_message: z.string().exactOptional(),
      }),
    ),
  getProductAttributeListJson: oc
    .route({
      method: 'GET',
      path: '/product.attribute.list.json',
      tags: ['product'],
      description: 'Get list of attributes and values.',
      successDescription: 'successful operation',
    })
    .input(
      z.object({
        product_id: z.string(),
        attribute_id: z.string().exactOptional(),
        variant_id: z.string().exactOptional(),
        page_cursor: z.string().exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(0)
          .exactOptional(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(10)
          .exactOptional(),
        attribute_group_id: z.string().exactOptional(),
        set_name: z.string().exactOptional(),
        lang_id: z.string().exactOptional(),
        store_id: z.string().exactOptional(),
        sort_by: z.string().default('attribute_id').exactOptional(),
        sort_direction: z.string().default('asc').exactOptional(),
        params: z.string().default('attribute_id,name').exactOptional(),
        response_fields: z.string().exactOptional(),
        exclude: z.string().exactOptional(),
      }),
    )
    .output(ModelResponseProductAttributeListSchema),
  postProductAttributeValueSetJson: oc
    .route({
      method: 'POST',
      path: '/product.attribute.value.set.json',
      tags: ['product'],
      description: 'Set attribute value to product.',
      successDescription: 'successful operation',
    })
    .input(
      z.object({
        product_id: z.string(),
        attribute_id: z.string().exactOptional(),
        attribute_group_id: z.string().exactOptional(),
        attribute_name: z.string().exactOptional(),
        value: z.string().exactOptional(),
        value_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        lang_id: z.string().exactOptional(),
        store_id: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        result: z
          .object({
            attribute_id: z.string().exactOptional(),
            product_id: z.string().exactOptional(),
            value_id: z.string().exactOptional(),
          })
          .exactOptional(),
        return_code: z.int().exactOptional(),
        return_message: z.string().exactOptional(),
      }),
    ),
  postProductAttributeValueUnsetJson: oc
    .route({
      method: 'POST',
      path: '/product.attribute.value.unset.json',
      tags: ['product'],
      description: 'Removes attribute value for a product.',
      successDescription: 'successful operation',
    })
    .input(
      z.object({
        product_id: z.string(),
        attribute_id: z.string(),
        store_id: z.string().exactOptional(),
        include_default: z.stringbool().default(false).exactOptional(),
        reindex: z.stringbool().default(true).exactOptional(),
        clear_cache: z.stringbool().default(true).exactOptional(),
      }),
    )
    .output(
      z.object({
        result: z.object({ success: z.string().exactOptional() }).exactOptional(),
        return_code: z.int().exactOptional(),
        return_message: z.string().exactOptional(),
      }),
    ),
  getProductBrandListJson: oc
    .route({
      method: 'GET',
      path: '/product.brand.list.json',
      tags: ['product'],
      description: 'Get list of brands from your store.',
      successDescription: 'successful operation',
    })
    .input(
      z.object({
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(0)
          .exactOptional(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(10)
          .exactOptional(),
        params: z.string().default('id,name,short_description,active,url').exactOptional(),
        brand_ids: z.string().exactOptional(),
        exclude: z.string().exactOptional(),
        store_id: z.string().exactOptional(),
        lang_id: z.string().exactOptional(),
        created_from: z.string().exactOptional(),
        created_to: z.string().exactOptional(),
        modified_from: z.string().exactOptional(),
        modified_to: z.string().exactOptional(),
        response_fields: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        result: z.object({ product: z.array(BrandSchema).exactOptional() }).exactOptional(),
        return_code: z.int().exactOptional(),
        return_message: z.string().exactOptional(),
      }),
    ),
  getProductChildItemFindJson: oc
    .route({
      method: 'GET',
      path: '/product.child_item.find.json',
      tags: ['product'],
      description:
        'Search product child item (bundled item or configurable product variant) in store catalog.',
      successDescription: 'successful operation',
    })
    .input(
      z.object({
        find_value: z.string(),
        find_where: z.string().default('name').exactOptional(),
        find_params: z.string().default('whole_words').exactOptional(),
        store_id: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        result: z.object({ children: z.any().exactOptional() }).exactOptional(),
        return_code: z.int().exactOptional(),
        return_message: z.string().exactOptional(),
      }),
    ),
  getProductChildItemInfoJson: oc
    .route({
      method: 'GET',
      path: '/product.child_item.info.json',
      tags: ['product'],
      description: 'Get child for specific product.',
      successDescription: 'successful operation',
    })
    .input(
      z.object({
        params: z.string().default('force_all').exactOptional(),
        response_fields: z.string().exactOptional(),
        exclude: z.string().exactOptional(),
        product_id: z.string(),
        id: z.string(),
        store_id: z.string().exactOptional(),
        lang_id: z.string().exactOptional(),
        currency_id: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        result: ChildSchema.exactOptional(),
        return_code: z.int().exactOptional(),
        return_message: z.string().exactOptional(),
      }),
    ),
  getProductChildItemListJson: oc
    .route({
      method: 'GET',
      path: '/product.child_item.list.json',
      tags: ['product'],
      description: 'Get child items list of specific product(s).',
      successDescription: 'successful operation',
    })
    .input(
      z.object({
        page_cursor: z.string().exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(0)
          .exactOptional(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(10)
          .exactOptional(),
        params: z.string().default('force_all').exactOptional(),
        response_fields: z.string().exactOptional(),
        exclude: z.string().exactOptional(),
        created_from: z.string().exactOptional(),
        created_to: z.string().exactOptional(),
        modified_from: z.string().exactOptional(),
        modified_to: z.string().exactOptional(),
        product_id: z.string().exactOptional(),
        product_ids: z.string().exactOptional(),
        store_id: z.string().exactOptional(),
        lang_id: z.string().exactOptional(),
        currency_id: z.string().exactOptional(),
        avail_sale: z.stringbool().exactOptional(),
        report_request_id: z.string().exactOptional(),
        disable_report_cache: z.stringbool().default(false).exactOptional(),
      }),
    )
    .output(ModelResponseProductChildItemListSchema),
  getProductCountJson: oc
    .route({
      method: 'GET',
      path: '/product.count.json',
      tags: ['product'],
      description: 'Count products in store.',
      successDescription: 'successful operation',
    })
    .input(
      z.object({
        category_id: z.string().exactOptional(),
        created_from: z.string().exactOptional(),
        created_to: z.string().exactOptional(),
        modified_from: z.string().exactOptional(),
        modified_to: z.string().exactOptional(),
        avail_view: z.stringbool().exactOptional(),
        avail_sale: z.stringbool().exactOptional(),
        store_id: z.string().exactOptional(),
        lang_id: z.string().exactOptional(),
        product_ids: z.string().exactOptional(),
        report_request_id: z.string().exactOptional(),
        disable_report_cache: z.stringbool().default(false).exactOptional(),
        brand_name: z.string().exactOptional(),
        product_attributes: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        status: z.string().exactOptional(),
        type: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        result: z.object({ products_count: z.int().exactOptional() }).exactOptional(),
        return_code: z.int().exactOptional(),
        return_message: z.string().exactOptional(),
      }),
    ),
  postProductCurrencyAddJson: oc
    .route({
      method: 'POST',
      path: '/product.currency.add.json',
      tags: ['product'],
      description: 'Add currency and/or set default in store',
      successDescription: 'successful operation',
    })
    .input(
      z.object({
        iso3: z.string(),
        rate: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        ),
        name: z.string().exactOptional(),
        avail: z.stringbool().default(true).exactOptional(),
        symbol_left: z.string().exactOptional(),
        symbol_right: z.string().exactOptional(),
        default: z.stringbool().default(false).exactOptional(),
      }),
    )
    .output(
      z.object({
        result: z.object({ currency_id: z.string().exactOptional() }).exactOptional(),
        return_code: z.int().exactOptional(),
        return_message: z.string().exactOptional(),
      }),
    ),
  getProductCurrencyListJson: oc
    .route({
      method: 'GET',
      path: '/product.currency.list.json',
      tags: ['product'],
      description: 'Get list of currencies',
      successDescription: 'successful operation',
    })
    .input(
      z.object({
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(0)
          .exactOptional(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(10)
          .exactOptional(),
        params: z.string().default('name,iso3,default,avail').exactOptional(),
        page_cursor: z.string().exactOptional(),
        exclude: z.string().exactOptional(),
        response_fields: z.string().exactOptional(),
        default: z.stringbool().exactOptional(),
        avail: z.stringbool().exactOptional(),
      }),
    )
    .output(
      z.object({
        result: z.object({ currency: z.array(CurrencySchema).exactOptional() }).exactOptional(),
        return_code: z.int().exactOptional(),
        return_message: z.string().exactOptional(),
      }),
    ),
  deleteProductDeleteJson: oc
    .route({
      method: 'DELETE',
      path: '/product.delete.json',
      tags: ['product'],
      description: 'Product delete',
      successDescription: 'successful operation',
    })
    .input(z.object({ id: z.string() }))
    .output(
      z.object({
        result: z.object({ delete_items: z.int().exactOptional() }).exactOptional(),
        return_code: z.int().exactOptional(),
        return_message: z.string().exactOptional(),
      }),
    ),
  getProductFieldsJson: oc
    .route({
      method: 'GET',
      path: '/product.fields.json',
      tags: ['product'],
      description: 'Retrieve all available fields for product item in store.',
      successDescription: 'successful operation',
    })
    .output(
      z.object({
        result: z.object({}).exactOptional(),
        return_code: z.int().exactOptional(),
        return_message: z.string().exactOptional(),
      }),
    ),
  getProductFindJson: oc
    .route({
      method: 'GET',
      path: '/product.find.json',
      tags: ['product'],
      description: 'Search product in store catalog. "Apple" is specified here by default.',
      successDescription: 'successful operation',
    })
    .input(
      z.object({
        find_value: z.string(),
        find_where: z.string().default('name').exactOptional(),
        find_params: z.string().default('whole_words').exactOptional(),
        find_what: z.string().default('product').exactOptional(),
        lang_id: z.string().exactOptional(),
        store_id: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        result: z
          .object({
            product: z
              .array(
                z.object({
                  description: z.string().exactOptional(),
                  id: z.string().exactOptional(),
                  name: z.string().exactOptional(),
                  price: z.number().exactOptional(),
                }),
              )
              .exactOptional(),
          })
          .exactOptional(),
        return_code: z.int().exactOptional(),
        return_message: z.string().exactOptional(),
      }),
    ),
  postProductImageAddJson: oc
    .route({
      method: 'POST',
      path: '/product.image.add.json',
      tags: ['product'],
      description: 'Add image to product',
      successDescription: 'successful operation',
    })
    .input(ProductImageAddSchema)
    .output(
      z.object({
        result: z
          .object({ id: z.string().exactOptional(), image_path: z.string().exactOptional() })
          .exactOptional(),
        return_code: z.int().exactOptional(),
        return_message: z.string().exactOptional(),
      }),
    ),
  deleteProductImageDeleteJson: oc
    .route({
      method: 'DELETE',
      path: '/product.image.delete.json',
      tags: ['product'],
      description: 'Delete image',
      successDescription: 'successful operation',
    })
    .input(
      z.object({ product_id: z.string(), id: z.string(), store_id: z.string().exactOptional() }),
    )
    .output(
      z.object({
        result: z.object({ deleted: z.string().exactOptional() }).exactOptional(),
        return_code: z.int().exactOptional(),
        return_message: z.string().exactOptional(),
      }),
    ),
  putProductImageUpdateJson: oc
    .route({
      method: 'PUT',
      path: '/product.image.update.json',
      tags: ['product'],
      description: 'Update details of image',
      successDescription: 'successful operation',
    })
    .input(
      z.object({
        product_id: z.string(),
        image_name: z.string().exactOptional(),
        type: z.string().default('additional').exactOptional(),
        label: z.string().exactOptional(),
        position: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        id: z.string(),
        store_id: z.string().exactOptional(),
        lang_id: z.string().exactOptional(),
        hidden: z.stringbool().exactOptional(),
      }),
    )
    .output(
      z.object({
        result: z.object({ updated: z.string().exactOptional() }).exactOptional(),
        return_code: z.int().exactOptional(),
        return_message: z.string().exactOptional(),
      }),
    ),
  getProductInfoJson: oc
    .route({
      method: 'GET',
      path: '/product.info.json',
      tags: ['product'],
      description: 'Get product info about product ID *** or specify other product ID.',
      successDescription: 'successful operation',
    })
    .input(
      z.object({
        id: z.string(),
        params: z.string().default('id,name,description,price,categories_ids').exactOptional(),
        response_fields: z.string().exactOptional(),
        exclude: z.string().exactOptional(),
        store_id: z.string().exactOptional(),
        lang_id: z.string().exactOptional(),
        currency_id: z.string().exactOptional(),
        report_request_id: z.string().exactOptional(),
        disable_report_cache: z.stringbool().default(false).exactOptional(),
      }),
    )
    .output(
      z.object({
        result: ProductSchema.exactOptional(),
        return_code: z.int().exactOptional(),
        return_message: z.string().exactOptional(),
      }),
    ),
  getProductListJson: oc
    .route({
      method: 'GET',
      path: '/product.list.json',
      tags: ['product'],
      description: 'Get list of products from your store. Returns 10 products by default.',
      successDescription: 'successful operation',
    })
    .input(
      z.object({
        page_cursor: z.string().exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(0)
          .exactOptional(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(10)
          .exactOptional(),
        params: z.string().default('id,name,description,price,categories_ids').exactOptional(),
        response_fields: z.string().exactOptional(),
        exclude: z.string().exactOptional(),
        category_id: z.string().exactOptional(),
        created_from: z.string().exactOptional(),
        created_to: z.string().exactOptional(),
        modified_from: z.string().exactOptional(),
        modified_to: z.string().exactOptional(),
        avail_view: z.stringbool().exactOptional(),
        avail_sale: z.stringbool().exactOptional(),
        store_id: z.string().exactOptional(),
        lang_id: z.string().exactOptional(),
        currency_id: z.string().exactOptional(),
        product_ids: z.string().exactOptional(),
        since_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        report_request_id: z.string().exactOptional(),
        disable_report_cache: z.stringbool().default(false).exactOptional(),
        sort_by: z.string().default('id').exactOptional(),
        sort_direction: z.string().default('asc').exactOptional(),
        sku: z.string().exactOptional(),
        disable_cache: z.stringbool().default(false).exactOptional(),
        brand_name: z.string().exactOptional(),
        product_attributes: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        status: z.string().exactOptional(),
        type: z.string().exactOptional(),
      }),
    )
    .output(ModelResponseProductListSchema),
  postProductManufacturerAddJson: oc
    .route({
      method: 'POST',
      path: '/product.manufacturer.add.json',
      tags: ['product'],
      description: 'Add manufacturer to store and assign to product',
      successDescription: 'successful operation',
    })
    .input(z.object({ product_id: z.string(), manufacturer: z.string() }))
    .output(
      z.object({
        result: z.object({ manufacturer_id: z.string().exactOptional() }).exactOptional(),
        return_code: z.int().exactOptional(),
        return_message: z.string().exactOptional(),
      }),
    ),
  postProductOptionAddJson: oc
    .route({
      method: 'POST',
      path: '/product.option.add.json',
      tags: ['product'],
      description: 'Add product option from store.',
      successDescription: 'successful operation',
    })
    .input(
      z.object({
        name: z.string(),
        type: z.enum([
          'option_type_select',
          'option_type_text',
          'option_type_radio',
          'option_type_checkbox',
          'option_type_textarea',
          'option_type_readonly',
          'option_type_multiselect',
          'option_type_multicheckbox',
          'option_type_file',
          'option_type_date',
          'option_type_datetime',
          'option_type_time',
        ]),
        product_id: z.string().exactOptional(),
        default_option_value: z.string().exactOptional(),
        option_values: z.string().exactOptional(),
        description: z.string().exactOptional(),
        avail: z.stringbool().default(true).exactOptional(),
        sort_order: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(0)
          .exactOptional(),
        required: z.stringbool().default(false).exactOptional(),
        clear_cache: z.stringbool().default(true).exactOptional(),
      }),
    )
    .output(
      z.object({
        result: z
          .object({
            option_id: z.string().exactOptional(),
            product_option_id: z.string().exactOptional(),
          })
          .exactOptional(),
        return_code: z.int().exactOptional(),
        return_message: z.string().exactOptional(),
      }),
    ),
  postProductOptionAssignJson: oc
    .route({
      method: 'POST',
      path: '/product.option.assign.json',
      tags: ['product'],
      description: 'Assign option from product.',
      successDescription: 'successful operation',
    })
    .input(
      z.object({
        product_id: z.string(),
        option_id: z.string(),
        required: z.stringbool().default(false).exactOptional(),
        sort_order: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(0)
          .exactOptional(),
        option_values: z.string().exactOptional(),
        clear_cache: z.stringbool().default(true).exactOptional(),
      }),
    )
    .output(
      z.object({
        result: z.object({ product_option_id: z.string().exactOptional() }).exactOptional(),
        return_code: z.int().exactOptional(),
        return_message: z.string().exactOptional(),
      }),
    ),
  getProductOptionListJson: oc
    .route({
      method: 'GET',
      path: '/product.option.list.json',
      tags: ['product'],
      description: 'Get list of options.',
      successDescription: 'successful operation',
    })
    .input(
      z.object({
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(0)
          .exactOptional(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(10)
          .exactOptional(),
        params: z.string().default('id,name,description').exactOptional(),
        exclude: z.string().exactOptional(),
        response_fields: z.string().exactOptional(),
        product_id: z.string().exactOptional(),
        lang_id: z.string().exactOptional(),
        store_id: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        result: z.object({ option: z.array(ProductOptionSchema).exactOptional() }).exactOptional(),
        return_code: z.int().exactOptional(),
        return_message: z.string().exactOptional(),
      }),
    ),
  postProductOptionValueAddJson: oc
    .route({
      method: 'POST',
      path: '/product.option.value.add.json',
      tags: ['product'],
      description: 'Add product option item from option.',
      successDescription: 'successful operation',
    })
    .input(
      z.object({
        product_id: z.string(),
        option_id: z.string(),
        option_value: z.string(),
        sort_order: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(0)
          .exactOptional(),
        clear_cache: z.stringbool().default(true).exactOptional(),
      }),
    )
    .output(
      z.object({
        result: z.object({ option_value_id: z.string().exactOptional() }).exactOptional(),
        return_code: z.int().exactOptional(),
        return_message: z.string().exactOptional(),
      }),
    ),
  postProductOptionValueAssignJson: oc
    .route({
      method: 'POST',
      path: '/product.option.value.assign.json',
      tags: ['product'],
      description: 'Assign product option item from product.',
      successDescription: 'successful operation',
    })
    .input(
      z.object({
        product_option_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        option_value_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        clear_cache: z.stringbool().default(true).exactOptional(),
      }),
    )
    .output(
      z.object({
        result: z.object({ product_option_value_id: z.string().exactOptional() }).exactOptional(),
        return_code: z.int().exactOptional(),
        return_message: z.string().exactOptional(),
      }),
    ),
  putProductOptionValueUpdateJson: oc
    .route({
      method: 'PUT',
      path: '/product.option.value.update.json',
      tags: ['product'],
      description: 'Update product option item from option.',
      successDescription: 'successful operation',
    })
    .input(
      z.object({
        product_id: z.string(),
        option_id: z.string(),
        option_value_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        option_value: z.string(),
        price: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        quantity: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        clear_cache: z.stringbool().default(true).exactOptional(),
      }),
    )
    .output(
      z.object({
        result: z.object({ updated_items: z.int().exactOptional() }).exactOptional(),
        return_code: z.int().exactOptional(),
        return_message: z.string().exactOptional(),
      }),
    ),
  postProductPriceAddJson: oc
    .route({
      method: 'POST',
      path: '/product.price.add.json',
      tags: ['product'],
      description: 'Add some prices to the product.',
      successDescription: 'successful operation',
    })
    .input(ProductPriceAddSchema)
    .output(
      z.object({
        result: z.object({ status: z.string().exactOptional() }).exactOptional(),
        return_code: z.int().exactOptional(),
        return_message: z.string().exactOptional(),
      }),
    ),
  deleteProductPriceDeleteJson: oc
    .route({
      method: 'DELETE',
      path: '/product.price.delete.json',
      tags: ['product'],
      description: 'Delete some prices of the product',
      successDescription: 'successful operation',
    })
    .input(z.object({ product_id: z.string(), group_prices: z.string().exactOptional() }))
    .output(
      z.object({
        result: z.object({ deleted: z.string().exactOptional() }).exactOptional(),
        return_code: z.int().exactOptional(),
        return_message: z.string().exactOptional(),
      }),
    ),
  putProductPriceUpdateJson: oc
    .route({
      method: 'PUT',
      path: '/product.price.update.json',
      tags: ['product'],
      description: 'Update some prices of the product.',
      successDescription: 'successful operation',
    })
    .input(ProductPriceUpdateSchema)
    .output(
      z.object({
        result: z.object({ updated_items: z.int().exactOptional() }).exactOptional(),
        return_code: z.int().exactOptional(),
        return_message: z.string().exactOptional(),
      }),
    ),
  getProductReviewListJson: oc
    .route({
      method: 'GET',
      path: '/product.review.list.json',
      tags: ['product'],
      description: 'Get reviews of a specific product.',
      successDescription: 'successful operation',
    })
    .input(
      z.object({
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(0)
          .exactOptional(),
        page_cursor: z.string().exactOptional(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(10)
          .exactOptional(),
        product_id: z.string(),
        ids: z.string().exactOptional(),
        store_id: z.string().exactOptional(),
        status: z.string().exactOptional(),
        params: z
          .string()
          .default(
            'id,customer_id,email,message,status,product_id,nick_name,summary,rating,ratings,status,created_time',
          )
          .exactOptional(),
        exclude: z.string().exactOptional(),
        response_fields: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        result: z
          .object({
            reviews: z.array(ProductReviewSchema).exactOptional(),
            total_count: z.int().exactOptional(),
          })
          .exactOptional(),
        return_code: z.int().exactOptional(),
        return_message: z.string().exactOptional(),
      }),
    ),
  postProductStoreAssignJson: oc
    .route({
      method: 'POST',
      path: '/product.store.assign.json',
      tags: ['product'],
      description: 'Assign product to store',
      successDescription: 'successful operation',
    })
    .input(z.object({ product_id: z.string(), store_id: z.string() }))
    .output(
      z.object({
        result: z.object({ updated_items: z.int().exactOptional() }).exactOptional(),
        return_code: z.int().exactOptional(),
        return_message: z.string().exactOptional(),
      }),
    ),
  postProductTaxAddJson: oc
    .route({
      method: 'POST',
      path: '/product.tax.add.json',
      tags: ['product'],
      description: 'Add tax class and tax rate to store and assign to product.',
      successDescription: 'successful operation',
    })
    .input(ProductTaxAddSchema)
    .output(
      z.object({
        result: z.object({ tax_class_id: z.string().exactOptional() }).exactOptional(),
        return_code: z.int().exactOptional(),
        return_message: z.string().exactOptional(),
      }),
    ),
  putProductUpdateJson: oc
    .route({
      method: 'PUT',
      path: '/product.update.json',
      tags: ['product'],
      description: 'Update price and quantity for a specific product',
      successDescription: 'successful operation',
    })
    .input(
      z.object({
        id: z.string(),
        model: z.string().exactOptional(),
        old_price: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        price: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        special_price: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        sprice_create: z.string().exactOptional(),
        sprice_expire: z.string().exactOptional(),
        cost_price: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        retail_price: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        quantity: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        weight: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        increase_quantity: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        reduce_quantity: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        warehouse_id: z.string().exactOptional(),
        reserve_quantity: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        manage_stock: z.stringbool().exactOptional(),
        backorder_status: z.string().exactOptional(),
        name: z.string().exactOptional(),
        sku: z.string().exactOptional(),
        visible: z.string().exactOptional(),
        manufacturer: z.string().exactOptional(),
        manufacturer_id: z.string().exactOptional(),
        categories_ids: z.string().exactOptional(),
        description: z.string().exactOptional(),
        short_description: z.string().exactOptional(),
        meta_title: z.string().exactOptional(),
        meta_keywords: z.string().exactOptional(),
        meta_description: z.string().exactOptional(),
        store_id: z.string().exactOptional(),
        lang_id: z.string().exactOptional(),
        in_stock: z.stringbool().exactOptional(),
        status: z.string().exactOptional(),
        seo_url: z.string().exactOptional(),
        report_request_id: z.string().exactOptional(),
        disable_report_cache: z.stringbool().default(false).exactOptional(),
        reindex: z.stringbool().default(true).exactOptional(),
        tags: z.string().exactOptional(),
        clear_cache: z.stringbool().default(true).exactOptional(),
        gtin: z.string().exactOptional(),
        taxable: z.stringbool().default(true).exactOptional(),
        product_class: z.string().exactOptional(),
        height: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        length: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        width: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        harmonized_system_code: z.string().exactOptional(),
        country_of_origin: z.string().exactOptional(),
        search_keywords: z.string().exactOptional(),
        barcode: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        result: z.object({ updated_items: z.int().exactOptional() }).exactOptional(),
        return_code: z.int().exactOptional(),
        return_message: z.string().exactOptional(),
      }),
    ),
  postProductVariantAddJson: oc
    .route({
      method: 'POST',
      path: '/product.variant.add.json',
      tags: ['product'],
      description: 'Add variant to product.',
      successDescription: 'successful operation',
    })
    .input(ProductVariantAddSchema)
    .output(
      z.object({
        result: z.object({ product_variant_id: z.string().exactOptional() }).exactOptional(),
        return_code: z.int().exactOptional(),
        return_message: z.string().exactOptional(),
      }),
    ),
  getProductVariantCountJson: oc
    .route({
      method: 'GET',
      path: '/product.variant.count.json',
      tags: ['product'],
      description: 'Get count variants.',
      successDescription: 'successful operation',
    })
    .input(
      z.object({
        created_from: z.string().exactOptional(),
        created_to: z.string().exactOptional(),
        modified_from: z.string().exactOptional(),
        modified_to: z.string().exactOptional(),
        category_id: z.string().exactOptional(),
        product_id: z.string(),
        store_id: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        result: z.object({ variants_count: z.string().exactOptional() }).exactOptional(),
        return_code: z.int().exactOptional(),
        return_message: z.string().exactOptional(),
      }),
    ),
  deleteProductVariantDeleteJson: oc
    .route({
      method: 'DELETE',
      path: '/product.variant.delete.json',
      tags: ['product'],
      description: 'Delete variant.',
      successDescription: 'successful operation',
    })
    .input(z.object({ id: z.string(), product_id: z.string() }))
    .output(
      z.object({
        result: z.object({ deleted: z.string().exactOptional() }).exactOptional(),
        return_code: z.int().exactOptional(),
        return_message: z.string().exactOptional(),
      }),
    ),
  postProductVariantImageAddJson: oc
    .route({
      method: 'POST',
      path: '/product.variant.image.add.json',
      tags: ['product'],
      description: 'Add image to product',
      successDescription: 'successful operation',
    })
    .input(ProductVariantImageAddSchema)
    .output(
      z.object({
        result: z
          .object({ id: z.string().exactOptional(), image_path: z.string().exactOptional() })
          .exactOptional(),
        return_code: z.int().exactOptional(),
        return_message: z.string().exactOptional(),
      }),
    ),
  deleteProductVariantImageDeleteJson: oc
    .route({
      method: 'DELETE',
      path: '/product.variant.image.delete.json',
      tags: ['product'],
      description: 'Delete  image to product',
      successDescription: 'successful operation',
    })
    .input(
      z.object({
        product_id: z.string(),
        product_variant_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        id: z.string(),
        store_id: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        result: z.object({ deleted: z.string().exactOptional() }).exactOptional(),
        return_code: z.int().exactOptional(),
        return_message: z.string().exactOptional(),
      }),
    ),
  getProductVariantInfoJson: oc
    .route({
      method: 'GET',
      path: '/product.variant.info.json',
      tags: ['product'],
      description: 'Get variant info.',
      successDescription: 'successful operation',
    })
    .input(
      z.object({
        params: z.string().default('id,name,description,price').exactOptional(),
        exclude: z.string().exactOptional(),
        id: z.string(),
        store_id: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        result: ProductSchema.exactOptional(),
        return_code: z.int().exactOptional(),
        return_message: z.string().exactOptional(),
      }),
    ),
  getProductVariantListJson: oc
    .route({
      method: 'GET',
      path: '/product.variant.list.json',
      tags: ['product'],
      description: 'Get list variants.',
      successDescription: 'successful operation',
    })
    .input(
      z.object({
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(0)
          .exactOptional(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(10)
          .exactOptional(),
        params: z.string().default('id,name,description,price').exactOptional(),
        exclude: z.string().exactOptional(),
        created_from: z.string().exactOptional(),
        created_to: z.string().exactOptional(),
        modified_from: z.string().exactOptional(),
        modified_to: z.string().exactOptional(),
        category_id: z.string().exactOptional(),
        product_id: z.string().exactOptional(),
        store_id: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        result: z.object({ variant: z.array(ProductSchema).exactOptional() }).exactOptional(),
        return_code: z.int().exactOptional(),
        return_message: z.string().exactOptional(),
      }),
    ),
  postProductVariantPriceAddJson: oc
    .route({
      method: 'POST',
      path: '/product.variant.price.add.json',
      tags: ['product'],
      description: 'Add some prices to the product variant.',
      successDescription: 'successful operation',
    })
    .input(ProductVariantPriceAddSchema)
    .output(
      z.object({
        result: z.object({ status: z.string().exactOptional() }).exactOptional(),
        return_code: z.int().exactOptional(),
        return_message: z.string().exactOptional(),
      }),
    ),
  deleteProductVariantPriceDeleteJson: oc
    .route({
      method: 'DELETE',
      path: '/product.variant.price.delete.json',
      tags: ['product'],
      description: 'Delete some prices of the product variant.',
      successDescription: 'successful operation',
    })
    .input(z.object({ id: z.string(), group_prices: z.string().exactOptional() }))
    .output(
      z.object({
        result: z.object({ deleted: z.string().exactOptional() }).exactOptional(),
        return_code: z.int().exactOptional(),
        return_message: z.string().exactOptional(),
      }),
    ),
  putProductVariantPriceUpdateJson: oc
    .route({
      method: 'PUT',
      path: '/product.variant.price.update.json',
      tags: ['product'],
      description: 'Update some prices of the product variant.',
      successDescription: 'successful operation',
    })
    .input(ProductVariantPriceUpdateSchema)
    .output(
      z.object({
        result: z.object({ updated_items: z.int().exactOptional() }).exactOptional(),
        return_code: z.int().exactOptional(),
        return_message: z.string().exactOptional(),
      }),
    ),
  putProductVariantUpdateJson: oc
    .route({
      method: 'PUT',
      path: '/product.variant.update.json',
      tags: ['product'],
      description: 'Update variant.',
      successDescription: 'successful operation',
    })
    .input(
      z.object({
        store_id: z.string().exactOptional(),
        id: z.string(),
        product_id: z.string(),
        warehouse_id: z.string().exactOptional(),
        reserve_quantity: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        quantity: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        increase_quantity: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .default(0)
          .exactOptional(),
        reduce_quantity: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .default(0)
          .exactOptional(),
        price: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        special_price: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        retail_price: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        old_price: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        cost_price: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        sprice_create: z.string().exactOptional(),
        sprice_expire: z.string().exactOptional(),
        manage_stock: z.stringbool().exactOptional(),
        in_stock: z.stringbool().exactOptional(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        sku: z.string().exactOptional(),
        meta_title: z.string().exactOptional(),
        meta_description: z.string().exactOptional(),
        meta_keywords: z.string().exactOptional(),
        short_description: z.string().exactOptional(),
        visible: z.string().exactOptional(),
        status: z.string().exactOptional(),
        backorder_status: z.string().exactOptional(),
        weight: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .default(0)
          .exactOptional(),
        barcode: z.string().exactOptional(),
        reindex: z.stringbool().default(true).exactOptional(),
        taxable: z.stringbool().default(true).exactOptional(),
        options: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        harmonized_system_code: z.string().exactOptional(),
        country_of_origin: z.string().exactOptional(),
        width: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        height: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        length: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        gtin: z.string().exactOptional(),
        clear_cache: z.stringbool().default(true).exactOptional(),
        lang_id: z.string().exactOptional(),
        model: z.string().exactOptional(),
        available_for_sale: z.stringbool().default(true).exactOptional(),
      }),
    )
    .output(
      z.object({
        result: z.object({ updated_items: z.int().exactOptional() }).exactOptional(),
        return_code: z.int().exactOptional(),
        return_message: z.string().exactOptional(),
      }),
    ),
  getSubscriberListJson: oc
    .route({
      method: 'GET',
      path: '/subscriber.list.json',
      tags: ['subscriber'],
      description: 'Get subscribers list',
      successDescription: 'successful operation',
    })
    .input(
      z.object({
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(0)
          .exactOptional(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(10)
          .exactOptional(),
        subscribed: z.stringbool().exactOptional(),
        store_id: z.string().exactOptional(),
        email: z.string().exactOptional(),
        params: z.string().default('force_all').exactOptional(),
        exclude: z.string().exactOptional(),
        created_from: z.string().exactOptional(),
        created_to: z.string().exactOptional(),
        modified_from: z.string().exactOptional(),
        modified_to: z.string().exactOptional(),
        page_cursor: z.string().exactOptional(),
        response_fields: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        result: z
          .object({
            subscribers: z.array(SubscriberSchema).exactOptional(),
            total_count: z.int().exactOptional(),
          })
          .exactOptional(),
        return_code: z.int().exactOptional(),
        return_message: z.string().exactOptional(),
      }),
    ),
  getTaxClassInfoJson: oc
    .route({
      method: 'GET',
      path: '/tax.class.info.json',
      tags: ['tax'],
      description: 'Get info about tax',
      successDescription: 'successful operation',
    })
    .input(
      z.object({
        tax_class_id: z.string(),
        store_id: z.string().exactOptional(),
        lang_id: z.string().exactOptional(),
        params: z.string().default('tax_class_id,name,avail').exactOptional(),
        response_fields: z.string().exactOptional(),
        exclude: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        result: TaxClassSchema.exactOptional(),
        return_code: z.int().exactOptional(),
        return_message: z.string().exactOptional(),
      }),
    ),
  getWebhookCountJson: oc
    .route({
      method: 'GET',
      path: '/webhook.count.json',
      tags: ['webhook'],
      description: 'Count registered webhooks on the store.',
      successDescription: 'successful operation',
    })
    .input(
      z.object({
        entity: z.string().exactOptional(),
        action: z.string().exactOptional(),
        active: z.stringbool().exactOptional(),
      }),
    )
    .output(
      z.object({
        result: z.object({ webhook_count: z.int().exactOptional() }).exactOptional(),
        return_code: z.int().exactOptional(),
        return_message: z.string().exactOptional(),
      }),
    ),
  postWebhookCreateJson: oc
    .route({
      method: 'POST',
      path: '/webhook.create.json',
      tags: ['webhook'],
      description: 'Create webhook on the store and subscribe to it.',
      successDescription: 'successful operation',
    })
    .input(
      z.object({
        entity: z.string(),
        action: z.string(),
        callback: z.string().exactOptional(),
        label: z.string().exactOptional(),
        fields: z.string().default('force_all').exactOptional(),
        active: z.stringbool().default(true).exactOptional(),
        store_id: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        result: z.object({ id: z.string().exactOptional() }).exactOptional(),
        return_code: z.int().exactOptional(),
        return_message: z.string().exactOptional(),
      }),
    ),
  deleteWebhookDeleteJson: oc
    .route({
      method: 'DELETE',
      path: '/webhook.delete.json',
      tags: ['webhook'],
      description: 'Delete registered webhook on the store.',
      successDescription: 'successful operation',
    })
    .input(z.object({ id: z.string() }))
    .output(
      z.object({
        result: z.object({ deleted: z.string().exactOptional() }).exactOptional(),
        return_code: z.int().exactOptional(),
        return_message: z.string().exactOptional(),
      }),
    ),
  getWebhookEventsJson: oc
    .route({
      method: 'GET',
      path: '/webhook.events.json',
      tags: ['webhook'],
      description: 'List all Webhooks that are available on this store.',
      successDescription: 'successful operation',
    })
    .output(
      z.object({
        result: z
          .object({
            events: z
              .array(
                z.object({
                  action: z.string().exactOptional(),
                  entity: z.string().exactOptional(),
                  webhook_name: z.string().exactOptional(),
                }),
              )
              .exactOptional(),
          })
          .exactOptional(),
        return_code: z.int().exactOptional(),
        return_message: z.string().exactOptional(),
      }),
    ),
  getWebhookListJson: oc
    .route({
      method: 'GET',
      path: '/webhook.list.json',
      tags: ['webhook'],
      description: 'List registered webhook on the store.',
      successDescription: 'successful operation',
    })
    .input(
      z.object({
        params: z.string().default('id,entity,action,callback').exactOptional(),
        start: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(0)
          .exactOptional(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(10)
          .exactOptional(),
        entity: z.string().exactOptional(),
        action: z.string().exactOptional(),
        active: z.stringbool().exactOptional(),
        ids: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        result: z.object({ webhook: z.array(WebhookSchema).exactOptional() }).exactOptional(),
        return_code: z.int().exactOptional(),
        return_message: z.string().exactOptional(),
      }),
    ),
  putWebhookUpdateJson: oc
    .route({
      method: 'PUT',
      path: '/webhook.update.json',
      tags: ['webhook'],
      description: 'Update Webhooks parameters.',
      successDescription: 'successful operation',
    })
    .input(
      z.object({
        id: z.string(),
        callback: z.string().exactOptional(),
        label: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        active: z.stringbool().exactOptional(),
      }),
    )
    .output(
      z.object({
        result: z.object({ updated: z.string().exactOptional() }).exactOptional(),
        return_code: z.int().exactOptional(),
        return_message: z.string().exactOptional(),
      }),
    ),
}
