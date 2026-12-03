import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        PageSize: z.string().exactOptional(),
        PageToken: z.string().exactOptional(),
        AcceptLanguage: z
          .intersection(
            AcceptLanguageSchema,
            z
              .any()
              .meta({
                description:
                  '<p>The language code.</p> <ul> <li> <p> <code>jp</code> - Japanese</p> </li> <li> <p> <code>zh</code> - Chinese</p> </li> </ul>',
              }),
          )
          .exactOptional(),
        AccessLevelFilter: z
          .intersection(
            AccessLevelFilterSchema,
            z
              .any()
              .meta({
                description:
                  'The access level to use to obtain results. The default is <code>User</code>.',
              }),
          )
          .exactOptional(),
        Filters: z
          .intersection(
            ProvisionedProductFiltersSchema,
            z
              .any()
              .meta({
                description:
                  '<p>The search filters.</p> <p>When the key is <code>SearchQuery</code>, the searchable fields are <code>arn</code>, <code>createdTime</code>, <code>id</code>, <code>lastRecordId</code>, <code>idempotencyToken</code>, <code>name</code>, <code>physicalId</code>, <code>productId</code>, <code>provisioningArtifact</code>, <code>type</code>, <code>status</code>, <code>tags</code>, <code>userArn</code>, <code>userArnSession</code>, <code>lastProvisioningRecordId</code>, <code>lastSuccessfulProvisioningRecordId</code>, <code>productName</code>, and <code>provisioningArtifactName</code>.</p> <p>Example: <code>"SearchQuery":["status:AVAILABLE"]</code> </p>',
              }),
          )
          .exactOptional(),
        SortBy: z
          .intersection(
            SortFieldSchema,
            z
              .any()
              .meta({
                description:
                  'The sort field. If no value is specified, the results are not sorted. The valid values are <code>arn</code>, <code>id</code>, <code>name</code>, and <code>lastRecordId</code>.',
              }),
          )
          .exactOptional(),
        SortOrder: z
          .intersection(
            SortOrderSchema,
            z
              .any()
              .meta({
                description:
                  'The sort order. If no value is specified, the results are not sorted.',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(SearchProvisionedProductsOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
