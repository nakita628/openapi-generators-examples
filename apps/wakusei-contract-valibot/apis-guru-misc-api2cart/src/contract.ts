import { oc } from '@orpc/contract'
import * as v from 'valibot'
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
      v.partial(
        v.object({
          result: v.partial(v.object({ store_key: v.string() })),
          return_code: v.pipe(v.number(), v.integer()),
          return_message: v.string(),
        }),
      ),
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
      v.object({
        params: v.optional(v.optional(v.string(), 'force_all')),
        exclude: v.optional(v.string()),
        request_from_date: v.optional(v.string()),
        request_to_date: v.optional(v.string()),
        store_url: v.optional(v.string()),
        store_key: v.optional(v.string()),
      }),
    )
    .output(
      v.partial(
        v.object({
          result: v.partial(
            v.object({
              carts: v.array(
                v.partial(
                  v.object({
                    cart_id: v.string(),
                    id: v.string(),
                    store_key: v.string(),
                    total_calls: v.string(),
                    url: v.string(),
                  }),
                ),
              ),
              carts_count: v.pipe(v.number(), v.integer()),
            }),
          ),
          return_code: v.pipe(v.number(), v.integer()),
          return_message: v.string(),
        }),
      ),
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
      v.object({
        new_store_key: v.optional(v.string()),
        bridge_url: v.optional(v.string()),
        store_root: v.optional(v.string()),
        db_tables_prefix: v.optional(v.string()),
        '3dcart_private_key': v.optional(v.string()),
        '3dcart_access_token': v.optional(v.string()),
        '3dcartapi_api_key': v.optional(v.string()),
        amazon_sp_client_id: v.optional(v.string()),
        amazon_sp_client_secret: v.optional(v.string()),
        amazon_sp_aws_user_key_id: v.optional(v.string()),
        amazon_sp_aws_user_secret: v.optional(v.string()),
        amazon_sp_aws_region: v.optional(v.string()),
        amazon_sp_aws_role_arn: v.optional(v.string()),
        amazon_sp_refresh_token: v.optional(v.string()),
        amazon_sp_api_environment: v.optional(v.optional(v.string(), 'production')),
        amazon_access_token: v.optional(v.string()),
        amazon_seller_id: v.optional(v.string()),
        amazon_marketplaces_ids: v.optional(v.string()),
        amazon_secret_key: v.optional(v.string()),
        amazon_access_key_id: v.optional(v.string()),
        aspdotnetstorefront_api_user: v.optional(v.string()),
        aspdotnetstorefront_api_pass: v.optional(v.string()),
        bigcommerceapi_admin_account: v.optional(v.string()),
        bigcommerceapi_api_path: v.optional(v.string()),
        bigcommerceapi_api_key: v.optional(v.string()),
        bigcommerceapi_client_id: v.optional(v.string()),
        bigcommerceapi_access_token: v.optional(v.string()),
        bigcommerceapi_context: v.optional(v.string()),
        demandware_client_id: v.optional(v.string()),
        demandware_api_password: v.optional(v.string()),
        demandware_user_name: v.optional(v.string()),
        demandware_user_password: v.optional(v.string()),
        ebay_client_id: v.optional(v.string()),
        ebay_client_secret: v.optional(v.string()),
        ebay_runame: v.optional(v.string()),
        ebay_access_token: v.optional(v.string()),
        ebay_refresh_token: v.optional(v.string()),
        ebay_environment: v.optional(v.string()),
        ebay_site_id: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              '0',
            ),
            v.metadata({ default: 0 }),
          ),
        ),
        ecwid_acess_token: v.optional(v.string()),
        ecwid_store_id: v.optional(v.string()),
        etsy_keystring: v.optional(v.string()),
        etsy_shared_secret: v.optional(v.string()),
        etsy_access_token: v.optional(v.string()),
        etsy_token_secret: v.optional(v.string()),
        etsy_client_id: v.optional(v.string()),
        etsy_refresh_token: v.optional(v.string()),
        neto_api_key: v.optional(v.string()),
        neto_api_username: v.optional(v.string()),
        shopify_api_key: v.optional(v.string()),
        shopify_api_password: v.optional(v.string()),
        shopify_shared_secret: v.optional(v.string()),
        shopify_access_token: v.optional(v.string()),
        shopware_access_key: v.optional(v.string()),
        shopware_api_key: v.optional(v.string()),
        shopware_api_secret: v.optional(v.string()),
        volusion_login: v.optional(v.string()),
        volusion_password: v.optional(v.string()),
        walmart_client_id: v.optional(v.string()),
        walmart_client_secret: v.optional(v.string()),
        walmart_environment: v.optional(v.optional(v.string(), 'production')),
        walmart_channel_type: v.optional(v.string()),
        squarespace_api_key: v.optional(v.string()),
        hybris_client_id: v.optional(v.string()),
        hybris_client_secret: v.optional(v.string()),
        hybris_username: v.optional(v.string()),
        hybris_password: v.optional(v.string()),
        hybris_websites: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        lightspeed_api_key: v.optional(v.string()),
        lightspeed_api_secret: v.optional(v.string()),
        commercehq_api_key: v.optional(v.string()),
        commercehq_api_password: v.optional(v.string()),
        wc_consumer_key: v.optional(v.string()),
        wc_consumer_secret: v.optional(v.string()),
        magento_consumer_key: v.optional(v.string()),
        magento_consumer_secret: v.optional(v.string()),
        magento_access_token: v.optional(v.string()),
        magento_token_secret: v.optional(v.string()),
        prestashop_webservice_key: v.optional(v.string()),
        wix_app_id: v.optional(v.string()),
        wix_app_secret_key: v.optional(v.string()),
        wix_refresh_token: v.optional(v.string()),
        mercado_libre_app_id: v.optional(v.string()),
        mercado_libre_app_secret_key: v.optional(v.string()),
        mercado_libre_refresh_token: v.optional(v.string()),
        zid_client_id: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        zid_client_secret: v.optional(v.string()),
        zid_access_token: v.optional(v.string()),
        zid_authorization: v.optional(v.string()),
        zid_refresh_token: v.optional(v.string()),
      }),
    )
    .output(
      v.partial(
        v.object({
          result: v.partial(v.object({ updated_items: v.pipe(v.number(), v.integer()) })),
          return_code: v.pipe(v.number(), v.integer()),
          return_message: v.string(),
        }),
      ),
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
      v.object({
        count: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              '10',
            ),
            v.metadata({ default: 10 }),
          ),
        ),
        start: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              '0',
            ),
            v.metadata({ default: 0 }),
          ),
        ),
        ids: v.optional(v.string()),
      }),
    )
    .output(
      v.partial(
        v.object({
          result: v.partial(
            v.object({
              all_failed_webhook: v.string(),
              webhook: v.array(
                v.partial(
                  v.object({
                    entity_id: v.string(),
                    time: A2CDateTimeSchema,
                    webhook_id: v.pipe(v.number(), v.integer()),
                  }),
                ),
              ),
            }),
          ),
          return_code: v.pipe(v.number(), v.integer()),
          return_message: v.string(),
        }),
      ),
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
      v.partial(
        v.object({
          result: v.partial(
            v.object({
              supported_platforms: v.array(
                v.partial(
                  v.object({
                    cart_id: v.string(),
                    cart_method: v.string(),
                    cart_name: v.string(),
                    cart_versions: v.string(),
                    params: v.partial(
                      v.object({
                        additional: v.array(
                          v.partial(v.object({ description: v.string(), name: v.string() })),
                        ),
                        required: v.array(
                          v.array(
                            v.partial(v.object({ description: v.string(), name: v.string() })),
                          ),
                        ),
                      }),
                    ),
                  }),
                ),
              ),
            }),
          ),
          return_code: v.pipe(v.number(), v.integer()),
          return_message: v.string(),
        }),
      ),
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
      v.object({
        type: v.picklist(['text', 'select', 'textarea', 'date', 'price', 'multiselect', 'boolean']),
        code: v.optional(v.string()),
        name: v.string(),
        store_id: v.optional(v.string()),
        lang_id: v.optional(v.string()),
        visible: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        required: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        position: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              '0',
            ),
            v.metadata({ default: 0 }),
          ),
        ),
        attribute_group_id: v.optional(v.string()),
        is_global: v.optional(v.optional(v.string(), 'Store')),
        is_searchable: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        is_filterable: v.optional(v.optional(v.string(), 'No')),
        is_comparable: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        is_html_allowed_on_front: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        is_filterable_in_search: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        is_configurable: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        is_visible_in_advanced_search: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        is_used_for_promo_rules: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        used_in_product_listing: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        used_for_sort_by: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        apply_to: v.optional(v.optional(v.string(), 'all_types')),
      }),
    )
    .output(
      v.partial(
        v.object({
          result: v.partial(v.object({ id: v.string() })),
          return_code: v.pipe(v.number(), v.integer()),
          return_message: v.string(),
        }),
      ),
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
      v.object({ id: v.string(), group_id: v.string(), attribute_set_id: v.optional(v.string()) }),
    )
    .output(
      v.partial(
        v.object({
          result: v.partial(v.object({ assigned: v.string() })),
          return_code: v.pipe(v.number(), v.integer()),
          return_message: v.string(),
        }),
      ),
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
      v.object({ id: v.string(), group_id: v.optional(v.string()), attribute_set_id: v.string() }),
    )
    .output(
      v.partial(
        v.object({
          result: v.partial(v.object({ assigned: v.string() })),
          return_code: v.pipe(v.number(), v.integer()),
          return_message: v.string(),
        }),
      ),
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
      v.object({
        start: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              '0',
            ),
            v.metadata({ default: 0 }),
          ),
        ),
        count: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              '10',
            ),
            v.metadata({ default: 10 }),
          ),
        ),
        params: v.optional(v.optional(v.string(), 'id,name')),
        exclude: v.optional(v.string()),
        response_fields: v.optional(v.string()),
      }),
    )
    .output(
      v.partial(
        v.object({
          result: v.array(StoreAttributeGroupSchema),
          return_code: v.pipe(v.number(), v.integer()),
          return_message: v.string(),
        }),
      ),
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
      v.object({
        type: v.optional(v.string()),
        store_id: v.optional(v.string()),
        lang_id: v.optional(v.string()),
        visible: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        required: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        system: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          result: v.partial(v.object({ attributes_count: v.pipe(v.number(), v.integer()) })),
          return_code: v.pipe(v.number(), v.integer()),
          return_message: v.string(),
        }),
      ),
    ),
  deleteAttributeDeleteJson: oc
    .route({
      method: 'DELETE',
      path: '/attribute.delete.json',
      tags: ['attribute'],
      description: 'Delete attribute from store',
      successDescription: 'successful operation',
    })
    .input(v.object({ store_id: v.optional(v.string()), id: v.string() }))
    .output(
      v.partial(
        v.object({
          result: v.partial(v.object({ deleted: v.string() })),
          return_code: v.pipe(v.number(), v.integer()),
          return_message: v.string(),
        }),
      ),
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
      v.object({
        start: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              '0',
            ),
            v.metadata({ default: 0 }),
          ),
        ),
        count: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              '10',
            ),
            v.metadata({ default: 10 }),
          ),
        ),
        lang_id: v.optional(v.string()),
        params: v.optional(v.optional(v.string(), 'id,name')),
        exclude: v.optional(v.string()),
        response_fields: v.optional(v.string()),
        attribute_set_id: v.optional(v.string()),
      }),
    )
    .output(
      v.partial(
        v.object({
          result: v.array(StoreAttributeGroupSchema),
          return_code: v.pipe(v.number(), v.integer()),
          return_message: v.string(),
        }),
      ),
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
      v.object({
        id: v.string(),
        store_id: v.optional(v.string()),
        lang_id: v.optional(v.string()),
        params: v.optional(v.optional(v.string(), 'force_all')),
        exclude: v.optional(v.string()),
        response_fields: v.optional(v.string()),
      }),
    )
    .output(
      v.partial(
        v.object({
          result: StoreAttributeSchema,
          return_code: v.pipe(v.number(), v.integer()),
          return_message: v.string(),
        }),
      ),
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
      v.object({
        start: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              '0',
            ),
            v.metadata({ default: 0 }),
          ),
        ),
        count: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              '10',
            ),
            v.metadata({ default: 10 }),
          ),
        ),
        type: v.optional(v.string()),
        attribute_ids: v.optional(v.string()),
        store_id: v.optional(v.string()),
        lang_id: v.optional(v.string()),
        params: v.optional(v.optional(v.string(), 'id,name,code,type')),
        exclude: v.optional(v.string()),
        response_fields: v.optional(v.string()),
        visible: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        required: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        system: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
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
      v.partial(
        v.object({
          result: v.partial(v.object({ attribute_type: v.array(v.string()) })),
          return_code: v.pipe(v.number(), v.integer()),
          return_message: v.string(),
        }),
      ),
    ),
  postAttributeUnassignGroupJson: oc
    .route({
      method: 'POST',
      path: '/attribute.unassign.group.json',
      tags: ['attribute'],
      description: 'Unassign attribute from group',
      successDescription: 'successful operation',
    })
    .input(v.object({ id: v.string(), group_id: v.string() }))
    .output(
      v.partial(
        v.object({
          result: v.partial(v.object({ unassigned: v.string() })),
          return_code: v.pipe(v.number(), v.integer()),
          return_message: v.string(),
        }),
      ),
    ),
  postAttributeUnassignSetJson: oc
    .route({
      method: 'POST',
      path: '/attribute.unassign.set.json',
      tags: ['attribute'],
      description: 'Unassign attribute from attribute set',
      successDescription: 'successful operation',
    })
    .input(v.object({ id: v.string(), attribute_set_id: v.string() }))
    .output(
      v.partial(
        v.object({
          result: v.partial(v.object({ unassigned: v.string() })),
          return_code: v.pipe(v.number(), v.integer()),
          return_message: v.string(),
        }),
      ),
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
      v.object({
        id: v.string(),
        name: v.string(),
        store_id: v.optional(v.string()),
        lang_id: v.optional(v.string()),
      }),
    )
    .output(
      v.partial(
        v.object({
          result: v.partial(v.object({ updated: v.boolean() })),
          return_code: v.pipe(v.number(), v.integer()),
          return_message: v.string(),
        }),
      ),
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
      v.object({
        id: v.string(),
        store_id: v.optional(v.string()),
        params: v.optional(v.optional(v.string(), 'force_all')),
        exclude: v.optional(v.string()),
        response_fields: v.optional(v.string()),
      }),
    )
    .output(
      v.partial(
        v.object({
          result: BasketSchema,
          return_code: v.pipe(v.number(), v.integer()),
          return_message: v.string(),
        }),
      ),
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
      v.object({
        customer_id: v.string(),
        product_id: v.string(),
        variant_id: v.optional(v.string()),
        quantity: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                v.metadata({ type: 'number' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.finite(),
              ),
              '0',
            ),
            v.metadata({ default: 0 }),
          ),
        ),
        store_id: v.optional(v.string()),
      }),
    )
    .output(
      v.partial(
        v.object({
          result: v.partial(v.object({ added: v.boolean() })),
          return_code: v.pipe(v.number(), v.integer()),
          return_message: v.string(),
        }),
      ),
    ),
  postBasketLiveShippingServiceCreateJson: oc
    .route({
      method: 'POST',
      path: '/basket.live_shipping_service.create.json',
      tags: ['basket'],
      description: 'Create live shipping rate service. (Beta)',
      successDescription: 'successful operation',
    })
    .input(v.object({ store_id: v.optional(v.string()), name: v.string(), callback: v.string() }))
    .output(
      v.partial(
        v.object({
          result: v.partial(v.object({ id: v.pipe(v.number(), v.integer()) })),
          return_code: v.pipe(v.number(), v.integer()),
          return_message: v.string(),
        }),
      ),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          result: v.partial(v.object({ status: v.boolean() })),
          return_code: v.pipe(v.number(), v.integer()),
          return_message: v.string(),
        }),
      ),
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
      v.object({
        store_id: v.optional(v.string()),
        start: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              '0',
            ),
            v.metadata({ default: 0 }),
          ),
        ),
        count: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              '10',
            ),
            v.metadata({ default: 10 }),
          ),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          result: v.partial(
            v.object({ live_shipping_services: v.array(BasketLiveShippingServiceSchema) }),
          ),
          return_code: v.pipe(v.number(), v.integer()),
          return_message: v.string(),
        }),
      ),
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
      v.partial(
        v.object({
          result: v.partial(v.object({ deleted: v.boolean() })),
          return_code: v.pipe(v.number(), v.integer()),
          return_message: v.string(),
        }),
      ),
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
      v.object({
        whitelabel: v.optional(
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
      v.partial(
        v.object({
          result: v.partial(v.object({ updated: v.boolean() })),
          return_code: v.pipe(v.number(), v.integer()),
          return_message: v.string(),
        }),
      ),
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
      v.partial(
        v.object({
          result: v.partial(v.object({ bridge: v.string(), store_key: v.string() })),
          return_code: v.pipe(v.number(), v.integer()),
          return_message: v.string(),
        }),
      ),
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
      v.partial(
        v.object({
          result: v.partial(v.object({ catalog_price_rules_count: v.string() })),
          return_code: v.pipe(v.number(), v.integer()),
          return_message: v.string(),
        }),
      ),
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
      v.object({
        page_cursor: v.optional(v.string()),
        start: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              '0',
            ),
            v.metadata({ default: 0 }),
          ),
        ),
        count: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              '10',
            ),
            v.metadata({ default: 10 }),
          ),
        ),
        ids: v.optional(v.string()),
        params: v.optional(v.optional(v.string(), 'id,name,description')),
        response_fields: v.optional(v.string()),
        exclude: v.optional(v.string()),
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
    .input(v.object({ cache_type: v.string() }))
    .output(
      v.partial(
        v.object({
          result: v.partial(v.object({ cache_cleared: v.string() })),
          return_code: v.pipe(v.number(), v.integer()),
          return_message: v.string(),
        }),
      ),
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
      v.object({
        params: v.optional(v.optional(v.string(), 'store_name,store_url,db_prefix')),
        exclude: v.optional(v.string()),
      }),
    )
    .output(
      v.partial(
        v.object({
          result: v.partial(
            v.object({ db_prefix: v.string(), store_name: v.string(), store_url: v.string() }),
          ),
          return_code: v.pipe(v.number(), v.integer()),
          return_message: v.string(),
        }),
      ),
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
      v.partial(
        v.object({
          result: v.object({}),
          return_code: v.pipe(v.number(), v.integer()),
          return_message: v.string(),
        }),
      ),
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
      v.partial(
        v.object({
          result: v.partial(v.object({ coupon_id: v.string() })),
          return_code: v.pipe(v.number(), v.integer()),
          return_message: v.string(),
        }),
      ),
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
      v.object({
        store_id: v.optional(v.string()),
        coupon_id: v.string(),
        target: v.optional(v.optional(v.string(), 'coupon_prerequisite')),
        entity: v.picklist(['order', 'order_shipping_address', 'product', 'customer']),
        key: v.picklist([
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
        operator: v.picklist(['==', '<', '<=', '>', '>=', 'ONE_OF']),
        value: v.string(),
      }),
    )
    .output(
      v.partial(
        v.object({
          result: v.partial(v.object({ status: v.boolean() })),
          return_code: v.pipe(v.number(), v.integer()),
          return_message: v.string(),
        }),
      ),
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
      v.object({
        store_id: v.optional(v.string()),
        date_start_from: v.optional(v.string()),
        date_start_to: v.optional(v.string()),
        date_end_from: v.optional(v.string()),
        date_end_to: v.optional(v.string()),
        avail: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'true',
          ),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          result: v.partial(v.object({ coupons_count: v.string() })),
          return_code: v.pipe(v.number(), v.integer()),
          return_message: v.string(),
        }),
      ),
    ),
  deleteCartCouponDeleteJson: oc
    .route({
      method: 'DELETE',
      path: '/cart.coupon.delete.json',
      tags: ['cart'],
      description: 'Delete coupon',
      successDescription: 'successful operation',
    })
    .input(v.object({ id: v.string(), store_id: v.optional(v.string()) }))
    .output(
      v.partial(
        v.object({
          result: v.partial(v.object({ deleted: v.string() })),
          return_code: v.pipe(v.number(), v.integer()),
          return_message: v.string(),
        }),
      ),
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
      v.object({
        page_cursor: v.optional(v.string()),
        start: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              '0',
            ),
            v.metadata({ default: 0 }),
          ),
        ),
        count: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              '10',
            ),
            v.metadata({ default: 10 }),
          ),
        ),
        coupons_ids: v.optional(v.string()),
        store_id: v.optional(v.string()),
        date_start_from: v.optional(v.string()),
        date_start_to: v.optional(v.string()),
        date_end_from: v.optional(v.string()),
        date_end_to: v.optional(v.string()),
        avail: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        lang_id: v.optional(v.string()),
        params: v.optional(v.optional(v.string(), 'id,code,name,description')),
        response_fields: v.optional(v.string()),
        exclude: v.optional(v.string()),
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
      v.object({
        cart_id: v.picklist([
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
        store_url: v.string(),
        bridge_url: v.optional(v.string()),
        store_root: v.optional(v.string()),
        store_key: v.optional(v.string()),
        shared_secret: v.optional(v.string()),
        validate_version: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        verify: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'true',
          ),
        ),
        db_tables_prefix: v.optional(v.string()),
        ftp_host: v.optional(v.string()),
        ftp_user: v.optional(v.string()),
        ftp_password: v.optional(v.string()),
        ftp_port: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        ftp_store_dir: v.optional(v.string()),
        apiKey_3dcart: v.optional(v.string()),
        AdminAccount: v.optional(v.string()),
        ApiPath: v.optional(v.string()),
        ApiKey: v.optional(v.string()),
        client_id: v.optional(v.string()),
        accessToken: v.optional(v.string()),
        context: v.optional(v.string()),
        access_token: v.optional(v.string()),
        apiKey_shopify: v.optional(v.string()),
        apiPassword: v.optional(v.string()),
        accessToken_shopify: v.optional(v.string()),
        apiKey: v.optional(v.string()),
        apiUsername: v.optional(v.string()),
        EncryptedPassword: v.optional(v.string()),
        Login: v.optional(v.string()),
        apiUser_adnsf: v.optional(v.string()),
        apiPass: v.optional(v.string()),
        accessKey_scelite: v.optional(v.string()),
        apiKey_scelite: v.optional(v.string()),
        apiSecretKey_scelite: v.optional(v.string()),
        privateKey: v.optional(v.string()),
        appToken: v.optional(v.string()),
        etsy_keystring: v.optional(v.string()),
        etsy_shared_secret: v.optional(v.string()),
        tokenSecret: v.optional(v.string()),
        etsy_client_id: v.string(),
        etsy_refresh_token: v.string(),
        ebay_client_id: v.optional(v.string()),
        ebay_client_secret: v.optional(v.string()),
        ebay_runame: v.optional(v.string()),
        ebay_access_token: v.optional(v.string()),
        ebay_refresh_token: v.optional(v.string()),
        ebay_environment: v.optional(v.optional(v.string(), 'production')),
        ebay_site_id: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              '0',
            ),
            v.metadata({ default: 0 }),
          ),
        ),
        dw_client_id: v.optional(v.string()),
        dw_api_pass: v.optional(v.string()),
        demandware_user_name: v.optional(v.string()),
        demandware_user_password: v.optional(v.string()),
        store_id: v.string(),
        seller_id: v.optional(v.string()),
        amazon_secret_key: v.optional(v.string()),
        amazon_access_key_id: v.optional(v.string()),
        marketplaces_ids: v.optional(v.string()),
        environment: v.optional(v.optional(v.string(), 'production')),
        hybris_client_id: v.optional(v.string()),
        hybris_client_secret: v.optional(v.string()),
        hybris_username: v.optional(v.string()),
        hybris_password: v.optional(v.string()),
        hybris_websites: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        walmart_client_id: v.optional(v.string()),
        walmart_client_secret: v.optional(v.string()),
        walmart_environment: v.optional(v.optional(v.string(), 'production')),
        walmart_channel_type: v.optional(v.string()),
        lightspeed_api_key: v.optional(v.string()),
        lightspeed_api_secret: v.optional(v.string()),
        shopware_access_key: v.optional(v.string()),
        shopware_api_key: v.optional(v.string()),
        shopware_api_secret: v.optional(v.string()),
        commercehq_api_key: v.optional(v.string()),
        commercehq_api_password: v.optional(v.string()),
        '3dcart_private_key': v.optional(v.string()),
        '3dcart_access_token': v.optional(v.string()),
        wc_consumer_key: v.optional(v.string()),
        wc_consumer_secret: v.optional(v.string()),
        magento_consumer_key: v.optional(v.string()),
        magento_consumer_secret: v.optional(v.string()),
        magento_access_token: v.optional(v.string()),
        magento_token_secret: v.optional(v.string()),
        prestashop_webservice_key: v.optional(v.string()),
        wix_app_id: v.optional(v.string()),
        wix_app_secret_key: v.optional(v.string()),
        wix_refresh_token: v.optional(v.string()),
        mercado_libre_app_id: v.optional(v.string()),
        mercado_libre_app_secret_key: v.optional(v.string()),
        mercado_libre_refresh_token: v.optional(v.string()),
        zid_client_id: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        zid_client_secret: v.optional(v.string()),
        zid_access_token: v.optional(v.string()),
        zid_authorization: v.optional(v.string()),
        zid_refresh_token: v.optional(v.string()),
      }),
    )
    .output(
      v.partial(
        v.object({
          result: v.partial(v.object({ store_key: v.string() })),
          return_code: v.pipe(v.number(), v.integer()),
          return_message: v.string(),
        }),
      ),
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
      v.object({
        delete_bridge: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'true',
          ),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          result: v.partial(v.object({ store: v.string() })),
          return_code: v.pipe(v.number(), v.integer()),
          return_message: v.string(),
        }),
      ),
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
      v.object({
        delete_bridge: v.optional(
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
    .output(
      v.partial(
        v.object({
          result: v.partial(v.object({ connection: v.string() })),
          return_code: v.pipe(v.number(), v.integer()),
          return_message: v.string(),
        }),
      ),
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
      v.object({
        amount: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        code: v.optional(v.string()),
        owner_email: v.optional(v.string()),
        recipient_email: v.optional(v.string()),
      }),
    )
    .output(
      v.partial(
        v.object({
          result: v.partial(v.object({ code: v.string(), id: v.string() })),
          return_code: v.pipe(v.number(), v.integer()),
          return_message: v.string(),
        }),
      ),
    ),
  getCartGiftcardCountJson: oc
    .route({
      method: 'GET',
      path: '/cart.giftcard.count.json',
      tags: ['cart'],
      description: 'Get gift cards count.',
      successDescription: 'successful operation',
    })
    .input(v.object({ store_id: v.optional(v.string()) }))
    .output(
      v.partial(
        v.object({
          result: v.partial(v.object({ gift_cards_count: v.string() })),
          return_code: v.pipe(v.number(), v.integer()),
          return_message: v.string(),
        }),
      ),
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
      v.object({
        page_cursor: v.optional(v.string()),
        start: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              '0',
            ),
            v.metadata({ default: 0 }),
          ),
        ),
        count: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              '10',
            ),
            v.metadata({ default: 10 }),
          ),
        ),
        store_id: v.optional(v.string()),
        params: v.optional(v.optional(v.string(), 'id,code,name')),
        response_fields: v.optional(v.string()),
        exclude: v.optional(v.string()),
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
      v.object({
        params: v.optional(v.optional(v.string(), 'store_name,store_url,db_prefix')),
        response_fields: v.optional(v.string()),
        exclude: v.optional(v.string()),
        store_id: v.optional(v.string()),
      }),
    )
    .output(
      v.partial(
        v.object({
          result: CartSchema,
          return_code: v.pipe(v.number(), v.integer()),
          return_message: v.string(),
        }),
      ),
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
      v.partial(
        v.object({
          result: v.partial(
            v.object({
              supported_carts: v.array(
                v.partial(
                  v.object({
                    cart_id: v.string(),
                    cart_name: v.string(),
                    cart_versions: v.string(),
                    params: v.array(v.string()),
                  }),
                ),
              ),
            }),
          ),
          return_code: v.pipe(v.number(), v.integer()),
          return_message: v.string(),
        }),
      ),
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
      v.object({
        entity_id: v.string(),
        entity: v.optional(v.optional(v.string(), 'product')),
        store_id: v.optional(v.string()),
        key: v.optional(v.string()),
        count: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              '10',
            ),
            v.metadata({ default: 10 }),
          ),
        ),
        page_cursor: v.optional(v.string()),
        params: v.optional(v.optional(v.string(), 'key,value')),
        response_fields: v.optional(v.string()),
        exclude: v.optional(v.string()),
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
      v.object({
        entity_id: v.string(),
        entity: v.optional(v.optional(v.string(), 'product')),
        store_id: v.optional(v.string()),
        key: v.string(),
        value: v.string(),
        namespace: v.string(),
      }),
    )
    .output(
      v.partial(
        v.object({
          result: v.partial(v.object({ id: v.string() })),
          return_code: v.pipe(v.number(), v.integer()),
          return_message: v.string(),
        }),
      ),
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
      v.object({
        entity_id: v.string(),
        entity: v.optional(v.optional(v.string(), 'product')),
        store_id: v.optional(v.string()),
        key: v.string(),
        id: v.string(),
      }),
    )
    .output(
      v.partial(
        v.object({
          result: v.partial(v.object({ status: v.boolean() })),
          return_code: v.pipe(v.number(), v.integer()),
          return_message: v.string(),
        }),
      ),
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
      v.partial(
        v.object({
          result: v.partial(v.object({ method: v.array(v.string()) })),
          return_code: v.pipe(v.number(), v.integer()),
          return_message: v.string(),
        }),
      ),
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
      v.object({
        store_key: v.optional(v.string()),
        store_id: v.optional(v.string()),
        start: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              '0',
            ),
            v.metadata({ default: 0 }),
          ),
        ),
        count: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              '10',
            ),
            v.metadata({ default: 10 }),
          ),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          result: v.partial(
            v.object({
              all_plugins: v.pipe(v.number(), v.integer()),
              plugins: v.array(PluginListSchema),
            }),
          ),
          return_code: v.pipe(v.number(), v.integer()),
          return_message: v.string(),
        }),
      ),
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
      v.object({
        name: v.optional(v.string()),
        description: v.optional(v.string()),
        html: v.optional(v.string()),
        src: v.optional(v.string()),
        load_method: v.optional(v.string()),
        scope: v.optional(v.optional(v.string(), 'storefront')),
        store_id: v.optional(v.string()),
      }),
    )
    .output(
      v.partial(
        v.object({
          result: v.partial(v.object({ script_id: v.string() })),
          return_code: v.pipe(v.number(), v.integer()),
          return_message: v.string(),
        }),
      ),
    ),
  deleteCartScriptDeleteJson: oc
    .route({
      method: 'DELETE',
      path: '/cart.script.delete.json',
      tags: ['cart'],
      description: 'Remove script from the storefront',
      successDescription: 'successful operation',
    })
    .input(v.object({ id: v.string(), store_id: v.optional(v.string()) }))
    .output(
      v.partial(
        v.object({
          result: v.partial(v.object({ deleted: v.boolean() })),
          return_code: v.pipe(v.number(), v.integer()),
          return_message: v.string(),
        }),
      ),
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
      v.object({
        page_cursor: v.optional(v.string()),
        start: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              '0',
            ),
            v.metadata({ default: 0 }),
          ),
        ),
        count: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              '10',
            ),
            v.metadata({ default: 10 }),
          ),
        ),
        created_from: v.optional(v.string()),
        created_to: v.optional(v.string()),
        modified_from: v.optional(v.string()),
        modified_to: v.optional(v.string()),
        script_ids: v.optional(v.string()),
        store_id: v.optional(v.string()),
        params: v.optional(v.optional(v.string(), 'id,name,description')),
        response_fields: v.optional(v.string()),
        exclude: v.optional(v.string()),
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
      v.object({
        store_id: v.optional(v.string()),
        start: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              '0',
            ),
            v.metadata({ default: 0 }),
          ),
        ),
        count: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              '10',
            ),
            v.metadata({ default: 10 }),
          ),
        ),
        params: v.optional(v.optional(v.string(), 'id,name,enabled')),
        response_fields: v.optional(v.string()),
        exclude: v.optional(v.string()),
      }),
    )
    .output(
      v.partial(
        v.object({
          result: CartShippingZoneSchema,
          return_code: v.pipe(v.number(), v.integer()),
          return_message: v.string(),
        }),
      ),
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
      v.object({
        validate_version: v.optional(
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
    .output(
      v.partial(
        v.object({
          result: v.partial(v.object({ status: v.string() })),
          return_code: v.pipe(v.number(), v.integer()),
          return_message: v.string(),
        }),
      ),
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
      v.object({
        name: v.string(),
        parent_id: v.optional(v.string()),
        stores_ids: v.optional(v.optional(v.string(), '0')),
        store_id: v.optional(v.string()),
        lang_id: v.optional(v.string()),
        avail: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'true',
          ),
        ),
        sort_order: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              '0',
            ),
            v.metadata({ default: 0 }),
          ),
        ),
        created_time: v.optional(v.string()),
        modified_time: v.optional(v.string()),
        description: v.optional(v.string()),
        meta_title: v.optional(v.string()),
        meta_description: v.optional(v.string()),
        meta_keywords: v.optional(v.string()),
        seo_url: v.optional(v.string()),
      }),
    )
    .output(
      v.partial(
        v.object({
          result: v.partial(v.object({ category_id: v.string() })),
          return_code: v.pipe(v.number(), v.integer()),
          return_message: v.string(),
        }),
      ),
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
      v.object({
        product_id: v.string(),
        category_id: v.string(),
        store_id: v.optional(v.string()),
      }),
    )
    .output(
      v.partial(
        v.object({
          result: v.object({}),
          return_code: v.pipe(v.number(), v.integer()),
          return_message: v.string(),
        }),
      ),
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
      v.object({
        parent_id: v.optional(v.string()),
        store_id: v.optional(v.string()),
        lang_id: v.optional(v.string()),
        created_from: v.optional(v.string()),
        created_to: v.optional(v.string()),
        modified_from: v.optional(v.string()),
        modified_to: v.optional(v.string()),
        avail: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'true',
          ),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          result: v.partial(v.object({ categories_count: v.pipe(v.number(), v.integer()) })),
          return_code: v.pipe(v.number(), v.integer()),
          return_message: v.string(),
        }),
      ),
    ),
  deleteCategoryDeleteJson: oc
    .route({
      method: 'DELETE',
      path: '/category.delete.json',
      tags: ['category'],
      description: 'Delete category in store',
      successDescription: 'successful operation',
    })
    .input(v.object({ id: v.string() }))
    .output(
      v.partial(
        v.object({
          result: v.partial(v.object({ deleted: v.boolean() })),
          return_code: v.pipe(v.number(), v.integer()),
          return_message: v.string(),
        }),
      ),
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
      v.object({
        find_value: v.string(),
        find_where: v.optional(v.optional(v.string(), 'name')),
        find_params: v.optional(v.optional(v.string(), 'whole_words')),
        store_id: v.optional(v.string()),
        lang_id: v.optional(v.string()),
      }),
    )
    .output(
      v.partial(
        v.object({
          result: v.partial(
            v.object({
              category: v.array(
                v.partial(v.object({ description: v.string(), id: v.string(), name: v.string() })),
              ),
            }),
          ),
          return_code: v.pipe(v.number(), v.integer()),
          return_message: v.string(),
        }),
      ),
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
      v.object({
        category_id: v.string(),
        image_name: v.string(),
        url: v.string(),
        label: v.optional(v.string()),
        mime: v.optional(v.string()),
        type: v.picklist(['base', 'thumbnail']),
        position: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              '0',
            ),
            v.metadata({ default: 0 }),
          ),
        ),
        store_id: v.optional(v.string()),
      }),
    )
    .output(
      v.partial(
        v.object({
          result: v.partial(v.object({ image_path: v.string() })),
          return_code: v.pipe(v.number(), v.integer()),
          return_message: v.string(),
        }),
      ),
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
      v.object({ category_id: v.string(), image_id: v.string(), store_id: v.optional(v.string()) }),
    )
    .output(
      v.partial(
        v.object({
          result: v.partial(v.object({ deleted: v.string() })),
          return_code: v.pipe(v.number(), v.integer()),
          return_message: v.string(),
        }),
      ),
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
      v.object({
        id: v.string(),
        params: v.optional(v.optional(v.string(), 'id,parent_id,name,description')),
        response_fields: v.optional(v.string()),
        exclude: v.optional(v.string()),
        store_id: v.optional(v.string()),
        lang_id: v.optional(v.string()),
      }),
    )
    .output(
      v.partial(
        v.object({
          result: CategorySchema,
          return_code: v.pipe(v.number(), v.integer()),
          return_message: v.string(),
        }),
      ),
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
      v.object({
        start: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              '0',
            ),
            v.metadata({ default: 0 }),
          ),
        ),
        count: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              '10',
            ),
            v.metadata({ default: 10 }),
          ),
        ),
        page_cursor: v.optional(v.string()),
        parent_id: v.optional(v.string()),
        params: v.optional(v.optional(v.string(), 'id,parent_id,name,description')),
        response_fields: v.optional(v.string()),
        exclude: v.optional(v.string()),
        store_id: v.optional(v.string()),
        lang_id: v.optional(v.string()),
        created_from: v.optional(v.string()),
        created_to: v.optional(v.string()),
        modified_from: v.optional(v.string()),
        modified_to: v.optional(v.string()),
        avail: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'true',
          ),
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
      v.object({
        category_id: v.string(),
        product_id: v.string(),
        store_id: v.optional(v.string()),
      }),
    )
    .output(
      v.partial(
        v.object({
          result: v.object({}),
          return_code: v.pipe(v.number(), v.integer()),
          return_message: v.string(),
        }),
      ),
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
      v.object({
        id: v.string(),
        name: v.optional(v.string()),
        parent_id: v.optional(v.string()),
        stores_ids: v.optional(v.optional(v.string(), '0')),
        avail: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        sort_order: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        modified_time: v.optional(v.string()),
        description: v.optional(v.string()),
        meta_title: v.optional(v.string()),
        meta_description: v.optional(v.string()),
        meta_keywords: v.optional(v.string()),
        seo_url: v.optional(v.string()),
        lang_id: v.optional(v.string()),
        store_id: v.optional(v.string()),
      }),
    )
    .output(
      v.partial(
        v.object({
          result: v.partial(v.object({ updated_items: v.pipe(v.number(), v.integer()) })),
          return_code: v.pipe(v.number(), v.integer()),
          return_message: v.string(),
        }),
      ),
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
      v.partial(
        v.object({
          result: v.partial(v.object({ customer_id: v.string() })),
          return_code: v.pipe(v.number(), v.integer()),
          return_message: v.string(),
        }),
      ),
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
      v.object({
        count: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              '10',
            ),
            v.metadata({ default: 10 }),
          ),
        ),
        page_cursor: v.optional(v.string()),
        customer_id: v.string(),
        store_id: v.optional(v.string()),
        lang_id: v.optional(v.string()),
        params: v.optional(v.optional(v.string(), 'force_all')),
        exclude: v.optional(v.string()),
        response_fields: v.optional(v.string()),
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
      v.object({
        group_id: v.optional(v.string()),
        created_from: v.optional(v.string()),
        created_to: v.optional(v.string()),
        modified_from: v.optional(v.string()),
        modified_to: v.optional(v.string()),
        store_id: v.optional(v.string()),
        customer_list_id: v.optional(v.string()),
        avail: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'true',
          ),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          result: v.partial(v.object({ customers_count: v.pipe(v.number(), v.integer()) })),
          return_code: v.pipe(v.number(), v.integer()),
          return_message: v.string(),
        }),
      ),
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
      v.object({
        find_value: v.string(),
        find_where: v.optional(v.optional(v.string(), 'email')),
        find_params: v.optional(v.optional(v.string(), 'whole_words')),
        store_id: v.optional(v.string()),
      }),
    )
    .output(
      v.partial(
        v.object({
          result: v.partial(
            v.object({
              email: v.string(),
              first_name: v.string(),
              id: v.string(),
              last_name: v.string(),
            }),
          ),
          return_code: v.pipe(v.number(), v.integer()),
          return_message: v.string(),
        }),
      ),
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
      v.object({
        name: v.string(),
        store_id: v.optional(v.string()),
        stores_ids: v.optional(v.string()),
      }),
    )
    .output(
      v.partial(
        v.object({
          result: v.object({}),
          return_code: v.pipe(v.number(), v.integer()),
          return_message: v.string(),
        }),
      ),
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
      v.object({
        page_cursor: v.optional(v.string()),
        start: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              '0',
            ),
            v.metadata({ default: 0 }),
          ),
        ),
        count: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              '10',
            ),
            v.metadata({ default: 10 }),
          ),
        ),
        store_id: v.optional(v.string()),
        lang_id: v.optional(v.string()),
        group_ids: v.optional(v.string()),
        params: v.optional(v.optional(v.string(), 'id,name,additional_fields')),
        exclude: v.optional(v.string()),
        response_fields: v.optional(v.string()),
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
      v.object({
        id: v.string(),
        params: v.optional(v.optional(v.string(), 'id,email,first_name,last_name')),
        response_fields: v.optional(v.string()),
        exclude: v.optional(v.string()),
        store_id: v.optional(v.string()),
      }),
    )
    .output(
      v.partial(
        v.object({
          result: CustomerSchema,
          return_code: v.pipe(v.number(), v.integer()),
          return_message: v.string(),
        }),
      ),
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
      v.object({
        page_cursor: v.optional(v.string()),
        start: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              '0',
            ),
            v.metadata({ default: 0 }),
          ),
        ),
        count: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              '10',
            ),
            v.metadata({ default: 10 }),
          ),
        ),
        created_from: v.optional(v.string()),
        created_to: v.optional(v.string()),
        modified_from: v.optional(v.string()),
        modified_to: v.optional(v.string()),
        params: v.optional(v.optional(v.string(), 'id,email,first_name,last_name')),
        response_fields: v.optional(v.string()),
        exclude: v.optional(v.string()),
        group_id: v.optional(v.string()),
        store_id: v.optional(v.string()),
        customer_list_id: v.optional(v.string()),
        avail: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'true',
          ),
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
      v.object({
        id: v.string(),
        group_id: v.optional(v.string()),
        group_ids: v.optional(v.string()),
        first_name: v.optional(v.string()),
        last_name: v.optional(v.string()),
        news_letter_subscription: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        tags: v.optional(v.string()),
        'address_book_id_{x}': v.optional(v.string()),
        'address_book_first_name_{x}': v.optional(v.string()),
        'address_book_last_name_{x}': v.optional(v.string()),
        'address_book_company_{x}': v.optional(v.string()),
        'address_book_phone_{x}': v.optional(v.string()),
        'address_book_address1_{x}': v.optional(v.string()),
        'address_book_address2_{x}': v.optional(v.string()),
        'address_book_city_{x}': v.optional(v.string()),
        'address_book_country_{x}': v.optional(v.string()),
        'address_book_state_{x}': v.optional(v.string()),
        'address_book_postcode_{x}': v.optional(v.string()),
      }),
    )
    .output(
      v.partial(
        v.object({
          result: v.partial(v.object({ updated: v.string() })),
          return_code: v.pipe(v.number(), v.integer()),
          return_message: v.string(),
        }),
      ),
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
      v.object({
        customer_id: v.optional(v.string()),
        customer_email: v.optional(v.string()),
        created_to: v.optional(v.string()),
        created_from: v.optional(v.string()),
        modified_to: v.optional(v.string()),
        modified_from: v.optional(v.string()),
        skip_empty_email: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        store_id: v.optional(v.string()),
        page_cursor: v.optional(v.string()),
        count: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              '10',
            ),
            v.metadata({ default: 10 }),
          ),
        ),
        start: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              '0',
            ),
            v.metadata({ default: 0 }),
          ),
        ),
        params: v.optional(v.optional(v.string(), 'customer,totals,items')),
        response_fields: v.optional(v.string()),
        exclude: v.optional(v.string()),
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
      v.partial(
        v.object({
          result: v.partial(v.object({ order_id: v.string() })),
          return_code: v.pipe(v.number(), v.integer()),
          return_message: v.string(),
        }),
      ),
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
      v.object({
        customer_id: v.optional(v.string()),
        customer_email: v.optional(v.string()),
        order_status: v.optional(v.string()),
        order_status_ids: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        created_to: v.optional(v.string()),
        created_from: v.optional(v.string()),
        modified_to: v.optional(v.string()),
        modified_from: v.optional(v.string()),
        store_id: v.optional(v.string()),
        ids: v.optional(v.string()),
        order_ids: v.optional(v.string()),
        ebay_order_status: v.optional(v.string()),
        financial_status: v.optional(v.string()),
        fulfillment_status: v.optional(v.string()),
        shipping_method: v.optional(v.string()),
        delivery_method: v.optional(v.string()),
        ship_node_type: v.optional(v.string()),
      }),
    )
    .output(
      v.partial(
        v.object({
          result: v.partial(v.object({ orders_count: v.pipe(v.number(), v.integer()) })),
          return_code: v.pipe(v.number(), v.integer()),
          return_message: v.string(),
        }),
      ),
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
      v.partial(
        v.object({
          result: v.partial(
            v.object({
              order_financial_statuses: v.array(
                v.partial(v.object({ id: v.string(), name: v.string() })),
              ),
            }),
          ),
          return_code: v.pipe(v.number(), v.integer()),
          return_message: v.string(),
        }),
      ),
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
      v.object({
        customer_id: v.optional(v.string()),
        customer_email: v.optional(v.string()),
        order_status: v.optional(v.string()),
        start: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              '0',
            ),
            v.metadata({ default: 0 }),
          ),
        ),
        count: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              '10',
            ),
            v.metadata({ default: 10 }),
          ),
        ),
        params: v.optional(
          v.optional(v.string(), 'order_id,customer,totals,address,items,bundles,status'),
        ),
        exclude: v.optional(v.string()),
        created_to: v.optional(v.string()),
        created_from: v.optional(v.string()),
        modified_to: v.optional(v.string()),
        modified_from: v.optional(v.string()),
        financial_status: v.optional(v.string()),
      }),
    )
    .output(
      v.partial(
        v.object({
          result: v.partial(v.object({ order: v.array(OrderSchema) })),
          return_code: v.pipe(v.number(), v.integer()),
          return_message: v.string(),
        }),
      ),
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
      v.partial(
        v.object({
          result: v.partial(
            v.object({
              order_fulfillment_statuses: v.array(
                v.partial(v.object({ id: v.string(), name: v.string() })),
              ),
            }),
          ),
          return_code: v.pipe(v.number(), v.integer()),
          return_message: v.string(),
        }),
      ),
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
      v.object({
        order_id: v.optional(v.string()),
        id: v.optional(v.string()),
        params: v.optional(
          v.optional(v.string(), 'order_id,customer,totals,address,items,bundles,status'),
        ),
        response_fields: v.optional(v.string()),
        exclude: v.optional(v.string()),
        store_id: v.optional(v.string()),
        enable_cache: v.optional(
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
    .output(
      v.partial(
        v.object({
          result: OrderSchema,
          return_code: v.pipe(v.number(), v.integer()),
          return_message: v.string(),
        }),
      ),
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
      v.object({
        customer_id: v.optional(v.string()),
        customer_email: v.optional(v.string()),
        phone: v.optional(v.string()),
        order_status: v.optional(v.string()),
        order_status_ids: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        start: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              '0',
            ),
            v.metadata({ default: 0 }),
          ),
        ),
        count: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              '10',
            ),
            v.metadata({ default: 10 }),
          ),
        ),
        page_cursor: v.optional(v.string()),
        sort_by: v.optional(v.optional(v.string(), 'order_id')),
        sort_direction: v.optional(v.optional(v.string(), 'asc')),
        params: v.optional(
          v.optional(v.string(), 'order_id,customer,totals,address,items,bundles,status'),
        ),
        response_fields: v.optional(v.string()),
        exclude: v.optional(v.string()),
        created_to: v.optional(v.string()),
        created_from: v.optional(v.string()),
        modified_to: v.optional(v.string()),
        modified_from: v.optional(v.string()),
        store_id: v.optional(v.string()),
        ids: v.optional(v.string()),
        order_ids: v.optional(v.string()),
        ebay_order_status: v.optional(v.string()),
        basket_id: v.optional(v.string()),
        financial_status: v.optional(v.string()),
        fulfillment_status: v.optional(v.string()),
        shipping_method: v.optional(v.string()),
        skip_order_ids: v.optional(v.string()),
        since_id: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        is_deleted: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        shipping_country_iso3: v.optional(v.string()),
        enable_cache: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        delivery_method: v.optional(v.string()),
        ship_node_type: v.optional(v.string()),
        currency_id: v.optional(v.string()),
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
      v.partial(
        v.object({
          result: v.partial(v.object({ refund_id: v.string() })),
          return_code: v.pipe(v.number(), v.integer()),
          return_message: v.string(),
        }),
      ),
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
      v.partial(
        v.object({
          result: v.partial(v.object({ shipment_id: v.string() })),
          return_code: v.pipe(v.number(), v.integer()),
          return_message: v.string(),
        }),
      ),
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
      v.object({ shipment_id: v.string(), order_id: v.string(), store_id: v.optional(v.string()) }),
    )
    .output(
      v.partial(
        v.object({
          result: v.partial(v.object({ status: v.pipe(v.number(), v.integer()) })),
          return_code: v.pipe(v.number(), v.integer()),
          return_message: v.string(),
        }),
      ),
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
      v.object({
        id: v.string(),
        order_id: v.string(),
        start: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              '0',
            ),
            v.metadata({ default: 0 }),
          ),
        ),
        params: v.optional(v.optional(v.string(), 'id,order_id,items,tracking_numbers')),
        response_fields: v.optional(v.string()),
        exclude: v.optional(v.string()),
        store_id: v.optional(v.string()),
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
      v.object({
        order_id: v.string(),
        page_cursor: v.optional(v.string()),
        start: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              '0',
            ),
            v.metadata({ default: 0 }),
          ),
        ),
        count: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              '10',
            ),
            v.metadata({ default: 10 }),
          ),
        ),
        params: v.optional(v.optional(v.string(), 'id,order_id,items,tracking_numbers')),
        response_fields: v.optional(v.string()),
        exclude: v.optional(v.string()),
        created_from: v.optional(v.string()),
        created_to: v.optional(v.string()),
        modified_from: v.optional(v.string()),
        modified_to: v.optional(v.string()),
        store_id: v.optional(v.string()),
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
      v.partial(
        v.object({
          result: v.partial(v.object({ tracking_id: v.string() })),
          return_code: v.pipe(v.number(), v.integer()),
          return_message: v.string(),
        }),
      ),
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
      v.partial(
        v.object({
          result: v.partial(v.object({ updated_items: v.pipe(v.number(), v.integer()) })),
          return_code: v.pipe(v.number(), v.integer()),
          return_message: v.string(),
        }),
      ),
    ),
  getOrderStatusListJson: oc
    .route({
      method: 'GET',
      path: '/order.status.list.json',
      tags: ['order'],
      description: 'Retrieve list of statuses',
      successDescription: 'successful operation',
    })
    .input(v.object({ store_id: v.optional(v.string()) }))
    .output(
      v.partial(
        v.object({
          result: v.partial(
            v.object({
              cart_order_statuses: v.array(
                v.partial(v.object({ id: v.string(), name: v.string() })),
              ),
            }),
          ),
          return_code: v.pipe(v.number(), v.integer()),
          return_message: v.string(),
        }),
      ),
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
      v.object({
        count: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              '10',
            ),
            v.metadata({ default: 10 }),
          ),
        ),
        order_ids: v.string(),
        store_id: v.optional(v.string()),
        params: v.optional(v.optional(v.string(), 'id,order_id,amount,description')),
        response_fields: v.optional(v.string()),
        exclude: v.optional(v.string()),
        page_cursor: v.optional(v.string()),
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
      v.object({
        order_id: v.string(),
        store_id: v.optional(v.string()),
        order_status: v.optional(v.string()),
        comment: v.optional(v.string()),
        admin_comment: v.optional(v.string()),
        admin_private_comment: v.optional(v.string()),
        date_modified: v.optional(v.string()),
        date_finished: v.optional(v.string()),
        financial_status: v.optional(v.string()),
        fulfillment_status: v.optional(v.string()),
        order_payment_method: v.optional(v.string()),
        send_notifications: v.optional(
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
    .output(
      v.partial(
        v.object({
          result: v.partial(v.object({ updated_items: v.pipe(v.number(), v.integer()) })),
          return_code: v.pipe(v.number(), v.integer()),
          return_message: v.string(),
        }),
      ),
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
      v.partial(
        v.object({
          result: v.partial(v.object({ product_id: v.string() })),
          return_code: v.pipe(v.number(), v.integer()),
          return_message: v.string(),
        }),
      ),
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
      v.object({
        product_id: v.string(),
        attribute_id: v.optional(v.string()),
        variant_id: v.optional(v.string()),
        page_cursor: v.optional(v.string()),
        start: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              '0',
            ),
            v.metadata({ default: 0 }),
          ),
        ),
        count: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              '10',
            ),
            v.metadata({ default: 10 }),
          ),
        ),
        attribute_group_id: v.optional(v.string()),
        set_name: v.optional(v.string()),
        lang_id: v.optional(v.string()),
        store_id: v.optional(v.string()),
        sort_by: v.optional(v.optional(v.string(), 'attribute_id')),
        sort_direction: v.optional(v.optional(v.string(), 'asc')),
        params: v.optional(v.optional(v.string(), 'attribute_id,name')),
        response_fields: v.optional(v.string()),
        exclude: v.optional(v.string()),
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
      v.object({
        product_id: v.string(),
        attribute_id: v.optional(v.string()),
        attribute_group_id: v.optional(v.string()),
        attribute_name: v.optional(v.string()),
        value: v.optional(v.string()),
        value_id: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        lang_id: v.optional(v.string()),
        store_id: v.optional(v.string()),
      }),
    )
    .output(
      v.partial(
        v.object({
          result: v.partial(
            v.object({ attribute_id: v.string(), product_id: v.string(), value_id: v.string() }),
          ),
          return_code: v.pipe(v.number(), v.integer()),
          return_message: v.string(),
        }),
      ),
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
      v.object({
        product_id: v.string(),
        attribute_id: v.string(),
        store_id: v.optional(v.string()),
        include_default: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        reindex: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'true',
          ),
        ),
        clear_cache: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'true',
          ),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          result: v.partial(v.object({ success: v.string() })),
          return_code: v.pipe(v.number(), v.integer()),
          return_message: v.string(),
        }),
      ),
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
      v.object({
        start: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              '0',
            ),
            v.metadata({ default: 0 }),
          ),
        ),
        count: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              '10',
            ),
            v.metadata({ default: 10 }),
          ),
        ),
        params: v.optional(v.optional(v.string(), 'id,name,short_description,active,url')),
        brand_ids: v.optional(v.string()),
        exclude: v.optional(v.string()),
        store_id: v.optional(v.string()),
        lang_id: v.optional(v.string()),
        created_from: v.optional(v.string()),
        created_to: v.optional(v.string()),
        modified_from: v.optional(v.string()),
        modified_to: v.optional(v.string()),
        response_fields: v.optional(v.string()),
      }),
    )
    .output(
      v.partial(
        v.object({
          result: v.partial(v.object({ product: v.array(BrandSchema) })),
          return_code: v.pipe(v.number(), v.integer()),
          return_message: v.string(),
        }),
      ),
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
      v.object({
        find_value: v.string(),
        find_where: v.optional(v.optional(v.string(), 'name')),
        find_params: v.optional(v.optional(v.string(), 'whole_words')),
        store_id: v.optional(v.string()),
      }),
    )
    .output(
      v.partial(
        v.object({
          result: v.partial(v.object({ children: v.any() })),
          return_code: v.pipe(v.number(), v.integer()),
          return_message: v.string(),
        }),
      ),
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
      v.object({
        params: v.optional(v.optional(v.string(), 'force_all')),
        response_fields: v.optional(v.string()),
        exclude: v.optional(v.string()),
        product_id: v.string(),
        id: v.string(),
        store_id: v.optional(v.string()),
        lang_id: v.optional(v.string()),
        currency_id: v.optional(v.string()),
      }),
    )
    .output(
      v.partial(
        v.object({
          result: ChildSchema,
          return_code: v.pipe(v.number(), v.integer()),
          return_message: v.string(),
        }),
      ),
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
      v.object({
        page_cursor: v.optional(v.string()),
        start: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              '0',
            ),
            v.metadata({ default: 0 }),
          ),
        ),
        count: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              '10',
            ),
            v.metadata({ default: 10 }),
          ),
        ),
        params: v.optional(v.optional(v.string(), 'force_all')),
        response_fields: v.optional(v.string()),
        exclude: v.optional(v.string()),
        created_from: v.optional(v.string()),
        created_to: v.optional(v.string()),
        modified_from: v.optional(v.string()),
        modified_to: v.optional(v.string()),
        product_id: v.optional(v.string()),
        product_ids: v.optional(v.string()),
        store_id: v.optional(v.string()),
        lang_id: v.optional(v.string()),
        currency_id: v.optional(v.string()),
        avail_sale: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        report_request_id: v.optional(v.string()),
        disable_report_cache: v.optional(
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
      v.object({
        category_id: v.optional(v.string()),
        created_from: v.optional(v.string()),
        created_to: v.optional(v.string()),
        modified_from: v.optional(v.string()),
        modified_to: v.optional(v.string()),
        avail_view: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        avail_sale: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        store_id: v.optional(v.string()),
        lang_id: v.optional(v.string()),
        product_ids: v.optional(v.string()),
        report_request_id: v.optional(v.string()),
        disable_report_cache: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        brand_name: v.optional(v.string()),
        product_attributes: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        status: v.optional(v.string()),
        type: v.optional(v.string()),
      }),
    )
    .output(
      v.partial(
        v.object({
          result: v.partial(v.object({ products_count: v.pipe(v.number(), v.integer()) })),
          return_code: v.pipe(v.number(), v.integer()),
          return_message: v.string(),
        }),
      ),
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
      v.object({
        iso3: v.string(),
        rate: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        name: v.optional(v.string()),
        avail: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'true',
          ),
        ),
        symbol_left: v.optional(v.string()),
        symbol_right: v.optional(v.string()),
        default: v.optional(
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
    .output(
      v.partial(
        v.object({
          result: v.partial(v.object({ currency_id: v.string() })),
          return_code: v.pipe(v.number(), v.integer()),
          return_message: v.string(),
        }),
      ),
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
      v.object({
        start: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              '0',
            ),
            v.metadata({ default: 0 }),
          ),
        ),
        count: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              '10',
            ),
            v.metadata({ default: 10 }),
          ),
        ),
        params: v.optional(v.optional(v.string(), 'name,iso3,default,avail')),
        page_cursor: v.optional(v.string()),
        exclude: v.optional(v.string()),
        response_fields: v.optional(v.string()),
        default: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        avail: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          result: v.partial(v.object({ currency: v.array(CurrencySchema) })),
          return_code: v.pipe(v.number(), v.integer()),
          return_message: v.string(),
        }),
      ),
    ),
  deleteProductDeleteJson: oc
    .route({
      method: 'DELETE',
      path: '/product.delete.json',
      tags: ['product'],
      description: 'Product delete',
      successDescription: 'successful operation',
    })
    .input(v.object({ id: v.string() }))
    .output(
      v.partial(
        v.object({
          result: v.partial(v.object({ delete_items: v.pipe(v.number(), v.integer()) })),
          return_code: v.pipe(v.number(), v.integer()),
          return_message: v.string(),
        }),
      ),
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
      v.partial(
        v.object({
          result: v.object({}),
          return_code: v.pipe(v.number(), v.integer()),
          return_message: v.string(),
        }),
      ),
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
      v.object({
        find_value: v.string(),
        find_where: v.optional(v.optional(v.string(), 'name')),
        find_params: v.optional(v.optional(v.string(), 'whole_words')),
        find_what: v.optional(v.optional(v.string(), 'product')),
        lang_id: v.optional(v.string()),
        store_id: v.optional(v.string()),
      }),
    )
    .output(
      v.partial(
        v.object({
          result: v.partial(
            v.object({
              product: v.array(
                v.partial(
                  v.object({
                    description: v.string(),
                    id: v.string(),
                    name: v.string(),
                    price: v.number(),
                  }),
                ),
              ),
            }),
          ),
          return_code: v.pipe(v.number(), v.integer()),
          return_message: v.string(),
        }),
      ),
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
      v.partial(
        v.object({
          result: v.partial(v.object({ id: v.string(), image_path: v.string() })),
          return_code: v.pipe(v.number(), v.integer()),
          return_message: v.string(),
        }),
      ),
    ),
  deleteProductImageDeleteJson: oc
    .route({
      method: 'DELETE',
      path: '/product.image.delete.json',
      tags: ['product'],
      description: 'Delete image',
      successDescription: 'successful operation',
    })
    .input(v.object({ product_id: v.string(), id: v.string(), store_id: v.optional(v.string()) }))
    .output(
      v.partial(
        v.object({
          result: v.partial(v.object({ deleted: v.string() })),
          return_code: v.pipe(v.number(), v.integer()),
          return_message: v.string(),
        }),
      ),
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
      v.object({
        product_id: v.string(),
        image_name: v.optional(v.string()),
        type: v.optional(v.optional(v.string(), 'additional')),
        label: v.optional(v.string()),
        position: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        id: v.string(),
        store_id: v.optional(v.string()),
        lang_id: v.optional(v.string()),
        hidden: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          result: v.partial(v.object({ updated: v.string() })),
          return_code: v.pipe(v.number(), v.integer()),
          return_message: v.string(),
        }),
      ),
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
      v.object({
        id: v.string(),
        params: v.optional(v.optional(v.string(), 'id,name,description,price,categories_ids')),
        response_fields: v.optional(v.string()),
        exclude: v.optional(v.string()),
        store_id: v.optional(v.string()),
        lang_id: v.optional(v.string()),
        currency_id: v.optional(v.string()),
        report_request_id: v.optional(v.string()),
        disable_report_cache: v.optional(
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
    .output(
      v.partial(
        v.object({
          result: ProductSchema,
          return_code: v.pipe(v.number(), v.integer()),
          return_message: v.string(),
        }),
      ),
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
      v.object({
        page_cursor: v.optional(v.string()),
        start: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              '0',
            ),
            v.metadata({ default: 0 }),
          ),
        ),
        count: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              '10',
            ),
            v.metadata({ default: 10 }),
          ),
        ),
        params: v.optional(v.optional(v.string(), 'id,name,description,price,categories_ids')),
        response_fields: v.optional(v.string()),
        exclude: v.optional(v.string()),
        category_id: v.optional(v.string()),
        created_from: v.optional(v.string()),
        created_to: v.optional(v.string()),
        modified_from: v.optional(v.string()),
        modified_to: v.optional(v.string()),
        avail_view: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        avail_sale: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        store_id: v.optional(v.string()),
        lang_id: v.optional(v.string()),
        currency_id: v.optional(v.string()),
        product_ids: v.optional(v.string()),
        since_id: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        report_request_id: v.optional(v.string()),
        disable_report_cache: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        sort_by: v.optional(v.optional(v.string(), 'id')),
        sort_direction: v.optional(v.optional(v.string(), 'asc')),
        sku: v.optional(v.string()),
        disable_cache: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        brand_name: v.optional(v.string()),
        product_attributes: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        status: v.optional(v.string()),
        type: v.optional(v.string()),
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
    .input(v.object({ product_id: v.string(), manufacturer: v.string() }))
    .output(
      v.partial(
        v.object({
          result: v.partial(v.object({ manufacturer_id: v.string() })),
          return_code: v.pipe(v.number(), v.integer()),
          return_message: v.string(),
        }),
      ),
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
      v.object({
        name: v.string(),
        type: v.picklist([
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
        product_id: v.optional(v.string()),
        default_option_value: v.optional(v.string()),
        option_values: v.optional(v.string()),
        description: v.optional(v.string()),
        avail: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'true',
          ),
        ),
        sort_order: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              '0',
            ),
            v.metadata({ default: 0 }),
          ),
        ),
        required: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        clear_cache: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'true',
          ),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          result: v.partial(v.object({ option_id: v.string(), product_option_id: v.string() })),
          return_code: v.pipe(v.number(), v.integer()),
          return_message: v.string(),
        }),
      ),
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
      v.object({
        product_id: v.string(),
        option_id: v.string(),
        required: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        sort_order: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              '0',
            ),
            v.metadata({ default: 0 }),
          ),
        ),
        option_values: v.optional(v.string()),
        clear_cache: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'true',
          ),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          result: v.partial(v.object({ product_option_id: v.string() })),
          return_code: v.pipe(v.number(), v.integer()),
          return_message: v.string(),
        }),
      ),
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
      v.object({
        start: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              '0',
            ),
            v.metadata({ default: 0 }),
          ),
        ),
        count: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              '10',
            ),
            v.metadata({ default: 10 }),
          ),
        ),
        params: v.optional(v.optional(v.string(), 'id,name,description')),
        exclude: v.optional(v.string()),
        response_fields: v.optional(v.string()),
        product_id: v.optional(v.string()),
        lang_id: v.optional(v.string()),
        store_id: v.optional(v.string()),
      }),
    )
    .output(
      v.partial(
        v.object({
          result: v.partial(v.object({ option: v.array(ProductOptionSchema) })),
          return_code: v.pipe(v.number(), v.integer()),
          return_message: v.string(),
        }),
      ),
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
      v.object({
        product_id: v.string(),
        option_id: v.string(),
        option_value: v.string(),
        sort_order: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              '0',
            ),
            v.metadata({ default: 0 }),
          ),
        ),
        clear_cache: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'true',
          ),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          result: v.partial(v.object({ option_value_id: v.string() })),
          return_code: v.pipe(v.number(), v.integer()),
          return_message: v.string(),
        }),
      ),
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
      v.object({
        product_option_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        option_value_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        clear_cache: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'true',
          ),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          result: v.partial(v.object({ product_option_value_id: v.string() })),
          return_code: v.pipe(v.number(), v.integer()),
          return_message: v.string(),
        }),
      ),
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
      v.object({
        product_id: v.string(),
        option_id: v.string(),
        option_value_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        option_value: v.string(),
        price: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        quantity: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        clear_cache: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'true',
          ),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          result: v.partial(v.object({ updated_items: v.pipe(v.number(), v.integer()) })),
          return_code: v.pipe(v.number(), v.integer()),
          return_message: v.string(),
        }),
      ),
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
      v.partial(
        v.object({
          result: v.partial(v.object({ status: v.string() })),
          return_code: v.pipe(v.number(), v.integer()),
          return_message: v.string(),
        }),
      ),
    ),
  deleteProductPriceDeleteJson: oc
    .route({
      method: 'DELETE',
      path: '/product.price.delete.json',
      tags: ['product'],
      description: 'Delete some prices of the product',
      successDescription: 'successful operation',
    })
    .input(v.object({ product_id: v.string(), group_prices: v.optional(v.string()) }))
    .output(
      v.partial(
        v.object({
          result: v.partial(v.object({ deleted: v.string() })),
          return_code: v.pipe(v.number(), v.integer()),
          return_message: v.string(),
        }),
      ),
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
      v.partial(
        v.object({
          result: v.partial(v.object({ updated_items: v.pipe(v.number(), v.integer()) })),
          return_code: v.pipe(v.number(), v.integer()),
          return_message: v.string(),
        }),
      ),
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
      v.object({
        start: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              '0',
            ),
            v.metadata({ default: 0 }),
          ),
        ),
        page_cursor: v.optional(v.string()),
        count: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              '10',
            ),
            v.metadata({ default: 10 }),
          ),
        ),
        product_id: v.string(),
        ids: v.optional(v.string()),
        store_id: v.optional(v.string()),
        status: v.optional(v.string()),
        params: v.optional(
          v.optional(
            v.string(),
            'id,customer_id,email,message,status,product_id,nick_name,summary,rating,ratings,status,created_time',
          ),
        ),
        exclude: v.optional(v.string()),
        response_fields: v.optional(v.string()),
      }),
    )
    .output(
      v.partial(
        v.object({
          result: v.partial(
            v.object({
              reviews: v.array(ProductReviewSchema),
              total_count: v.pipe(v.number(), v.integer()),
            }),
          ),
          return_code: v.pipe(v.number(), v.integer()),
          return_message: v.string(),
        }),
      ),
    ),
  postProductStoreAssignJson: oc
    .route({
      method: 'POST',
      path: '/product.store.assign.json',
      tags: ['product'],
      description: 'Assign product to store',
      successDescription: 'successful operation',
    })
    .input(v.object({ product_id: v.string(), store_id: v.string() }))
    .output(
      v.partial(
        v.object({
          result: v.partial(v.object({ updated_items: v.pipe(v.number(), v.integer()) })),
          return_code: v.pipe(v.number(), v.integer()),
          return_message: v.string(),
        }),
      ),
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
      v.partial(
        v.object({
          result: v.partial(v.object({ tax_class_id: v.string() })),
          return_code: v.pipe(v.number(), v.integer()),
          return_message: v.string(),
        }),
      ),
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
      v.object({
        id: v.string(),
        model: v.optional(v.string()),
        old_price: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        price: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        special_price: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        sprice_create: v.optional(v.string()),
        sprice_expire: v.optional(v.string()),
        cost_price: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        retail_price: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        quantity: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        weight: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        increase_quantity: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        reduce_quantity: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        warehouse_id: v.optional(v.string()),
        reserve_quantity: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        manage_stock: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        backorder_status: v.optional(v.string()),
        name: v.optional(v.string()),
        sku: v.optional(v.string()),
        visible: v.optional(v.string()),
        manufacturer: v.optional(v.string()),
        manufacturer_id: v.optional(v.string()),
        categories_ids: v.optional(v.string()),
        description: v.optional(v.string()),
        short_description: v.optional(v.string()),
        meta_title: v.optional(v.string()),
        meta_keywords: v.optional(v.string()),
        meta_description: v.optional(v.string()),
        store_id: v.optional(v.string()),
        lang_id: v.optional(v.string()),
        in_stock: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        status: v.optional(v.string()),
        seo_url: v.optional(v.string()),
        report_request_id: v.optional(v.string()),
        disable_report_cache: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        reindex: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'true',
          ),
        ),
        tags: v.optional(v.string()),
        clear_cache: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'true',
          ),
        ),
        gtin: v.optional(v.string()),
        taxable: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'true',
          ),
        ),
        product_class: v.optional(v.string()),
        height: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        length: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        width: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        harmonized_system_code: v.optional(v.string()),
        country_of_origin: v.optional(v.string()),
        search_keywords: v.optional(v.string()),
        barcode: v.optional(v.string()),
      }),
    )
    .output(
      v.partial(
        v.object({
          result: v.partial(v.object({ updated_items: v.pipe(v.number(), v.integer()) })),
          return_code: v.pipe(v.number(), v.integer()),
          return_message: v.string(),
        }),
      ),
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
      v.partial(
        v.object({
          result: v.partial(v.object({ product_variant_id: v.string() })),
          return_code: v.pipe(v.number(), v.integer()),
          return_message: v.string(),
        }),
      ),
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
      v.object({
        created_from: v.optional(v.string()),
        created_to: v.optional(v.string()),
        modified_from: v.optional(v.string()),
        modified_to: v.optional(v.string()),
        category_id: v.optional(v.string()),
        product_id: v.string(),
        store_id: v.optional(v.string()),
      }),
    )
    .output(
      v.partial(
        v.object({
          result: v.partial(v.object({ variants_count: v.string() })),
          return_code: v.pipe(v.number(), v.integer()),
          return_message: v.string(),
        }),
      ),
    ),
  deleteProductVariantDeleteJson: oc
    .route({
      method: 'DELETE',
      path: '/product.variant.delete.json',
      tags: ['product'],
      description: 'Delete variant.',
      successDescription: 'successful operation',
    })
    .input(v.object({ id: v.string(), product_id: v.string() }))
    .output(
      v.partial(
        v.object({
          result: v.partial(v.object({ deleted: v.string() })),
          return_code: v.pipe(v.number(), v.integer()),
          return_message: v.string(),
        }),
      ),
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
      v.partial(
        v.object({
          result: v.partial(v.object({ id: v.string(), image_path: v.string() })),
          return_code: v.pipe(v.number(), v.integer()),
          return_message: v.string(),
        }),
      ),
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
      v.object({
        product_id: v.string(),
        product_variant_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        id: v.string(),
        store_id: v.optional(v.string()),
      }),
    )
    .output(
      v.partial(
        v.object({
          result: v.partial(v.object({ deleted: v.string() })),
          return_code: v.pipe(v.number(), v.integer()),
          return_message: v.string(),
        }),
      ),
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
      v.object({
        params: v.optional(v.optional(v.string(), 'id,name,description,price')),
        exclude: v.optional(v.string()),
        id: v.string(),
        store_id: v.optional(v.string()),
      }),
    )
    .output(
      v.partial(
        v.object({
          result: ProductSchema,
          return_code: v.pipe(v.number(), v.integer()),
          return_message: v.string(),
        }),
      ),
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
      v.object({
        start: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              '0',
            ),
            v.metadata({ default: 0 }),
          ),
        ),
        count: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              '10',
            ),
            v.metadata({ default: 10 }),
          ),
        ),
        params: v.optional(v.optional(v.string(), 'id,name,description,price')),
        exclude: v.optional(v.string()),
        created_from: v.optional(v.string()),
        created_to: v.optional(v.string()),
        modified_from: v.optional(v.string()),
        modified_to: v.optional(v.string()),
        category_id: v.optional(v.string()),
        product_id: v.optional(v.string()),
        store_id: v.optional(v.string()),
      }),
    )
    .output(
      v.partial(
        v.object({
          result: v.partial(v.object({ variant: v.array(ProductSchema) })),
          return_code: v.pipe(v.number(), v.integer()),
          return_message: v.string(),
        }),
      ),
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
      v.partial(
        v.object({
          result: v.partial(v.object({ status: v.string() })),
          return_code: v.pipe(v.number(), v.integer()),
          return_message: v.string(),
        }),
      ),
    ),
  deleteProductVariantPriceDeleteJson: oc
    .route({
      method: 'DELETE',
      path: '/product.variant.price.delete.json',
      tags: ['product'],
      description: 'Delete some prices of the product variant.',
      successDescription: 'successful operation',
    })
    .input(v.object({ id: v.string(), group_prices: v.optional(v.string()) }))
    .output(
      v.partial(
        v.object({
          result: v.partial(v.object({ deleted: v.string() })),
          return_code: v.pipe(v.number(), v.integer()),
          return_message: v.string(),
        }),
      ),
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
      v.partial(
        v.object({
          result: v.partial(v.object({ updated_items: v.pipe(v.number(), v.integer()) })),
          return_code: v.pipe(v.number(), v.integer()),
          return_message: v.string(),
        }),
      ),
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
      v.object({
        store_id: v.optional(v.string()),
        id: v.string(),
        product_id: v.string(),
        warehouse_id: v.optional(v.string()),
        reserve_quantity: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        quantity: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        increase_quantity: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                v.metadata({ type: 'number' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.finite(),
              ),
              '0',
            ),
            v.metadata({ default: 0 }),
          ),
        ),
        reduce_quantity: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                v.metadata({ type: 'number' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.finite(),
              ),
              '0',
            ),
            v.metadata({ default: 0 }),
          ),
        ),
        price: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        special_price: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        retail_price: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        old_price: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        cost_price: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        sprice_create: v.optional(v.string()),
        sprice_expire: v.optional(v.string()),
        manage_stock: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        in_stock: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        name: v.optional(v.string()),
        description: v.optional(v.string()),
        sku: v.optional(v.string()),
        meta_title: v.optional(v.string()),
        meta_description: v.optional(v.string()),
        meta_keywords: v.optional(v.string()),
        short_description: v.optional(v.string()),
        visible: v.optional(v.string()),
        status: v.optional(v.string()),
        backorder_status: v.optional(v.string()),
        weight: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                v.metadata({ type: 'number' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.finite(),
              ),
              '0',
            ),
            v.metadata({ default: 0 }),
          ),
        ),
        barcode: v.optional(v.string()),
        reindex: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'true',
          ),
        ),
        taxable: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'true',
          ),
        ),
        options: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        harmonized_system_code: v.optional(v.string()),
        country_of_origin: v.optional(v.string()),
        width: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        height: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        length: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        gtin: v.optional(v.string()),
        clear_cache: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'true',
          ),
        ),
        lang_id: v.optional(v.string()),
        model: v.optional(v.string()),
        available_for_sale: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'true',
          ),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          result: v.partial(v.object({ updated_items: v.pipe(v.number(), v.integer()) })),
          return_code: v.pipe(v.number(), v.integer()),
          return_message: v.string(),
        }),
      ),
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
      v.object({
        start: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              '0',
            ),
            v.metadata({ default: 0 }),
          ),
        ),
        count: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              '10',
            ),
            v.metadata({ default: 10 }),
          ),
        ),
        subscribed: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        store_id: v.optional(v.string()),
        email: v.optional(v.string()),
        params: v.optional(v.optional(v.string(), 'force_all')),
        exclude: v.optional(v.string()),
        created_from: v.optional(v.string()),
        created_to: v.optional(v.string()),
        modified_from: v.optional(v.string()),
        modified_to: v.optional(v.string()),
        page_cursor: v.optional(v.string()),
        response_fields: v.optional(v.string()),
      }),
    )
    .output(
      v.partial(
        v.object({
          result: v.partial(
            v.object({
              subscribers: v.array(SubscriberSchema),
              total_count: v.pipe(v.number(), v.integer()),
            }),
          ),
          return_code: v.pipe(v.number(), v.integer()),
          return_message: v.string(),
        }),
      ),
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
      v.object({
        tax_class_id: v.string(),
        store_id: v.optional(v.string()),
        lang_id: v.optional(v.string()),
        params: v.optional(v.optional(v.string(), 'tax_class_id,name,avail')),
        response_fields: v.optional(v.string()),
        exclude: v.optional(v.string()),
      }),
    )
    .output(
      v.partial(
        v.object({
          result: TaxClassSchema,
          return_code: v.pipe(v.number(), v.integer()),
          return_message: v.string(),
        }),
      ),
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
      v.object({
        entity: v.optional(v.string()),
        action: v.optional(v.string()),
        active: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          result: v.partial(v.object({ webhook_count: v.pipe(v.number(), v.integer()) })),
          return_code: v.pipe(v.number(), v.integer()),
          return_message: v.string(),
        }),
      ),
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
      v.object({
        entity: v.string(),
        action: v.string(),
        callback: v.optional(v.string()),
        label: v.optional(v.string()),
        fields: v.optional(v.optional(v.string(), 'force_all')),
        active: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'true',
          ),
        ),
        store_id: v.optional(v.string()),
      }),
    )
    .output(
      v.partial(
        v.object({
          result: v.partial(v.object({ id: v.string() })),
          return_code: v.pipe(v.number(), v.integer()),
          return_message: v.string(),
        }),
      ),
    ),
  deleteWebhookDeleteJson: oc
    .route({
      method: 'DELETE',
      path: '/webhook.delete.json',
      tags: ['webhook'],
      description: 'Delete registered webhook on the store.',
      successDescription: 'successful operation',
    })
    .input(v.object({ id: v.string() }))
    .output(
      v.partial(
        v.object({
          result: v.partial(v.object({ deleted: v.string() })),
          return_code: v.pipe(v.number(), v.integer()),
          return_message: v.string(),
        }),
      ),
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
      v.partial(
        v.object({
          result: v.partial(
            v.object({
              events: v.array(
                v.partial(
                  v.object({ action: v.string(), entity: v.string(), webhook_name: v.string() }),
                ),
              ),
            }),
          ),
          return_code: v.pipe(v.number(), v.integer()),
          return_message: v.string(),
        }),
      ),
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
      v.object({
        params: v.optional(v.optional(v.string(), 'id,entity,action,callback')),
        start: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              '0',
            ),
            v.metadata({ default: 0 }),
          ),
        ),
        count: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              '10',
            ),
            v.metadata({ default: 10 }),
          ),
        ),
        entity: v.optional(v.string()),
        action: v.optional(v.string()),
        active: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        ids: v.optional(v.string()),
      }),
    )
    .output(
      v.partial(
        v.object({
          result: v.partial(v.object({ webhook: v.array(WebhookSchema) })),
          return_code: v.pipe(v.number(), v.integer()),
          return_message: v.string(),
        }),
      ),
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
      v.object({
        id: v.string(),
        callback: v.optional(v.string()),
        label: v.optional(v.string()),
        fields: v.optional(v.string()),
        active: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          result: v.partial(v.object({ updated: v.string() })),
          return_code: v.pipe(v.number(), v.integer()),
          return_message: v.string(),
        }),
      ),
    ),
}
