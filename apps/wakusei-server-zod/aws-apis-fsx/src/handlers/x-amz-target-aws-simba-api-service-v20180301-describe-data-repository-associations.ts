import { os } from '@orpc/server'
import * as z from 'zod'
import {
  DataRepositoryAssociationIdsSchema,
  DescribeDataRepositoryAssociationsResponseSchema,
  FiltersSchema,
} from '../components'

export const postXAmzTargetAWSSimbaAPIServiceV20180301DescribeDataRepositoryAssociations = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSSimbaAPIService_v20180301.DescribeDataRepositoryAssociations',
    description:
      "<p>Returns the description of specific Amazon FSx for Lustre or Amazon File Cache data repository associations, if one or more <code>AssociationIds</code> values are provided in the request, or if filters are used in the request. Data repository associations are supported on Amazon File Cache resources and all Amazon FSx for Lustre file systems excluding <code>Scratch_1</code> deployment types.</p> <p>You can use filters to narrow the response to include just data repository associations for specific file systems (use the <code>file-system-id</code> filter with the ID of the file system) or caches (use the <code>file-cache-id</code> filter with the ID of the cache), or data repository associations for a specific repository type (use the <code>data-repository-type</code> filter with a value of <code>S3</code> or <code>NFS</code>). If you don't use filters, the response returns all data repository associations owned by your Amazon Web Services account in the Amazon Web Services Region of the endpoint that you're calling.</p> <p>When retrieving all data repository associations, you can paginate the response by using the optional <code>MaxResults</code> parameter to limit the number of data repository associations returned in a response. If more data repository associations remain, a <code>NextToken</code> value is returned in the response. In this case, send a later request with the <code>NextToken</code> request parameter set to the value of <code>NextToken</code> from the last response.</p>",
    successDescription: 'Success',
  })
  .input(
    z.object({
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
      AssociationIds: z
        .intersection(
          DataRepositoryAssociationIdsSchema,
          z
            .any()
            .meta({
              description:
                'IDs of the data repository associations whose descriptions you want to retrieve (String).',
            }),
        )
        .exactOptional(),
      Filters: FiltersSchema.exactOptional(),
    }),
  )
  .output(DescribeDataRepositoryAssociationsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
