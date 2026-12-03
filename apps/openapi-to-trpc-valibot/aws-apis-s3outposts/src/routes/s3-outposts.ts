import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  CreateEndpointResultSchema,
  ListEndpointsResultSchema,
  ListOutpostsWithS3ResultSchema,
  ListSharedEndpointsResultSchema,
} from '../components'

const t = initTRPC.create()

export const S3OutpostsRouter = t.router({
  postS3OutpostsCreateEndpoint: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteS3OutpostsDeleteEndpointEndpointIdOutpostId: t.procedure
    .input(
      v.object({
        endpointId: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9]{19}$/)),
        outpostId: v.pipe(v.string(), v.regex(/^(op-[a-f0-9]{17}|\d{12}|ec2)$/)),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getS3OutpostsListEndpoints: t.procedure
    .input(
      v.partial(
        v.object({
          nextToken: v.pipe(
            v.string(),
            v.regex(/^[A-Za-z0-9\+\:\/\=\?\#-_]+$/),
            v.minCodePoints(1),
            v.maxCodePoints(1024),
          ),
          maxResults: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(100)),
          MaxResults: v.string(),
          NextToken: v.string(),
        }),
      ),
    )
    .output(ListEndpointsResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getS3OutpostsListOutpostsWithS3: t.procedure
    .input(
      v.partial(
        v.object({
          nextToken: v.pipe(
            v.string(),
            v.regex(/^[A-Za-z0-9\+\:\/\=\?\#-_]+$/),
            v.minCodePoints(1),
            v.maxCodePoints(1024),
          ),
          maxResults: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(100)),
          MaxResults: v.string(),
          NextToken: v.string(),
        }),
      ),
    )
    .output(ListOutpostsWithS3ResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getS3OutpostsListSharedEndpointsOutpostId: t.procedure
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
        maxResults: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(100))),
        outpostId: v.pipe(v.string(), v.regex(/^(op-[a-f0-9]{17}|\d{12}|ec2)$/)),
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
      }),
    )
    .output(ListSharedEndpointsResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
