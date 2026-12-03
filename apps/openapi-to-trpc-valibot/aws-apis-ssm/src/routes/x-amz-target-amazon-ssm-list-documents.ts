import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  DocumentFilterListSchema,
  DocumentKeyValuesFilterListSchema,
  ListDocumentsResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonSSMListDocumentsRouter = t.router({
  postXAmzTargetAmazonSSMListDocuments: t.procedure
    .input(
      v.partial(
        v.object({
          MaxResults: v.string(),
          NextToken: v.string(),
          DocumentFilterList: v.intersect([
            DocumentFilterListSchema,
            v.pipe(
              v.any(),
              v.description('This data type is deprecated. Instead, use <code>Filters</code>.'),
            ),
          ]),
          Filters: v.intersect([
            DocumentKeyValuesFilterListSchema,
            v.pipe(
              v.any(),
              v.description(
                '<p>One or more <code>DocumentKeyValuesFilter</code> objects. Use a filter to return a more specific list of results. For keys, you can specify one or more key-value pair tags that have been applied to a document. Other valid keys include <code>Owner</code>, <code>Name</code>, <code>PlatformTypes</code>, <code>DocumentType</code>, and <code>TargetType</code>. For example, to return documents you own use <code>Key=Owner,Values=Self</code>. To specify a custom key-value pair, use the format <code>Key=tag:tagName,Values=valueName</code>.</p> <note> <p>This API operation only supports filtering documents by using a single tag key and one or more tag values. For example: <code>Key=tag:tagName,Values=valueName1,valueName2</code> </p> </note>',
              ),
            ),
          ]),
        }),
      ),
    )
    .output(ListDocumentsResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
