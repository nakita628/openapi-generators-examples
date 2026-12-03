import { os } from '@orpc/server'
import { type } from 'arktype'

export const putAccountConfigUpdateJson = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
