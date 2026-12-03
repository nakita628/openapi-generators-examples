import { os } from '@orpc/server'
import * as z from 'zod'
import {
  DocumentFilterListSchema,
  DocumentKeyValuesFilterListSchema,
  ListDocumentsResultSchema,
} from '../components'

export const postXAmzTargetAmazonSSMListDocuments = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonSSM.ListDocuments',
    description:
      'Returns all Systems Manager (SSM) documents in the current Amazon Web Services account and Amazon Web Services Region. You can limit the results of this request by using a filter.',
    successDescription: 'Success',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })
