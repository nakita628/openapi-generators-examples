import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  AcceptLanguageSchema,
  AccessLevelFilterSchema,
  ProvisionedProductFiltersSchema,
  SearchProvisionedProductsOutputSchema,
  SortFieldSchema,
  SortOrderSchema,
} from '../components'

export const postXAmzTargetAWS242ServiceCatalogServiceSearchProvisionedProducts = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWS242ServiceCatalogService.SearchProvisionedProducts',
    description:
      'Gets information about the provisioned products that meet the specified criteria.',
    successDescription: 'Success',
  })
  .input(
    type({
      'PageSize?': type('string'),
      'PageToken?': type('string'),
      'AcceptLanguage?': type(AcceptLanguageSchema).and(
        type('unknown').describe(
          '<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>',
        ),
      ),
      'AccessLevelFilter?': type(AccessLevelFilterSchema).and(
        type('unknown').describe(
          'The access level to use to obtain results. The default is <code>User</code>.',
        ),
      ),
      'Filters?': type(ProvisionedProductFiltersSchema).and(
        type('unknown').describe(
          '<p>The search filters.</p> <p>When the key is <code>SearchQuery</code>, the searchable fields are <code>arn</code>, <code>createdTime</code>, <code>id</code>, <code>lastRecordId</code>, <code>idempotencyToken</code>, <code>name</code>, <code>physicalId</code>, <code>productId</code>, <code>provisioningArtifact</code>, <code>type</code>, <code>status</code>, <code>tags</code>, <code>userArn</code>, <code>userArnSession</code>, <code>lastProvisioningRecordId</code>, <code>lastSuccessfulProvisioningRecordId</code>, <code>productName</code>, and <code>provisioningArtifactName</code>.</p> <p>Example: <code>"SearchQuery":["status:AVAILABLE"]</code> </p>',
        ),
      ),
      'SortBy?': type(SortFieldSchema).and(
        type('unknown').describe(
          'The sort field. If no value is specified, the results are not sorted. The valid values are <code>arn</code>, <code>id</code>, <code>name</code>, and <code>lastRecordId</code>.',
        ),
      ),
      'SortOrder?': type(SortOrderSchema).and(
        type('unknown').describe(
          'The sort order. If no value is specified, the results are not sorted.',
        ),
      ),
    }),
  )
  .output(SearchProvisionedProductsOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
