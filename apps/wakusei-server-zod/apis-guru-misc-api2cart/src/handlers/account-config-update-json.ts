import { os } from '@orpc/server'
import * as z from 'zod'

export const putAccountConfigUpdateJson = os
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
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
