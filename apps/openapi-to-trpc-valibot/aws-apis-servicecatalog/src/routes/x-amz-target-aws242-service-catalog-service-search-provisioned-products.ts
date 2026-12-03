import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  AcceptLanguageSchema,
  AccessLevelFilterSchema,
  ProvisionedProductFiltersSchema,
  SearchProvisionedProductsOutputSchema,
  SortFieldSchema,
  SortOrderSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWS242ServiceCatalogServiceSearchProvisionedProductsRouter = t.router({
  postXAmzTargetAWS242ServiceCatalogServiceSearchProvisionedProducts: t.procedure
    .input(
      v.partial(
        v.object({
          PageSize: v.string(),
          PageToken: v.string(),
          AcceptLanguage: v.intersect([
            AcceptLanguageSchema,
            v.pipe(
              v.any(),
              v.description(
                '<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>',
              ),
            ),
          ]),
          AccessLevelFilter: v.intersect([
            AccessLevelFilterSchema,
            v.pipe(
              v.any(),
              v.description(
                'The access level to use to obtain results. The default is <code>User</code>.',
              ),
            ),
          ]),
          Filters: v.intersect([
            ProvisionedProductFiltersSchema,
            v.pipe(
              v.any(),
              v.description(
                '<p>The search filters.</p> <p>When the key is <code>SearchQuery</code>, the searchable fields are <code>arn</code>, <code>createdTime</code>, <code>id</code>, <code>lastRecordId</code>, <code>idempotencyToken</code>, <code>name</code>, <code>physicalId</code>, <code>productId</code>, <code>provisioningArtifact</code>, <code>type</code>, <code>status</code>, <code>tags</code>, <code>userArn</code>, <code>userArnSession</code>, <code>lastProvisioningRecordId</code>, <code>lastSuccessfulProvisioningRecordId</code>, <code>productName</code>, and <code>provisioningArtifactName</code>.</p> <p>Example: <code>"SearchQuery":["status:AVAILABLE"]</code> </p>',
              ),
            ),
          ]),
          SortBy: v.intersect([
            SortFieldSchema,
            v.pipe(
              v.any(),
              v.description(
                'The sort field. If no value is specified, the results are not sorted. The valid values are <code>arn</code>, <code>id</code>, <code>name</code>, and <code>lastRecordId</code>.',
              ),
            ),
          ]),
          SortOrder: v.intersect([
            SortOrderSchema,
            v.pipe(
              v.any(),
              v.description(
                'The sort order. If no value is specified, the results are not sorted.',
              ),
            ),
          ]),
        }),
      ),
    )
    .output(SearchProvisionedProductsOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
