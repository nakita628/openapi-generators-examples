import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  BooleanSchema,
  CatalogIdStringSchema,
  GetConnectionsFilterSchema,
  GetConnectionsResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueGetConnectionsRouter = t.router({
  postXAmzTargetAWSGlueGetConnections: t.procedure
    .input(
      v.partial(
        v.object({
          MaxResults: v.string(),
          NextToken: v.string(),
          CatalogId: v.intersect([
            CatalogIdStringSchema,
            v.pipe(
              v.any(),
              v.description(
                'The ID of the Data Catalog in which the connections reside. If none is provided, the Amazon Web Services account ID is used by default.',
              ),
            ),
          ]),
          Filter: v.intersect([
            GetConnectionsFilterSchema,
            v.pipe(
              v.any(),
              v.description('A filter that controls which connections are returned.'),
            ),
          ]),
          HidePassword: v.intersect([
            BooleanSchema,
            v.pipe(
              v.any(),
              v.description(
                'Allows you to retrieve the connection metadata without returning the password. For instance, the Glue console uses this flag to retrieve the connection, and does not display the password. Set this parameter when the caller might not have permission to use the KMS key to decrypt the password, but it does have permission to access the rest of the connection properties.',
              ),
            ),
          ]),
        }),
      ),
    )
    .output(GetConnectionsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
