import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  CatalogIdStringSchema,
  GetDatabasesResponseSchema,
  ResourceShareTypeSchema,
} from '../components'

export const postXAmzTargetAWSGlueGetDatabases = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSGlue.GetDatabases',
    description: 'Retrieves all databases defined in a given Data Catalog.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      MaxResults: v.optional(v.string()),
      NextToken: v.optional(v.string()),
      CatalogId: v.optional(
        v.intersect([
          CatalogIdStringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The ID of the Data Catalog from which to retrieve <code>Databases</code>. If none is provided, the Amazon Web Services account ID is used by default.',
            ),
          ),
        ]),
      ),
      ResourceShareType: v.optional(
        v.intersect([
          ResourceShareTypeSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>Allows you to specify that you want to list the databases shared with your account. The allowable values are <code>FEDERATED</code>, <code>FOREIGN</code> or <code>ALL</code>. </p> <ul> <li> <p>If set to <code>FEDERATED</code>, will list the federated databases (referencing an external entity) shared with your account.</p> </li> <li> <p>If set to <code>FOREIGN</code>, will list the databases shared with your account. </p> </li> <li> <p>If set to <code>ALL</code>, will list the databases shared with your account, as well as the databases in yor local account. </p> </li> </ul>',
            ),
          ),
        ]),
      ),
    }),
  )
  .output(GetDatabasesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
