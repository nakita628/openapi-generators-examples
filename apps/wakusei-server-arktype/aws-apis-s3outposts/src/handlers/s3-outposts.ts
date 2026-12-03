import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      OutpostId: type('string')
        .and(/^(op-[a-f0-9]{17}|\d{12}|ec2)$/)
        .describe('The ID of the Outposts. '),
      SubnetId: type('string')
        .and(/^subnet-([0-9a-f]{8}|[0-9a-f]{17})$/)
        .describe(
          'The ID of the subnet in the selected VPC. The endpoint subnet must belong to the Outpost that has Amazon S3 on Outposts provisioned.',
        ),
      SecurityGroupId: type('string')
        .and(/^sg-([0-9a-f]{8}|[0-9a-f]{17})$/)
        .describe('The ID of the security group to use with the endpoint.'),
      'AccessType?': type("'Private' | 'CustomerOwnedIp'").describe(
        '<p>The type of access for the network connectivity for the Amazon S3 on Outposts endpoint. To use the Amazon Web Services VPC, choose <code>Private</code>. To use the endpoint with an on-premises network, choose <code>CustomerOwnedIp</code>. If you choose <code>CustomerOwnedIp</code>, you must also provide the customer-owned IP address pool (CoIP pool).</p> <note> <p> <code>Private</code> is the default access type value.</p> </note>',
      ),
      'CustomerOwnedIpv4Pool?': type('string')
        .and(/^ipv4pool-coip-([0-9a-f]{17})$/)
        .describe(
          'The ID of the customer-owned IPv4 address pool (CoIP pool) for the endpoint. IP addresses are allocated from this pool for the endpoint.',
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
    type({
      endpointId: type('string').and(/^[a-zA-Z0-9]{19}$/),
      outpostId: type('string').and(/^(op-[a-f0-9]{17}|\d{12}|ec2)$/),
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
    type({
      'nextToken?': type('string')
        .and(/^[A-Za-z0-9\+\:\/\=\?\#-_]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters')),
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0 & number.integer <= 100'),
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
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
    type({
      'nextToken?': type('string')
        .and(/^[A-Za-z0-9\+\:\/\=\?\#-_]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters')),
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0 & number.integer <= 100'),
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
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
    type({
      'nextToken?': type('string')
        .and(/^[A-Za-z0-9\+\:\/\=\?\#-_]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters')),
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0 & number.integer <= 100'),
      outpostId: type('string').and(/^(op-[a-f0-9]{17}|\d{12}|ec2)$/),
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
    }),
  )
  .output(ListSharedEndpointsResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
