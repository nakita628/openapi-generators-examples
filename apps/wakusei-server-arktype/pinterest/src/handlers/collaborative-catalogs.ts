import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  CatalogsLocaleSchema,
  CollaborativeCatalogFiltersSchema,
  CollaborativeCatalogSchema,
  CountrySchema,
} from '../components'

export const postCollaborativeCatalogs = os
  .route({
    method: 'POST',
    path: '/collaborative_catalogs',
    tags: ['catalogs'],
    summary: 'Create collaborative catalog',
    description:
      '**This endpoint is currently in beta and not available to all apps. [Learn more](/docs/getting-started/using-beta-and-restricted-features/).**\n\nCreate a new collaborative (RMN) catalog owned by the "operation user_account".\n- By default, the "operation user_account" is the token user_account.\n\nOptional: Business Access: Specify an ad_account_id (obtained via [List ad accounts](/docs/api/v5/#operation/ad_accounts/list)) to use the owner of that ad_account as the "operation user_account". In order to do this, the token user_account must have one of the following [Business Access](https://help.pinterest.com/en/business/article/share-and-manage-access-to-your-ad-accounts) roles on the ad_account: Owner, Admin, Catalogs Manager.\n\nA collaborative catalog requires a parent retail catalog and product filters.',
    successDescription: 'The request has succeeded.',
  })
  .input(
    type({
      'ad_account_id?': type('string')
        .and(/^\d+$/)
        .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters')),
      'country?': CountrySchema.describe("The collaborative catalog's country."),
      filters: CollaborativeCatalogFiltersSchema.describe(
        'Product filters for the collaborative catalog.',
      ),
      'locale?': CatalogsLocaleSchema.describe("The collaborative catalog's locale."),
      name: type('string').describe(
        'A human-friendly name associated to the collaborative catalog.',
      ),
      parent_catalog_id: type('string')
        .and(/^\d+$/)
        .describe('Parent retail catalog ID. Must reference an existing retail catalog.'),
    }),
  )
  .output(CollaborativeCatalogSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
