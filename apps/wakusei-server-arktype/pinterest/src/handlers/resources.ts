import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  AdAccountsCountrySchema,
  BookClosedSchema,
  DeliveryMetricsResponseItemsItemsSchema,
  PublicTargetingTypeSchema,
  ReportTypeSchema,
  SingleInterestTargetingOptionSchema,
  TargetingOptionSchema,
} from '../components'

export const getResourcesAdAccountCountries = os
  .route({
    method: 'GET',
    path: '/resources/ad_account_countries',
    tags: ['resources'],
    summary: 'Get ad accounts countries',
    description: 'Get Ad Accounts countries',
    successDescription: 'The request has succeeded.',
  })
  .output(type({ items: type(AdAccountsCountrySchema).array() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getResourcesDeliveryMetrics = os
  .route({
    method: 'GET',
    path: '/resources/delivery_metrics',
    tags: ['resources'],
    summary: "Get available metrics' definitions",
    description:
      'Get the definitions for ads and organic metrics available across both synchronous and asynchronous report endpoints.\nThe `display_name` attribute will match how the metric is named in our native tools like Ads Manager.\nSee [Organic Analytics](/docs/api-features/analytics-overview/) and [Ads Analytics](/docs/api-features/ads-reporting/) for more information.',
    successDescription: 'The request has succeeded.',
  })
  .input(type({ 'report_type?': ReportTypeSchema }))
  .output(type({ items: type(DeliveryMetricsResponseItemsItemsSchema).array() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getResourcesLeadFormQuestions = os
  .route({
    method: 'GET',
    path: '/resources/lead_form_questions',
    tags: ['resources'],
    summary: 'Get lead form questions',
    description:
      'Get a list of all lead form question type names. Some questions might not be used.\n\n**This endpoint is currently in beta and not available to all apps. [Learn more](/docs/getting-started/using-beta-and-restricted-features/).**',
    successDescription: 'The request has succeeded.',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getResourcesMetricsReadyState = os
  .route({
    method: 'GET',
    path: '/resources/metrics_ready_state',
    tags: ['resources'],
    summary: 'Get metrics ready state',
    description:
      'Learn whether conversion or non-conversion metrics are finalized and ready to query.',
    successDescription: 'The request has succeeded.',
  })
  .input(type({ date: type('string').and(/^\d{4}-\d{2}-\d{2}$/) }))
  .output(BookClosedSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getResourcesTargetingInterestsInterestId = os
  .route({
    method: 'GET',
    path: '/resources/targeting/interests/{interest_id}',
    tags: ['resources'],
    summary: 'Get interest details',
    description:
      'Get details of a specific interest given interest ID.\n\nClick [here](https://docs.google.com/spreadsheets/d/1HxL-0Z3p2fgxis9YBP2HWC3tvPrs1hAuHDRtH-NJTIM/edit#gid=118370875) for a spreadsheet listing interests and their IDs.',
    successDescription: 'The request has succeeded.',
  })
  .input(
    type({
      interest_id: type('string')
        .and(/^\d+$/)
        .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
    }),
  )
  .output(SingleInterestTargetingOptionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getResourcesTargetingTargetingType = os
  .route({
    method: 'GET',
    path: '/resources/targeting/{targeting_type}',
    tags: ['resources'],
    summary: 'Get targeting options',
    description:
      '    You can use targeting values in ads placement to define your intended audience.\n\n    Targeting metrics are organized around targeting specifications.\n\n    For more information on ads targeting, see [Audience targeting](https://help.pinterest.com/en/business/article/audience-targeting).\n\n    **Sample return:**\n\n    ```\n    [{"36313": "Australia: Moreton Bay - North", "124735": "Canada: North Battleford", "36109": "Australia: Murray", "36108": "Australia: Mid North Coast", "36101": "Australia: Capital Region", "811": "U.S.: Reno", "36103": "Australia: Central West", "36102": "Australia: Central Coast", "36105": "Australia: Far West and Orana", "36104": "Australia: Coffs Harbour - Grafton", "36107": "Australia: Illawarra", "36106": "Australia: Hunter Valley Exc Newcastle", "554017": "New Zealand: Wanganui", "554016": "New Zealand: Marlborough", "554015": "New Zealand: Gisborne", "554014": "New Zealand: Tararua", "554013": "New Zealand: Invercargill", "GR": "Greece", "554011": "New Zealand: Whangarei", "554010": "New Zealand: Far North", "717": "U.S.: Quincy-Hannibal-Keokuk", "716": "U.S.: Baton Rouge",...}]\n    ```',
    successDescription: 'The request has succeeded.',
  })
  .input(
    type({
      targeting_type: PublicTargetingTypeSchema,
      'ad_account_id?': type('string')
        .and(/^\d+$/)
        .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      'client_id?': type('string')
        .and(/^\d+$/)
        .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      'oauth_signature?': type('string'),
      'timestamp?': type('string').and(/\d+/),
    }),
  )
  .output(type(TargetingOptionSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })
