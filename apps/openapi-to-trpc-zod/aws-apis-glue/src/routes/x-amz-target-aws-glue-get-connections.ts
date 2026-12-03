import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
                  'The ID of the Data Catalog in which the connections reside. If none is provided, the Amazon Web Services account ID is used by default.',
              }),
          )
          .exactOptional(),
        Filter: z
          .intersection(
            GetConnectionsFilterSchema,
            z.any().meta({ description: 'A filter that controls which connections are returned.' }),
          )
          .exactOptional(),
        HidePassword: z
          .intersection(
            BooleanSchema,
            z
              .any()
              .meta({
                description:
                  'Allows you to retrieve the connection metadata without returning the password. For instance, the Glue console uses this flag to retrieve the connection, and does not display the password. Set this parameter when the caller might not have permission to use the KMS key to decrypt the password, but it does have permission to access the rest of the connection properties.',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(GetConnectionsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
