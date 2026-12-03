import { oc } from '@orpc/contract'
import { type } from 'arktype'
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
      type({
        'result?': type({ 'store_key?': 'string' }),
        'return_code?': 'number.integer',
        'return_message?': 'string',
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
      type({
        'params?': type('string'),
        'exclude?': type('string'),
        'request_from_date?': type('string'),
        'request_to_date?': type('string'),
        'store_url?': type('string'),
        'store_key?': type('string'),
      }),
    )
    .output(
      type({
        'result?': type({
          'carts?': type(
            type({
              'cart_id?': 'string',
              'id?': 'string',
              'store_key?': 'string',
              'total_calls?': 'string',
              'url?': 'string',
            }),
          ).array(),
          'carts_count?': 'number.integer',
        }),
        'return_code?': 'number.integer',
        'return_message?': 'string',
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
      type({
        'new_store_key?': type('string'),
        'bridge_url?': type('string'),
        'store_root?': type('string'),
        'db_tables_prefix?': type('string'),
        '3dcart_private_key?': type('string'),
        '3dcart_access_token?': type('string'),
        '3dcartapi_api_key?': type('string'),
        'amazon_sp_client_id?': type('string'),
        'amazon_sp_client_secret?': type('string'),
        'amazon_sp_aws_user_key_id?': type('string'),
        'amazon_sp_aws_user_secret?': type('string'),
        'amazon_sp_aws_region?': type('string'),
        'amazon_sp_aws_role_arn?': type('string'),
        'amazon_sp_refresh_token?': type('string'),
        'amazon_sp_api_environment?': type('string'),
        'amazon_access_token?': type('string'),
        'amazon_seller_id?': type('string'),
        'amazon_marketplaces_ids?': type('string'),
        'amazon_secret_key?': type('string'),
        'amazon_access_key_id?': type('string'),
        'aspdotnetstorefront_api_user?': type('string'),
        'aspdotnetstorefront_api_pass?': type('string'),
        'bigcommerceapi_admin_account?': type('string'),
        'bigcommerceapi_api_path?': type('string'),
        'bigcommerceapi_api_key?': type('string'),
        'bigcommerceapi_client_id?': type('string'),
        'bigcommerceapi_access_token?': type('string'),
        'bigcommerceapi_context?': type('string'),
        'demandware_client_id?': type('string'),
        'demandware_api_password?': type('string'),
        'demandware_user_name?': type('string'),
        'demandware_user_password?': type('string'),
        'ebay_client_id?': type('string'),
        'ebay_client_secret?': type('string'),
        'ebay_runame?': type('string'),
        'ebay_access_token?': type('string'),
        'ebay_refresh_token?': type('string'),
        'ebay_environment?': type('string'),
        'ebay_site_id?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'ecwid_acess_token?': type('string'),
        'ecwid_store_id?': type('string'),
        'etsy_keystring?': type('string'),
        'etsy_shared_secret?': type('string'),
        'etsy_access_token?': type('string'),
        'etsy_token_secret?': type('string'),
        'etsy_client_id?': type('string'),
        'etsy_refresh_token?': type('string'),
        'neto_api_key?': type('string'),
        'neto_api_username?': type('string'),
        'shopify_api_key?': type('string'),
        'shopify_api_password?': type('string'),
        'shopify_shared_secret?': type('string'),
        'shopify_access_token?': type('string'),
        'shopware_access_key?': type('string'),
        'shopware_api_key?': type('string'),
        'shopware_api_secret?': type('string'),
        'volusion_login?': type('string'),
        'volusion_password?': type('string'),
        'walmart_client_id?': type('string'),
        'walmart_client_secret?': type('string'),
        'walmart_environment?': type('string'),
        'walmart_channel_type?': type('string'),
        'squarespace_api_key?': type('string'),
        'hybris_client_id?': type('string'),
        'hybris_client_secret?': type('string'),
        'hybris_username?': type('string'),
        'hybris_password?': type('string'),
        'hybris_websites?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        ),
        'lightspeed_api_key?': type('string'),
        'lightspeed_api_secret?': type('string'),
        'commercehq_api_key?': type('string'),
        'commercehq_api_password?': type('string'),
        'wc_consumer_key?': type('string'),
        'wc_consumer_secret?': type('string'),
        'magento_consumer_key?': type('string'),
        'magento_consumer_secret?': type('string'),
        'magento_access_token?': type('string'),
        'magento_token_secret?': type('string'),
        'prestashop_webservice_key?': type('string'),
        'wix_app_id?': type('string'),
        'wix_app_secret_key?': type('string'),
        'wix_refresh_token?': type('string'),
        'mercado_libre_app_id?': type('string'),
        'mercado_libre_app_secret_key?': type('string'),
        'mercado_libre_refresh_token?': type('string'),
        'zid_client_id?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'zid_client_secret?': type('string'),
        'zid_access_token?': type('string'),
        'zid_authorization?': type('string'),
        'zid_refresh_token?': type('string'),
      }),
    )
    .output(
      type({
        'result?': type({ 'updated_items?': 'number.integer' }),
        'return_code?': 'number.integer',
        'return_message?': 'string',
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
      type({
        'count?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'start?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'ids?': type('string'),
      }),
    )
    .output(
      type({
        'result?': type({
          'all_failed_webhook?': 'string',
          'webhook?': type(
            type({
              'entity_id?': 'string',
              'time?': A2CDateTimeSchema,
              'webhook_id?': 'number.integer',
            }),
          ).array(),
        }),
        'return_code?': 'number.integer',
        'return_message?': 'string',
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
      type({
        'result?': type({
          'supported_platforms?': type(
            type({
              'cart_id?': 'string',
              'cart_method?': 'string',
              'cart_name?': 'string',
              'cart_versions?': 'string',
              'params?': type({
                'additional?': type(type({ 'description?': 'string', 'name?': 'string' })).array(),
                'required?': type(
                  type(type({ 'description?': 'string', 'name?': 'string' })).array(),
                ).array(),
              }),
            }),
          ).array(),
        }),
        'return_code?': 'number.integer',
        'return_message?': 'string',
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
      type({
        type: type("'text' | 'select' | 'textarea' | 'date' | 'price' | 'multiselect' | 'boolean'"),
        'code?': type('string'),
        name: type('string'),
        'store_id?': type('string'),
        'lang_id?': type('string'),
        'visible?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'required?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'position?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'attribute_group_id?': type('string'),
        'is_global?': type('string'),
        'is_searchable?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'is_filterable?': type('string'),
        'is_comparable?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'is_html_allowed_on_front?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'is_filterable_in_search?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'is_configurable?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'is_visible_in_advanced_search?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'is_used_for_promo_rules?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'used_in_product_listing?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'used_for_sort_by?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'apply_to?': type('string'),
      }),
    )
    .output(
      type({
        'result?': type({ 'id?': 'string' }),
        'return_code?': 'number.integer',
        'return_message?': 'string',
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
      type({ id: type('string'), group_id: type('string'), 'attribute_set_id?': type('string') }),
    )
    .output(
      type({
        'result?': type({ 'assigned?': 'string' }),
        'return_code?': 'number.integer',
        'return_message?': 'string',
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
      type({ id: type('string'), 'group_id?': type('string'), attribute_set_id: type('string') }),
    )
    .output(
      type({
        'result?': type({ 'assigned?': 'string' }),
        'return_code?': 'number.integer',
        'return_message?': 'string',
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
      type({
        'start?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'count?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'params?': type('string'),
        'exclude?': type('string'),
        'response_fields?': type('string'),
      }),
    )
    .output(
      type({
        'result?': type(StoreAttributeGroupSchema).array(),
        'return_code?': 'number.integer',
        'return_message?': 'string',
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
      type({
        'type?': type('string'),
        'store_id?': type('string'),
        'lang_id?': type('string'),
        'visible?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'required?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'system?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(
      type({
        'result?': type({ 'attributes_count?': 'number.integer' }),
        'return_code?': 'number.integer',
        'return_message?': 'string',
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
    .input(type({ 'store_id?': type('string'), id: type('string') }))
    .output(
      type({
        'result?': type({ 'deleted?': 'string' }),
        'return_code?': 'number.integer',
        'return_message?': 'string',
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
      type({
        'start?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'count?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'lang_id?': type('string'),
        'params?': type('string'),
        'exclude?': type('string'),
        'response_fields?': type('string'),
        'attribute_set_id?': type('string'),
      }),
    )
    .output(
      type({
        'result?': type(StoreAttributeGroupSchema).array(),
        'return_code?': 'number.integer',
        'return_message?': 'string',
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
      type({
        id: type('string'),
        'store_id?': type('string'),
        'lang_id?': type('string'),
        'params?': type('string'),
        'exclude?': type('string'),
        'response_fields?': type('string'),
      }),
    )
    .output(
      type({
        'result?': StoreAttributeSchema,
        'return_code?': 'number.integer',
        'return_message?': 'string',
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
      type({
        'start?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'count?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'type?': type('string'),
        'attribute_ids?': type('string'),
        'store_id?': type('string'),
        'lang_id?': type('string'),
        'params?': type('string'),
        'exclude?': type('string'),
        'response_fields?': type('string'),
        'visible?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'required?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'system?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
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
      type({
        'result?': type({ 'attribute_type?': 'string[]' }),
        'return_code?': 'number.integer',
        'return_message?': 'string',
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
    .input(type({ id: type('string'), group_id: type('string') }))
    .output(
      type({
        'result?': type({ 'unassigned?': 'string' }),
        'return_code?': 'number.integer',
        'return_message?': 'string',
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
    .input(type({ id: type('string'), attribute_set_id: type('string') }))
    .output(
      type({
        'result?': type({ 'unassigned?': 'string' }),
        'return_code?': 'number.integer',
        'return_message?': 'string',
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
      type({
        id: type('string'),
        name: type('string'),
        'store_id?': type('string'),
        'lang_id?': type('string'),
      }),
    )
    .output(
      type({
        'result?': type({ 'updated?': 'boolean' }),
        'return_code?': 'number.integer',
        'return_message?': 'string',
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
      type({
        id: type('string'),
        'store_id?': type('string'),
        'params?': type('string'),
        'exclude?': type('string'),
        'response_fields?': type('string'),
      }),
    )
    .output(
      type({
        'result?': BasketSchema,
        'return_code?': 'number.integer',
        'return_message?': 'string',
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
      type({
        customer_id: type('string'),
        product_id: type('string'),
        'variant_id?': type('string'),
        'quantity?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'store_id?': type('string'),
      }),
    )
    .output(
      type({
        'result?': type({ 'added?': 'boolean' }),
        'return_code?': 'number.integer',
        'return_message?': 'string',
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
    .input(type({ 'store_id?': type('string'), name: type('string'), callback: type('string') }))
    .output(
      type({
        'result?': type({ 'id?': 'number.integer' }),
        'return_code?': 'number.integer',
        'return_message?': 'string',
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
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(
      type({
        'result?': type({ 'status?': 'boolean' }),
        'return_code?': 'number.integer',
        'return_message?': 'string',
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
      type({
        'store_id?': type('string'),
        'start?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'count?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(
      type({
        'result?': type({
          'live_shipping_services?': type(BasketLiveShippingServiceSchema).array(),
        }),
        'return_code?': 'number.integer',
        'return_message?': 'string',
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
      type({
        'result?': type({ 'deleted?': 'boolean' }),
        'return_code?': 'number.integer',
        'return_message?': 'string',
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
    .input(
      type({
        'whitelabel?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
  postBridgeUpdateJson: oc
    .route({
      method: 'POST',
      path: '/bridge.update.json',
      tags: ['bridge'],
      description: 'Update bridge in the store.',
      successDescription: 'successful operation',
    })
    .output(
      type({
        'result?': type({ 'updated?': 'boolean' }),
        'return_code?': 'number.integer',
        'return_message?': 'string',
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
      type({
        'result?': type({ 'bridge?': 'string', 'store_key?': 'string' }),
        'return_code?': 'number.integer',
        'return_message?': 'string',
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
      type({
        'result?': type({ 'catalog_price_rules_count?': 'string' }),
        'return_code?': 'number.integer',
        'return_message?': 'string',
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
      type({
        'page_cursor?': type('string'),
        'start?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'count?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'ids?': type('string'),
        'params?': type('string'),
        'response_fields?': type('string'),
        'exclude?': type('string'),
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
    .input(type({ cache_type: type('string') }))
    .output(
      type({
        'result?': type({ 'cache_cleared?': 'string' }),
        'return_code?': 'number.integer',
        'return_message?': 'string',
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
    .input(type({ 'params?': type('string'), 'exclude?': type('string') }))
    .output(
      type({
        'result?': type({
          'db_prefix?': 'string',
          'store_name?': 'string',
          'store_url?': 'string',
        }),
        'return_code?': 'number.integer',
        'return_message?': 'string',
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
      type({ 'result?': type({}), 'return_code?': 'number.integer', 'return_message?': 'string' }),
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
      type({
        'result?': type({ 'coupon_id?': 'string' }),
        'return_code?': 'number.integer',
        'return_message?': 'string',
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
      type({
        'store_id?': type('string'),
        coupon_id: type('string'),
        'target?': type('string'),
        entity: type("'order' | 'order_shipping_address' | 'product' | 'customer'"),
        key: type(
          "'total' | 'subtotal' | 'shipping_total' | 'total_quantity' | 'total_weight' | 'country' | 'product_id' | 'variant_id' | 'category_id' | 'customer_id' | 'item_price' | 'item_total_price' | 'item_quantity'",
        ),
        operator: type("'==' | '<' | '<=' | '>' | '>=' | 'ONE_OF'"),
        value: type('string'),
      }),
    )
    .output(
      type({
        'result?': type({ 'status?': 'boolean' }),
        'return_code?': 'number.integer',
        'return_message?': 'string',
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
      type({
        'store_id?': type('string'),
        'date_start_from?': type('string'),
        'date_start_to?': type('string'),
        'date_end_from?': type('string'),
        'date_end_to?': type('string'),
        'avail?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(
      type({
        'result?': type({ 'coupons_count?': 'string' }),
        'return_code?': 'number.integer',
        'return_message?': 'string',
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
    .input(type({ id: type('string'), 'store_id?': type('string') }))
    .output(
      type({
        'result?': type({ 'deleted?': 'string' }),
        'return_code?': 'number.integer',
        'return_message?': 'string',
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
      type({
        'page_cursor?': type('string'),
        'start?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'count?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'coupons_ids?': type('string'),
        'store_id?': type('string'),
        'date_start_from?': type('string'),
        'date_start_to?': type('string'),
        'date_end_from?': type('string'),
        'date_end_to?': type('string'),
        'avail?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'lang_id?': type('string'),
        'params?': type('string'),
        'response_fields?': type('string'),
        'exclude?': type('string'),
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
      type({
        cart_id: type.enumerated(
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
        ),
        store_url: type('string'),
        'bridge_url?': type('string'),
        'store_root?': type('string'),
        'store_key?': type('string'),
        'shared_secret?': type('string'),
        'validate_version?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'verify?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'db_tables_prefix?': type('string'),
        'ftp_host?': type('string'),
        'ftp_user?': type('string'),
        'ftp_password?': type('string'),
        'ftp_port?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'ftp_store_dir?': type('string'),
        'apiKey_3dcart?': type('string'),
        'AdminAccount?': type('string'),
        'ApiPath?': type('string'),
        'ApiKey?': type('string'),
        'client_id?': type('string'),
        'accessToken?': type('string'),
        'context?': type('string'),
        'access_token?': type('string'),
        'apiKey_shopify?': type('string'),
        'apiPassword?': type('string'),
        'accessToken_shopify?': type('string'),
        'apiKey?': type('string'),
        'apiUsername?': type('string'),
        'EncryptedPassword?': type('string'),
        'Login?': type('string'),
        'apiUser_adnsf?': type('string'),
        'apiPass?': type('string'),
        'accessKey_scelite?': type('string'),
        'apiKey_scelite?': type('string'),
        'apiSecretKey_scelite?': type('string'),
        'privateKey?': type('string'),
        'appToken?': type('string'),
        'etsy_keystring?': type('string'),
        'etsy_shared_secret?': type('string'),
        'tokenSecret?': type('string'),
        etsy_client_id: type('string'),
        etsy_refresh_token: type('string'),
        'ebay_client_id?': type('string'),
        'ebay_client_secret?': type('string'),
        'ebay_runame?': type('string'),
        'ebay_access_token?': type('string'),
        'ebay_refresh_token?': type('string'),
        'ebay_environment?': type('string'),
        'ebay_site_id?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'dw_client_id?': type('string'),
        'dw_api_pass?': type('string'),
        'demandware_user_name?': type('string'),
        'demandware_user_password?': type('string'),
        store_id: type('string'),
        'seller_id?': type('string'),
        'amazon_secret_key?': type('string'),
        'amazon_access_key_id?': type('string'),
        'marketplaces_ids?': type('string'),
        'environment?': type('string'),
        'hybris_client_id?': type('string'),
        'hybris_client_secret?': type('string'),
        'hybris_username?': type('string'),
        'hybris_password?': type('string'),
        'hybris_websites?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        ),
        'walmart_client_id?': type('string'),
        'walmart_client_secret?': type('string'),
        'walmart_environment?': type('string'),
        'walmart_channel_type?': type('string'),
        'lightspeed_api_key?': type('string'),
        'lightspeed_api_secret?': type('string'),
        'shopware_access_key?': type('string'),
        'shopware_api_key?': type('string'),
        'shopware_api_secret?': type('string'),
        'commercehq_api_key?': type('string'),
        'commercehq_api_password?': type('string'),
        '3dcart_private_key?': type('string'),
        '3dcart_access_token?': type('string'),
        'wc_consumer_key?': type('string'),
        'wc_consumer_secret?': type('string'),
        'magento_consumer_key?': type('string'),
        'magento_consumer_secret?': type('string'),
        'magento_access_token?': type('string'),
        'magento_token_secret?': type('string'),
        'prestashop_webservice_key?': type('string'),
        'wix_app_id?': type('string'),
        'wix_app_secret_key?': type('string'),
        'wix_refresh_token?': type('string'),
        'mercado_libre_app_id?': type('string'),
        'mercado_libre_app_secret_key?': type('string'),
        'mercado_libre_refresh_token?': type('string'),
        'zid_client_id?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'zid_client_secret?': type('string'),
        'zid_access_token?': type('string'),
        'zid_authorization?': type('string'),
        'zid_refresh_token?': type('string'),
      }),
    )
    .output(
      type({
        'result?': type({ 'store_key?': 'string' }),
        'return_code?': 'number.integer',
        'return_message?': 'string',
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
    .input(
      type({
        'delete_bridge?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(
      type({
        'result?': type({ 'store?': 'string' }),
        'return_code?': 'number.integer',
        'return_message?': 'string',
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
    .input(
      type({
        'delete_bridge?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(
      type({
        'result?': type({ 'connection?': 'string' }),
        'return_code?': 'number.integer',
        'return_message?': 'string',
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
      type({
        amount: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'code?': type('string'),
        'owner_email?': type('string'),
        'recipient_email?': type('string'),
      }),
    )
    .output(
      type({
        'result?': type({ 'code?': 'string', 'id?': 'string' }),
        'return_code?': 'number.integer',
        'return_message?': 'string',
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
    .input(type({ 'store_id?': type('string') }))
    .output(
      type({
        'result?': type({ 'gift_cards_count?': 'string' }),
        'return_code?': 'number.integer',
        'return_message?': 'string',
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
      type({
        'page_cursor?': type('string'),
        'start?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'count?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'store_id?': type('string'),
        'params?': type('string'),
        'response_fields?': type('string'),
        'exclude?': type('string'),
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
      type({
        'params?': type('string'),
        'response_fields?': type('string'),
        'exclude?': type('string'),
        'store_id?': type('string'),
      }),
    )
    .output(
      type({
        'result?': CartSchema,
        'return_code?': 'number.integer',
        'return_message?': 'string',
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
      type({
        'result?': type({
          'supported_carts?': type(
            type({
              'cart_id?': 'string',
              'cart_name?': 'string',
              'cart_versions?': 'string',
              'params?': 'string[]',
            }),
          ).array(),
        }),
        'return_code?': 'number.integer',
        'return_message?': 'string',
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
      type({
        entity_id: type('string'),
        'entity?': type('string'),
        'store_id?': type('string'),
        'key?': type('string'),
        'count?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page_cursor?': type('string'),
        'params?': type('string'),
        'response_fields?': type('string'),
        'exclude?': type('string'),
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
      type({
        entity_id: type('string'),
        'entity?': type('string'),
        'store_id?': type('string'),
        key: type('string'),
        value: type('string'),
        namespace: type('string'),
      }),
    )
    .output(
      type({
        'result?': type({ 'id?': 'string' }),
        'return_code?': 'number.integer',
        'return_message?': 'string',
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
      type({
        entity_id: type('string'),
        'entity?': type('string'),
        'store_id?': type('string'),
        key: type('string'),
        id: type('string'),
      }),
    )
    .output(
      type({
        'result?': type({ 'status?': 'boolean' }),
        'return_code?': 'number.integer',
        'return_message?': 'string',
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
      type({
        'result?': type({ 'method?': 'string[]' }),
        'return_code?': 'number.integer',
        'return_message?': 'string',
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
      type({
        'store_key?': type('string'),
        'store_id?': type('string'),
        'start?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'count?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(
      type({
        'result?': type({
          'all_plugins?': 'number.integer',
          'plugins?': type(PluginListSchema).array(),
        }),
        'return_code?': 'number.integer',
        'return_message?': 'string',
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
      type({
        'name?': type('string'),
        'description?': type('string'),
        'html?': type('string'),
        'src?': type('string'),
        'load_method?': type('string'),
        'scope?': type('string'),
        'store_id?': type('string'),
      }),
    )
    .output(
      type({
        'result?': type({ 'script_id?': 'string' }),
        'return_code?': 'number.integer',
        'return_message?': 'string',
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
    .input(type({ id: type('string'), 'store_id?': type('string') }))
    .output(
      type({
        'result?': type({ 'deleted?': 'boolean' }),
        'return_code?': 'number.integer',
        'return_message?': 'string',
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
      type({
        'page_cursor?': type('string'),
        'start?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'count?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'created_from?': type('string'),
        'created_to?': type('string'),
        'modified_from?': type('string'),
        'modified_to?': type('string'),
        'script_ids?': type('string'),
        'store_id?': type('string'),
        'params?': type('string'),
        'response_fields?': type('string'),
        'exclude?': type('string'),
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
      type({
        'store_id?': type('string'),
        'start?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'count?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'params?': type('string'),
        'response_fields?': type('string'),
        'exclude?': type('string'),
      }),
    )
    .output(
      type({
        'result?': CartShippingZoneSchema,
        'return_code?': 'number.integer',
        'return_message?': 'string',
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
    .input(
      type({
        'validate_version?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(
      type({
        'result?': type({ 'status?': 'string' }),
        'return_code?': 'number.integer',
        'return_message?': 'string',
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
      type({
        name: type('string'),
        'parent_id?': type('string'),
        'stores_ids?': type('string'),
        'store_id?': type('string'),
        'lang_id?': type('string'),
        'avail?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'sort_order?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'created_time?': type('string'),
        'modified_time?': type('string'),
        'description?': type('string'),
        'meta_title?': type('string'),
        'meta_description?': type('string'),
        'meta_keywords?': type('string'),
        'seo_url?': type('string'),
      }),
    )
    .output(
      type({
        'result?': type({ 'category_id?': 'string' }),
        'return_code?': 'number.integer',
        'return_message?': 'string',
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
      type({
        product_id: type('string'),
        category_id: type('string'),
        'store_id?': type('string'),
      }),
    )
    .output(
      type({ 'result?': type({}), 'return_code?': 'number.integer', 'return_message?': 'string' }),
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
      type({
        'parent_id?': type('string'),
        'store_id?': type('string'),
        'lang_id?': type('string'),
        'created_from?': type('string'),
        'created_to?': type('string'),
        'modified_from?': type('string'),
        'modified_to?': type('string'),
        'avail?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(
      type({
        'result?': type({ 'categories_count?': 'number.integer' }),
        'return_code?': 'number.integer',
        'return_message?': 'string',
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
    .input(type({ id: type('string') }))
    .output(
      type({
        'result?': type({ 'deleted?': 'boolean' }),
        'return_code?': 'number.integer',
        'return_message?': 'string',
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
      type({
        find_value: type('string'),
        'find_where?': type('string'),
        'find_params?': type('string'),
        'store_id?': type('string'),
        'lang_id?': type('string'),
      }),
    )
    .output(
      type({
        'result?': type({
          'category?': type(
            type({ 'description?': 'string', 'id?': 'string', 'name?': 'string' }),
          ).array(),
        }),
        'return_code?': 'number.integer',
        'return_message?': 'string',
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
      type({
        category_id: type('string'),
        image_name: type('string'),
        url: type('string'),
        'label?': type('string'),
        'mime?': type('string'),
        type: type("'base' | 'thumbnail'"),
        'position?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'store_id?': type('string'),
      }),
    )
    .output(
      type({
        'result?': type({ 'image_path?': 'string' }),
        'return_code?': 'number.integer',
        'return_message?': 'string',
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
      type({ category_id: type('string'), image_id: type('string'), 'store_id?': type('string') }),
    )
    .output(
      type({
        'result?': type({ 'deleted?': 'string' }),
        'return_code?': 'number.integer',
        'return_message?': 'string',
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
      type({
        id: type('string'),
        'params?': type('string'),
        'response_fields?': type('string'),
        'exclude?': type('string'),
        'store_id?': type('string'),
        'lang_id?': type('string'),
      }),
    )
    .output(
      type({
        'result?': CategorySchema,
        'return_code?': 'number.integer',
        'return_message?': 'string',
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
      type({
        'start?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'count?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page_cursor?': type('string'),
        'parent_id?': type('string'),
        'params?': type('string'),
        'response_fields?': type('string'),
        'exclude?': type('string'),
        'store_id?': type('string'),
        'lang_id?': type('string'),
        'created_from?': type('string'),
        'created_to?': type('string'),
        'modified_from?': type('string'),
        'modified_to?': type('string'),
        'avail?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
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
      type({
        category_id: type('string'),
        product_id: type('string'),
        'store_id?': type('string'),
      }),
    )
    .output(
      type({ 'result?': type({}), 'return_code?': 'number.integer', 'return_message?': 'string' }),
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
      type({
        id: type('string'),
        'name?': type('string'),
        'parent_id?': type('string'),
        'stores_ids?': type('string'),
        'avail?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'sort_order?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'modified_time?': type('string'),
        'description?': type('string'),
        'meta_title?': type('string'),
        'meta_description?': type('string'),
        'meta_keywords?': type('string'),
        'seo_url?': type('string'),
        'lang_id?': type('string'),
        'store_id?': type('string'),
      }),
    )
    .output(
      type({
        'result?': type({ 'updated_items?': 'number.integer' }),
        'return_code?': 'number.integer',
        'return_message?': 'string',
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
      type({
        'result?': type({ 'customer_id?': 'string' }),
        'return_code?': 'number.integer',
        'return_message?': 'string',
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
      type({
        'count?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page_cursor?': type('string'),
        customer_id: type('string'),
        'store_id?': type('string'),
        'lang_id?': type('string'),
        'params?': type('string'),
        'exclude?': type('string'),
        'response_fields?': type('string'),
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
      type({
        'group_id?': type('string'),
        'created_from?': type('string'),
        'created_to?': type('string'),
        'modified_from?': type('string'),
        'modified_to?': type('string'),
        'store_id?': type('string'),
        'customer_list_id?': type('string'),
        'avail?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(
      type({
        'result?': type({ 'customers_count?': 'number.integer' }),
        'return_code?': 'number.integer',
        'return_message?': 'string',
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
      type({
        find_value: type('string'),
        'find_where?': type('string'),
        'find_params?': type('string'),
        'store_id?': type('string'),
      }),
    )
    .output(
      type({
        'result?': type({
          'email?': 'string',
          'first_name?': 'string',
          'id?': 'string',
          'last_name?': 'string',
        }),
        'return_code?': 'number.integer',
        'return_message?': 'string',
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
      type({ name: type('string'), 'store_id?': type('string'), 'stores_ids?': type('string') }),
    )
    .output(
      type({ 'result?': type({}), 'return_code?': 'number.integer', 'return_message?': 'string' }),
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
      type({
        'page_cursor?': type('string'),
        'start?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'count?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'store_id?': type('string'),
        'lang_id?': type('string'),
        'group_ids?': type('string'),
        'params?': type('string'),
        'exclude?': type('string'),
        'response_fields?': type('string'),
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
      type({
        id: type('string'),
        'params?': type('string'),
        'response_fields?': type('string'),
        'exclude?': type('string'),
        'store_id?': type('string'),
      }),
    )
    .output(
      type({
        'result?': CustomerSchema,
        'return_code?': 'number.integer',
        'return_message?': 'string',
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
      type({
        'page_cursor?': type('string'),
        'start?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'count?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'created_from?': type('string'),
        'created_to?': type('string'),
        'modified_from?': type('string'),
        'modified_to?': type('string'),
        'params?': type('string'),
        'response_fields?': type('string'),
        'exclude?': type('string'),
        'group_id?': type('string'),
        'store_id?': type('string'),
        'customer_list_id?': type('string'),
        'avail?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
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
      type({
        id: type('string'),
        'group_id?': type('string'),
        'group_ids?': type('string'),
        'first_name?': type('string'),
        'last_name?': type('string'),
        'news_letter_subscription?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'tags?': type('string'),
        'address_book_id_{x}?': type('string'),
        'address_book_first_name_{x}?': type('string'),
        'address_book_last_name_{x}?': type('string'),
        'address_book_company_{x}?': type('string'),
        'address_book_phone_{x}?': type('string'),
        'address_book_address1_{x}?': type('string'),
        'address_book_address2_{x}?': type('string'),
        'address_book_city_{x}?': type('string'),
        'address_book_country_{x}?': type('string'),
        'address_book_state_{x}?': type('string'),
        'address_book_postcode_{x}?': type('string'),
      }),
    )
    .output(
      type({
        'result?': type({ 'updated?': 'string' }),
        'return_code?': 'number.integer',
        'return_message?': 'string',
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
      type({
        'customer_id?': type('string'),
        'customer_email?': type('string'),
        'created_to?': type('string'),
        'created_from?': type('string'),
        'modified_to?': type('string'),
        'modified_from?': type('string'),
        'skip_empty_email?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'store_id?': type('string'),
        'page_cursor?': type('string'),
        'count?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'start?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'params?': type('string'),
        'response_fields?': type('string'),
        'exclude?': type('string'),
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
      type({
        'result?': type({ 'order_id?': 'string' }),
        'return_code?': 'number.integer',
        'return_message?': 'string',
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
      type({
        'customer_id?': type('string'),
        'customer_email?': type('string'),
        'order_status?': type('string'),
        'order_status_ids?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        ),
        'created_to?': type('string'),
        'created_from?': type('string'),
        'modified_to?': type('string'),
        'modified_from?': type('string'),
        'store_id?': type('string'),
        'ids?': type('string'),
        'order_ids?': type('string'),
        'ebay_order_status?': type('string'),
        'financial_status?': type('string'),
        'fulfillment_status?': type('string'),
        'shipping_method?': type('string'),
        'delivery_method?': type('string'),
        'ship_node_type?': type('string'),
      }),
    )
    .output(
      type({
        'result?': type({ 'orders_count?': 'number.integer' }),
        'return_code?': 'number.integer',
        'return_message?': 'string',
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
      type({
        'result?': type({
          'order_financial_statuses?': type(type({ 'id?': 'string', 'name?': 'string' })).array(),
        }),
        'return_code?': 'number.integer',
        'return_message?': 'string',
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
      type({
        'customer_id?': type('string'),
        'customer_email?': type('string'),
        'order_status?': type('string'),
        'start?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'count?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'params?': type('string'),
        'exclude?': type('string'),
        'created_to?': type('string'),
        'created_from?': type('string'),
        'modified_to?': type('string'),
        'modified_from?': type('string'),
        'financial_status?': type('string'),
      }),
    )
    .output(
      type({
        'result?': type({ 'order?': type(OrderSchema).array() }),
        'return_code?': 'number.integer',
        'return_message?': 'string',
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
      type({
        'result?': type({
          'order_fulfillment_statuses?': type(type({ 'id?': 'string', 'name?': 'string' })).array(),
        }),
        'return_code?': 'number.integer',
        'return_message?': 'string',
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
      type({
        'order_id?': type('string'),
        'id?': type('string'),
        'params?': type('string'),
        'response_fields?': type('string'),
        'exclude?': type('string'),
        'store_id?': type('string'),
        'enable_cache?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(
      type({
        'result?': OrderSchema,
        'return_code?': 'number.integer',
        'return_message?': 'string',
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
      type({
        'customer_id?': type('string'),
        'customer_email?': type('string'),
        'phone?': type('string'),
        'order_status?': type('string'),
        'order_status_ids?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        ),
        'start?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'count?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page_cursor?': type('string'),
        'sort_by?': type('string'),
        'sort_direction?': type('string'),
        'params?': type('string'),
        'response_fields?': type('string'),
        'exclude?': type('string'),
        'created_to?': type('string'),
        'created_from?': type('string'),
        'modified_to?': type('string'),
        'modified_from?': type('string'),
        'store_id?': type('string'),
        'ids?': type('string'),
        'order_ids?': type('string'),
        'ebay_order_status?': type('string'),
        'basket_id?': type('string'),
        'financial_status?': type('string'),
        'fulfillment_status?': type('string'),
        'shipping_method?': type('string'),
        'skip_order_ids?': type('string'),
        'since_id?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'is_deleted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'shipping_country_iso3?': type('string'),
        'enable_cache?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'delivery_method?': type('string'),
        'ship_node_type?': type('string'),
        'currency_id?': type('string'),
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
      type({
        'result?': type({ 'refund_id?': 'string' }),
        'return_code?': 'number.integer',
        'return_message?': 'string',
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
      type({
        'result?': type({ 'shipment_id?': 'string' }),
        'return_code?': 'number.integer',
        'return_message?': 'string',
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
      type({ shipment_id: type('string'), order_id: type('string'), 'store_id?': type('string') }),
    )
    .output(
      type({
        'result?': type({ 'status?': 'number.integer' }),
        'return_code?': 'number.integer',
        'return_message?': 'string',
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
      type({
        id: type('string'),
        order_id: type('string'),
        'start?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'params?': type('string'),
        'response_fields?': type('string'),
        'exclude?': type('string'),
        'store_id?': type('string'),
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
      type({
        order_id: type('string'),
        'page_cursor?': type('string'),
        'start?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'count?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'params?': type('string'),
        'response_fields?': type('string'),
        'exclude?': type('string'),
        'created_from?': type('string'),
        'created_to?': type('string'),
        'modified_from?': type('string'),
        'modified_to?': type('string'),
        'store_id?': type('string'),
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
      type({
        'result?': type({ 'tracking_id?': 'string' }),
        'return_code?': 'number.integer',
        'return_message?': 'string',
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
      type({
        'result?': type({ 'updated_items?': 'number.integer' }),
        'return_code?': 'number.integer',
        'return_message?': 'string',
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
    .input(type({ 'store_id?': type('string') }))
    .output(
      type({
        'result?': type({
          'cart_order_statuses?': type(type({ 'id?': 'string', 'name?': 'string' })).array(),
        }),
        'return_code?': 'number.integer',
        'return_message?': 'string',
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
      type({
        'count?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        order_ids: type('string'),
        'store_id?': type('string'),
        'params?': type('string'),
        'response_fields?': type('string'),
        'exclude?': type('string'),
        'page_cursor?': type('string'),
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
      type({
        order_id: type('string'),
        'store_id?': type('string'),
        'order_status?': type('string'),
        'comment?': type('string'),
        'admin_comment?': type('string'),
        'admin_private_comment?': type('string'),
        'date_modified?': type('string'),
        'date_finished?': type('string'),
        'financial_status?': type('string'),
        'fulfillment_status?': type('string'),
        'order_payment_method?': type('string'),
        'send_notifications?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      }),
    )
    .output(
      type({
        'result?': type({ 'updated_items?': 'number.integer' }),
        'return_code?': 'number.integer',
        'return_message?': 'string',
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
      type({
        'result?': type({ 'product_id?': 'string' }),
        'return_code?': 'number.integer',
        'return_message?': 'string',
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
      type({
        product_id: type('string'),
        'attribute_id?': type('string'),
        'variant_id?': type('string'),
        'page_cursor?': type('string'),
        'start?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'count?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'attribute_group_id?': type('string'),
        'set_name?': type('string'),
        'lang_id?': type('string'),
        'store_id?': type('string'),
        'sort_by?': type('string'),
        'sort_direction?': type('string'),
        'params?': type('string'),
        'response_fields?': type('string'),
        'exclude?': type('string'),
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
      type({
        product_id: type('string'),
        'attribute_id?': type('string'),
        'attribute_group_id?': type('string'),
        'attribute_name?': type('string'),
        'value?': type('string'),
        'value_id?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'lang_id?': type('string'),
        'store_id?': type('string'),
      }),
    )
    .output(
      type({
        'result?': type({
          'attribute_id?': 'string',
          'product_id?': 'string',
          'value_id?': 'string',
        }),
        'return_code?': 'number.integer',
        'return_message?': 'string',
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
      type({
        product_id: type('string'),
        attribute_id: type('string'),
        'store_id?': type('string'),
        'include_default?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'reindex?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'clear_cache?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(
      type({
        'result?': type({ 'success?': 'string' }),
        'return_code?': 'number.integer',
        'return_message?': 'string',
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
      type({
        'start?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'count?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'params?': type('string'),
        'brand_ids?': type('string'),
        'exclude?': type('string'),
        'store_id?': type('string'),
        'lang_id?': type('string'),
        'created_from?': type('string'),
        'created_to?': type('string'),
        'modified_from?': type('string'),
        'modified_to?': type('string'),
        'response_fields?': type('string'),
      }),
    )
    .output(
      type({
        'result?': type({ 'product?': type(BrandSchema).array() }),
        'return_code?': 'number.integer',
        'return_message?': 'string',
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
      type({
        find_value: type('string'),
        'find_where?': type('string'),
        'find_params?': type('string'),
        'store_id?': type('string'),
      }),
    )
    .output(
      type({
        'result?': type({ 'children?': 'unknown' }),
        'return_code?': 'number.integer',
        'return_message?': 'string',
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
      type({
        'params?': type('string'),
        'response_fields?': type('string'),
        'exclude?': type('string'),
        product_id: type('string'),
        id: type('string'),
        'store_id?': type('string'),
        'lang_id?': type('string'),
        'currency_id?': type('string'),
      }),
    )
    .output(
      type({
        'result?': ChildSchema,
        'return_code?': 'number.integer',
        'return_message?': 'string',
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
      type({
        'page_cursor?': type('string'),
        'start?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'count?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'params?': type('string'),
        'response_fields?': type('string'),
        'exclude?': type('string'),
        'created_from?': type('string'),
        'created_to?': type('string'),
        'modified_from?': type('string'),
        'modified_to?': type('string'),
        'product_id?': type('string'),
        'product_ids?': type('string'),
        'store_id?': type('string'),
        'lang_id?': type('string'),
        'currency_id?': type('string'),
        'avail_sale?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'report_request_id?': type('string'),
        'disable_report_cache?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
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
      type({
        'category_id?': type('string'),
        'created_from?': type('string'),
        'created_to?': type('string'),
        'modified_from?': type('string'),
        'modified_to?': type('string'),
        'avail_view?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'avail_sale?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'store_id?': type('string'),
        'lang_id?': type('string'),
        'product_ids?': type('string'),
        'report_request_id?': type('string'),
        'disable_report_cache?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'brand_name?': type('string'),
        'product_attributes?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        ),
        'status?': type('string'),
        'type?': type('string'),
      }),
    )
    .output(
      type({
        'result?': type({ 'products_count?': 'number.integer' }),
        'return_code?': 'number.integer',
        'return_message?': 'string',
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
      type({
        iso3: type('string'),
        rate: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'name?': type('string'),
        'avail?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'symbol_left?': type('string'),
        'symbol_right?': type('string'),
        'default?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(
      type({
        'result?': type({ 'currency_id?': 'string' }),
        'return_code?': 'number.integer',
        'return_message?': 'string',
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
      type({
        'start?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'count?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'params?': type('string'),
        'page_cursor?': type('string'),
        'exclude?': type('string'),
        'response_fields?': type('string'),
        'default?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'avail?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(
      type({
        'result?': type({ 'currency?': type(CurrencySchema).array() }),
        'return_code?': 'number.integer',
        'return_message?': 'string',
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
    .input(type({ id: type('string') }))
    .output(
      type({
        'result?': type({ 'delete_items?': 'number.integer' }),
        'return_code?': 'number.integer',
        'return_message?': 'string',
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
      type({ 'result?': type({}), 'return_code?': 'number.integer', 'return_message?': 'string' }),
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
      type({
        find_value: type('string'),
        'find_where?': type('string'),
        'find_params?': type('string'),
        'find_what?': type('string'),
        'lang_id?': type('string'),
        'store_id?': type('string'),
      }),
    )
    .output(
      type({
        'result?': type({
          'product?': type(
            type({
              'description?': 'string',
              'id?': 'string',
              'name?': 'string',
              'price?': 'number',
            }),
          ).array(),
        }),
        'return_code?': 'number.integer',
        'return_message?': 'string',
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
      type({
        'result?': type({ 'id?': 'string', 'image_path?': 'string' }),
        'return_code?': 'number.integer',
        'return_message?': 'string',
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
    .input(type({ product_id: type('string'), id: type('string'), 'store_id?': type('string') }))
    .output(
      type({
        'result?': type({ 'deleted?': 'string' }),
        'return_code?': 'number.integer',
        'return_message?': 'string',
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
      type({
        product_id: type('string'),
        'image_name?': type('string'),
        'type?': type('string'),
        'label?': type('string'),
        'position?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        id: type('string'),
        'store_id?': type('string'),
        'lang_id?': type('string'),
        'hidden?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(
      type({
        'result?': type({ 'updated?': 'string' }),
        'return_code?': 'number.integer',
        'return_message?': 'string',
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
      type({
        id: type('string'),
        'params?': type('string'),
        'response_fields?': type('string'),
        'exclude?': type('string'),
        'store_id?': type('string'),
        'lang_id?': type('string'),
        'currency_id?': type('string'),
        'report_request_id?': type('string'),
        'disable_report_cache?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      }),
    )
    .output(
      type({
        'result?': ProductSchema,
        'return_code?': 'number.integer',
        'return_message?': 'string',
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
      type({
        'page_cursor?': type('string'),
        'start?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'count?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'params?': type('string'),
        'response_fields?': type('string'),
        'exclude?': type('string'),
        'category_id?': type('string'),
        'created_from?': type('string'),
        'created_to?': type('string'),
        'modified_from?': type('string'),
        'modified_to?': type('string'),
        'avail_view?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'avail_sale?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'store_id?': type('string'),
        'lang_id?': type('string'),
        'currency_id?': type('string'),
        'product_ids?': type('string'),
        'since_id?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'report_request_id?': type('string'),
        'disable_report_cache?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'sort_by?': type('string'),
        'sort_direction?': type('string'),
        'sku?': type('string'),
        'disable_cache?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'brand_name?': type('string'),
        'product_attributes?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        ),
        'status?': type('string'),
        'type?': type('string'),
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
    .input(type({ product_id: type('string'), manufacturer: type('string') }))
    .output(
      type({
        'result?': type({ 'manufacturer_id?': 'string' }),
        'return_code?': 'number.integer',
        'return_message?': 'string',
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
      type({
        name: type('string'),
        type: type(
          "'option_type_select' | 'option_type_text' | 'option_type_radio' | 'option_type_checkbox' | 'option_type_textarea' | 'option_type_readonly' | 'option_type_multiselect' | 'option_type_multicheckbox' | 'option_type_file' | 'option_type_date' | 'option_type_datetime' | 'option_type_time'",
        ),
        'product_id?': type('string'),
        'default_option_value?': type('string'),
        'option_values?': type('string'),
        'description?': type('string'),
        'avail?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'sort_order?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'required?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'clear_cache?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(
      type({
        'result?': type({ 'option_id?': 'string', 'product_option_id?': 'string' }),
        'return_code?': 'number.integer',
        'return_message?': 'string',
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
      type({
        product_id: type('string'),
        option_id: type('string'),
        'required?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'sort_order?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'option_values?': type('string'),
        'clear_cache?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(
      type({
        'result?': type({ 'product_option_id?': 'string' }),
        'return_code?': 'number.integer',
        'return_message?': 'string',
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
      type({
        'start?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'count?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'params?': type('string'),
        'exclude?': type('string'),
        'response_fields?': type('string'),
        'product_id?': type('string'),
        'lang_id?': type('string'),
        'store_id?': type('string'),
      }),
    )
    .output(
      type({
        'result?': type({ 'option?': type(ProductOptionSchema).array() }),
        'return_code?': 'number.integer',
        'return_message?': 'string',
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
      type({
        product_id: type('string'),
        option_id: type('string'),
        option_value: type('string'),
        'sort_order?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'clear_cache?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(
      type({
        'result?': type({ 'option_value_id?': 'string' }),
        'return_code?': 'number.integer',
        'return_message?': 'string',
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
      type({
        product_option_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        option_value_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'clear_cache?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(
      type({
        'result?': type({ 'product_option_value_id?': 'string' }),
        'return_code?': 'number.integer',
        'return_message?': 'string',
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
      type({
        product_id: type('string'),
        option_id: type('string'),
        option_value_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        option_value: type('string'),
        'price?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'quantity?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'clear_cache?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(
      type({
        'result?': type({ 'updated_items?': 'number.integer' }),
        'return_code?': 'number.integer',
        'return_message?': 'string',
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
      type({
        'result?': type({ 'status?': 'string' }),
        'return_code?': 'number.integer',
        'return_message?': 'string',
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
    .input(type({ product_id: type('string'), 'group_prices?': type('string') }))
    .output(
      type({
        'result?': type({ 'deleted?': 'string' }),
        'return_code?': 'number.integer',
        'return_message?': 'string',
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
      type({
        'result?': type({ 'updated_items?': 'number.integer' }),
        'return_code?': 'number.integer',
        'return_message?': 'string',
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
      type({
        'start?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page_cursor?': type('string'),
        'count?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        product_id: type('string'),
        'ids?': type('string'),
        'store_id?': type('string'),
        'status?': type('string'),
        'params?': type('string'),
        'exclude?': type('string'),
        'response_fields?': type('string'),
      }),
    )
    .output(
      type({
        'result?': type({
          'reviews?': type(ProductReviewSchema).array(),
          'total_count?': 'number.integer',
        }),
        'return_code?': 'number.integer',
        'return_message?': 'string',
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
    .input(type({ product_id: type('string'), store_id: type('string') }))
    .output(
      type({
        'result?': type({ 'updated_items?': 'number.integer' }),
        'return_code?': 'number.integer',
        'return_message?': 'string',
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
      type({
        'result?': type({ 'tax_class_id?': 'string' }),
        'return_code?': 'number.integer',
        'return_message?': 'string',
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
      type({
        id: type('string'),
        'model?': type('string'),
        'old_price?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'price?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'special_price?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'sprice_create?': type('string'),
        'sprice_expire?': type('string'),
        'cost_price?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'retail_price?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'quantity?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'weight?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'increase_quantity?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'reduce_quantity?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'warehouse_id?': type('string'),
        'reserve_quantity?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'manage_stock?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'backorder_status?': type('string'),
        'name?': type('string'),
        'sku?': type('string'),
        'visible?': type('string'),
        'manufacturer?': type('string'),
        'manufacturer_id?': type('string'),
        'categories_ids?': type('string'),
        'description?': type('string'),
        'short_description?': type('string'),
        'meta_title?': type('string'),
        'meta_keywords?': type('string'),
        'meta_description?': type('string'),
        'store_id?': type('string'),
        'lang_id?': type('string'),
        'in_stock?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'status?': type('string'),
        'seo_url?': type('string'),
        'report_request_id?': type('string'),
        'disable_report_cache?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'reindex?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'tags?': type('string'),
        'clear_cache?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'gtin?': type('string'),
        'taxable?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'product_class?': type('string'),
        'height?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'length?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'width?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'harmonized_system_code?': type('string'),
        'country_of_origin?': type('string'),
        'search_keywords?': type('string'),
        'barcode?': type('string'),
      }),
    )
    .output(
      type({
        'result?': type({ 'updated_items?': 'number.integer' }),
        'return_code?': 'number.integer',
        'return_message?': 'string',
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
      type({
        'result?': type({ 'product_variant_id?': 'string' }),
        'return_code?': 'number.integer',
        'return_message?': 'string',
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
      type({
        'created_from?': type('string'),
        'created_to?': type('string'),
        'modified_from?': type('string'),
        'modified_to?': type('string'),
        'category_id?': type('string'),
        product_id: type('string'),
        'store_id?': type('string'),
      }),
    )
    .output(
      type({
        'result?': type({ 'variants_count?': 'string' }),
        'return_code?': 'number.integer',
        'return_message?': 'string',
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
    .input(type({ id: type('string'), product_id: type('string') }))
    .output(
      type({
        'result?': type({ 'deleted?': 'string' }),
        'return_code?': 'number.integer',
        'return_message?': 'string',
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
      type({
        'result?': type({ 'id?': 'string', 'image_path?': 'string' }),
        'return_code?': 'number.integer',
        'return_message?': 'string',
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
      type({
        product_id: type('string'),
        product_variant_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        id: type('string'),
        'store_id?': type('string'),
      }),
    )
    .output(
      type({
        'result?': type({ 'deleted?': 'string' }),
        'return_code?': 'number.integer',
        'return_message?': 'string',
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
      type({
        'params?': type('string'),
        'exclude?': type('string'),
        id: type('string'),
        'store_id?': type('string'),
      }),
    )
    .output(
      type({
        'result?': ProductSchema,
        'return_code?': 'number.integer',
        'return_message?': 'string',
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
      type({
        'start?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'count?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'params?': type('string'),
        'exclude?': type('string'),
        'created_from?': type('string'),
        'created_to?': type('string'),
        'modified_from?': type('string'),
        'modified_to?': type('string'),
        'category_id?': type('string'),
        'product_id?': type('string'),
        'store_id?': type('string'),
      }),
    )
    .output(
      type({
        'result?': type({ 'variant?': type(ProductSchema).array() }),
        'return_code?': 'number.integer',
        'return_message?': 'string',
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
      type({
        'result?': type({ 'status?': 'string' }),
        'return_code?': 'number.integer',
        'return_message?': 'string',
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
    .input(type({ id: type('string'), 'group_prices?': type('string') }))
    .output(
      type({
        'result?': type({ 'deleted?': 'string' }),
        'return_code?': 'number.integer',
        'return_message?': 'string',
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
      type({
        'result?': type({ 'updated_items?': 'number.integer' }),
        'return_code?': 'number.integer',
        'return_message?': 'string',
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
      type({
        'store_id?': type('string'),
        id: type('string'),
        product_id: type('string'),
        'warehouse_id?': type('string'),
        'reserve_quantity?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'quantity?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'increase_quantity?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'reduce_quantity?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'price?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'special_price?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'retail_price?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'old_price?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'cost_price?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'sprice_create?': type('string'),
        'sprice_expire?': type('string'),
        'manage_stock?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'in_stock?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'name?': type('string'),
        'description?': type('string'),
        'sku?': type('string'),
        'meta_title?': type('string'),
        'meta_description?': type('string'),
        'meta_keywords?': type('string'),
        'short_description?': type('string'),
        'visible?': type('string'),
        'status?': type('string'),
        'backorder_status?': type('string'),
        'weight?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'barcode?': type('string'),
        'reindex?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'taxable?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'options?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        ),
        'harmonized_system_code?': type('string'),
        'country_of_origin?': type('string'),
        'width?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'height?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'length?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'gtin?': type('string'),
        'clear_cache?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'lang_id?': type('string'),
        'model?': type('string'),
        'available_for_sale?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      }),
    )
    .output(
      type({
        'result?': type({ 'updated_items?': 'number.integer' }),
        'return_code?': 'number.integer',
        'return_message?': 'string',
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
      type({
        'start?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'count?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'subscribed?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'store_id?': type('string'),
        'email?': type('string'),
        'params?': type('string'),
        'exclude?': type('string'),
        'created_from?': type('string'),
        'created_to?': type('string'),
        'modified_from?': type('string'),
        'modified_to?': type('string'),
        'page_cursor?': type('string'),
        'response_fields?': type('string'),
      }),
    )
    .output(
      type({
        'result?': type({
          'subscribers?': type(SubscriberSchema).array(),
          'total_count?': 'number.integer',
        }),
        'return_code?': 'number.integer',
        'return_message?': 'string',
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
      type({
        tax_class_id: type('string'),
        'store_id?': type('string'),
        'lang_id?': type('string'),
        'params?': type('string'),
        'response_fields?': type('string'),
        'exclude?': type('string'),
      }),
    )
    .output(
      type({
        'result?': TaxClassSchema,
        'return_code?': 'number.integer',
        'return_message?': 'string',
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
      type({
        'entity?': type('string'),
        'action?': type('string'),
        'active?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(
      type({
        'result?': type({ 'webhook_count?': 'number.integer' }),
        'return_code?': 'number.integer',
        'return_message?': 'string',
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
      type({
        entity: type('string'),
        action: type('string'),
        'callback?': type('string'),
        'label?': type('string'),
        'fields?': type('string'),
        'active?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'store_id?': type('string'),
      }),
    )
    .output(
      type({
        'result?': type({ 'id?': 'string' }),
        'return_code?': 'number.integer',
        'return_message?': 'string',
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
    .input(type({ id: type('string') }))
    .output(
      type({
        'result?': type({ 'deleted?': 'string' }),
        'return_code?': 'number.integer',
        'return_message?': 'string',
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
      type({
        'result?': type({
          'events?': type(
            type({ 'action?': 'string', 'entity?': 'string', 'webhook_name?': 'string' }),
          ).array(),
        }),
        'return_code?': 'number.integer',
        'return_message?': 'string',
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
      type({
        'params?': type('string'),
        'start?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'count?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'entity?': type('string'),
        'action?': type('string'),
        'active?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'ids?': type('string'),
      }),
    )
    .output(
      type({
        'result?': type({ 'webhook?': type(WebhookSchema).array() }),
        'return_code?': 'number.integer',
        'return_message?': 'string',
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
      type({
        id: type('string'),
        'callback?': type('string'),
        'label?': type('string'),
        'fields?': type('string'),
        'active?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(
      type({
        'result?': type({ 'updated?': 'string' }),
        'return_code?': 'number.integer',
        'return_message?': 'string',
      }),
    ),
}
