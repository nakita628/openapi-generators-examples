import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
      CatalogId: z
        .intersection(
          CatalogIdStringSchema,
          z
            .any()
            .meta({
              description:
                'The ID of the Data Catalog from which to retrieve <code>Databases</code>. If none is provided, the Amazon Web Services account ID is used by default.',
            }),
        )
        .exactOptional(),
      ResourceShareType: z
        .intersection(
          ResourceShareTypeSchema,
          z
            .any()
            .meta({
              description:
                '<p>Allows you to specify that you want to list the databases shared with your account. The allowable values are <code>FEDERATED</code>, <code>FOREIGN</code> or <code>ALL</code>. </p> <ul> <li> <p>If set to <code>FEDERATED</code>, will list the federated databases (referencing an external entity) shared with your account.</p> </li> <li> <p>If set to <code>FOREIGN</code>, will list the databases shared with your account. </p> </li> <li> <p>If set to <code>ALL</code>, will list the databases shared with your account, as well as the databases in yor local account. </p> </li> </ul>',
            }),
        )
        .exactOptional(),
    }),
  )
  .output(GetDatabasesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
