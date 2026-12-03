import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  CreateEndpointResultSchema,
  ListEndpointsResultSchema,
  ListOutpostsWithS3ResultSchema,
  ListSharedEndpointsResultSchema,
} from '../components'

export const postS3OutpostsCreateEndpoint = os
  .route({
    method: 'POST',
    path: '/S3Outposts/CreateEndpoint',
    description:
      '<p>Creates an endpoint and associates it with the specified Outpost.</p> <note> <p>It can take up to 5 minutes for this action to finish.</p> </note> <p/> <p>Related actions include:</p> <ul> <li> <p> <a href="https://docs.aws.amazon.com/AmazonS3/latest/API/API_s3outposts_DeleteEndpoint.html">DeleteEndpoint</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/AmazonS3/latest/API/API_s3outposts_ListEndpoints.html">ListEndpoints</a> </p> </li> </ul>',
    successDescription: 'Success',
  })
  .input(
    v.object({
      OutpostId: v.pipe(
        v.pipe(v.string(), v.regex(/^(op-[a-f0-9]{17}|\d{12}|ec2)$/)),
        v.description('The ID of the Outposts. '),
      ),
      SubnetId: v.pipe(
        v.pipe(v.string(), v.regex(/^subnet-([0-9a-f]{8}|[0-9a-f]{17})$/)),
        v.description(
          'The ID of the subnet in the selected VPC. The endpoint subnet must belong to the Outpost that has Amazon S3 on Outposts provisioned.',
        ),
      ),
      SecurityGroupId: v.pipe(
        v.pipe(v.string(), v.regex(/^sg-([0-9a-f]{8}|[0-9a-f]{17})$/)),
        v.description('The ID of the security group to use with the endpoint.'),
      ),
      AccessType: v.optional(
        v.pipe(
          v.picklist(['Private', 'CustomerOwnedIp']),
          v.description(
            '<p>The type of access for the network connectivity for the Amazon S3 on Outposts endpoint. To use the Amazon Web Services VPC, choose <code>Private</code>. To use the endpoint with an on-premises network, choose <code>CustomerOwnedIp</code>. If you choose <code>CustomerOwnedIp</code>, you must also provide the customer-owned IP address pool (CoIP pool).</p> <note> <p> <code>Private</code> is the default access type value.</p> </note>',
          ),
        ),
      ),
      CustomerOwnedIpv4Pool: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/^ipv4pool-coip-([0-9a-f]{17})$/)),
          v.description(
            'The ID of the customer-owned IPv4 address pool (CoIP pool) for the endpoint. IP addresses are allocated from this pool for the endpoint.',
          ),
        ),
      ),
    }),
  )
  .output(CreateEndpointResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteS3OutpostsDeleteEndpointEndpointIdOutpostId = os
  .route({
    method: 'DELETE',
    path: '/S3Outposts/DeleteEndpoint#endpointId&outpostId',
    description:
      '<p>Deletes an endpoint.</p> <note> <p>It can take up to 5 minutes for this action to finish.</p> </note> <p/> <p>Related actions include:</p> <ul> <li> <p> <a href="https://docs.aws.amazon.com/AmazonS3/latest/API/API_s3outposts_CreateEndpoint.html">CreateEndpoint</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/AmazonS3/latest/API/API_s3outposts_ListEndpoints.html">ListEndpoints</a> </p> </li> </ul>',
    successDescription: 'Success',
  })
  .input(
    v.object({
      endpointId: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9]{19}$/)),
      outpostId: v.pipe(v.string(), v.regex(/^(op-[a-f0-9]{17}|\d{12}|ec2)$/)),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getS3OutpostsListEndpoints = os
  .route({
    method: 'GET',
    path: '/S3Outposts/ListEndpoints',
    description:
      '<p>Lists endpoints associated with the specified Outpost. </p> <p>Related actions include:</p> <ul> <li> <p> <a href="https://docs.aws.amazon.com/AmazonS3/latest/API/API_s3outposts_CreateEndpoint.html">CreateEndpoint</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/AmazonS3/latest/API/API_s3outposts_DeleteEndpoint.html">DeleteEndpoint</a> </p> </li> </ul>',
    successDescription: 'Success',
  })
  .input(
    v.object({
      nextToken: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^[A-Za-z0-9\+\:\/\=\?\#-_]+$/),
          v.minCodePoints(1),
          v.maxCodePoints(1024),
        ),
      ),
      maxResults: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
          v.maxValue(100),
        ),
      ),
      MaxResults: v.optional(v.string()),
      NextToken: v.optional(v.string()),
    }),
  )
  .output(ListEndpointsResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getS3OutpostsListOutpostsWithS3 = os
  .route({
    method: 'GET',
    path: '/S3Outposts/ListOutpostsWithS3',
    description:
      'Lists the Outposts with S3 on Outposts capacity for your Amazon Web Services account. Includes S3 on Outposts that you have access to as the Outposts owner, or as a shared user from Resource Access Manager (RAM). ',
    successDescription: 'Success',
  })
  .input(
    v.object({
      nextToken: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^[A-Za-z0-9\+\:\/\=\?\#-_]+$/),
          v.minCodePoints(1),
          v.maxCodePoints(1024),
        ),
      ),
      maxResults: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
          v.maxValue(100),
        ),
      ),
      MaxResults: v.optional(v.string()),
      NextToken: v.optional(v.string()),
    }),
  )
  .output(ListOutpostsWithS3ResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getS3OutpostsListSharedEndpointsOutpostId = os
  .route({
    method: 'GET',
    path: '/S3Outposts/ListSharedEndpoints#outpostId',
    description:
      '<p>Lists all endpoints associated with an Outpost that has been shared by Amazon Web Services Resource Access Manager (RAM).</p> <p>Related actions include:</p> <ul> <li> <p> <a href="https://docs.aws.amazon.com/AmazonS3/latest/API/API_s3outposts_CreateEndpoint.html">CreateEndpoint</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/AmazonS3/latest/API/API_s3outposts_DeleteEndpoint.html">DeleteEndpoint</a> </p> </li> </ul>',
    successDescription: 'Success',
  })
  .input(
    v.object({
      nextToken: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^[A-Za-z0-9\+\:\/\=\?\#-_]+$/),
          v.minCodePoints(1),
          v.maxCodePoints(1024),
        ),
      ),
      maxResults: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
          v.maxValue(100),
        ),
      ),
      outpostId: v.pipe(v.string(), v.regex(/^(op-[a-f0-9]{17}|\d{12}|ec2)$/)),
      MaxResults: v.optional(v.string()),
      NextToken: v.optional(v.string()),
    }),
  )
  .output(ListSharedEndpointsResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
