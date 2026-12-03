import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  BooleanSchema,
  CatalogIdStringSchema,
  GetConnectionsFilterSchema,
  GetConnectionsResponseSchema,
} from '../components'

export const postXAmzTargetAWSGlueGetConnections = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSGlue.GetConnections',
    description: 'Retrieves a list of connection definitions from the Data Catalog.',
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
              'The ID of the Data Catalog in which the connections reside. If none is provided, the Amazon Web Services account ID is used by default.',
            ),
          ),
        ]),
      ),
      Filter: v.optional(
        v.intersect([
          GetConnectionsFilterSchema,
          v.pipe(v.any(), v.description('A filter that controls which connections are returned.')),
        ]),
      ),
      HidePassword: v.optional(
        v.intersect([
          BooleanSchema,
          v.pipe(
            v.any(),
            v.description(
              'Allows you to retrieve the connection metadata without returning the password. For instance, the Glue console uses this flag to retrieve the connection, and does not display the password. Set this parameter when the caller might not have permission to use the KMS key to decrypt the password, but it does have permission to access the rest of the connection properties.',
            ),
          ),
        ]),
      ),
    }),
  )
  .output(GetConnectionsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
