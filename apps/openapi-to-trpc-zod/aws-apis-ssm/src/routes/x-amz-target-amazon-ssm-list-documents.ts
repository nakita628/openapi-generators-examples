import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  DocumentFilterListSchema,
  DocumentKeyValuesFilterListSchema,
  ListDocumentsResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonSSMListDocumentsRouter = t.router({
  postXAmzTargetAmazonSSMListDocuments: t.procedure
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        DocumentFilterList: z
          .intersection(
            DocumentFilterListSchema,
            z
              .any()
              .meta({
                description: 'This data type is deprecated. Instead, use <code>Filters</code>.',
              }),
          )
          .exactOptional(),
        Filters: z
          .intersection(
            DocumentKeyValuesFilterListSchema,
            z
              .any()
              .meta({
                description:
                  '<p>One or more <code>DocumentKeyValuesFilter</code> objects. Use a filter to return a more specific list of results. For keys, you can specify one or more key-value pair tags that have been applied to a document. Other valid keys include <code>Owner</code>, <code>Name</code>, <code>PlatformTypes</code>, <code>DocumentType</code>, and <code>TargetType</code>. For example, to return documents you own use <code>Key=Owner,Values=Self</code>. To specify a custom key-value pair, use the format <code>Key=tag:tagName,Values=valueName</code>.</p> <note> <p>This API operation only supports filtering documents by using a single tag key and one or more tag values. For example: <code>Key=tag:tagName,Values=valueName1,valueName2</code> </p> </note>',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(ListDocumentsResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
