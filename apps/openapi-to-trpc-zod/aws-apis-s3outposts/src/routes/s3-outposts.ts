import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        OutpostId: z
          .string()
          .regex(/^(op-[a-f0-9]{17}|\d{12}|ec2)$/)
          .meta({ description: 'The ID of the Outposts. ' }),
        SubnetId: z
          .string()
          .regex(/^subnet-([0-9a-f]{8}|[0-9a-f]{17})$/)
          .meta({
            description:
              'The ID of the subnet in the selected VPC. The endpoint subnet must belong to the Outpost that has Amazon S3 on Outposts provisioned.',
          }),
        SecurityGroupId: z
          .string()
          .regex(/^sg-([0-9a-f]{8}|[0-9a-f]{17})$/)
          .meta({ description: 'The ID of the security group to use with the endpoint.' }),
        AccessType: z
          .enum(['Private', 'CustomerOwnedIp'])
          .meta({
            description:
              '<p>The type of access for the network connectivity for the Amazon S3 on Outposts endpoint. To use the Amazon Web Services VPC, choose <code>Private</code>. To use the endpoint with an on-premises network, choose <code>CustomerOwnedIp</code>. If you choose <code>CustomerOwnedIp</code>, you must also provide the customer-owned IP address pool (CoIP pool).</p> <note> <p> <code>Private</code> is the default access type value.</p> </note>',
          })
          .exactOptional(),
        CustomerOwnedIpv4Pool: z
          .string()
          .regex(/^ipv4pool-coip-([0-9a-f]{17})$/)
          .meta({
            description:
              'The ID of the customer-owned IPv4 address pool (CoIP pool) for the endpoint. IP addresses are allocated from this pool for the endpoint.',
          })
          .exactOptional(),
      }),
    )
    .output(CreateEndpointResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteS3OutpostsDeleteEndpointEndpointIdOutpostId: t.procedure
    .input(
      z.object({
        endpointId: z.string().regex(/^[a-zA-Z0-9]{19}$/),
        outpostId: z.string().regex(/^(op-[a-f0-9]{17}|\d{12}|ec2)$/),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getS3OutpostsListEndpoints: t.procedure
    .input(
      z.object({
        nextToken: z
          .string()
          .regex(/^[A-Za-z0-9\+\:\/\=\?\#-_]+$/)
          .min(1)
          .max(1024)
          .exactOptional(),
        maxResults: z.int().min(0).max(100).exactOptional(),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
      }),
    )
    .output(ListEndpointsResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getS3OutpostsListOutpostsWithS3: t.procedure
    .input(
      z.object({
        nextToken: z
          .string()
          .regex(/^[A-Za-z0-9\+\:\/\=\?\#-_]+$/)
          .min(1)
          .max(1024)
          .exactOptional(),
        maxResults: z.int().min(0).max(100).exactOptional(),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
      }),
    )
    .output(ListOutpostsWithS3ResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getS3OutpostsListSharedEndpointsOutpostId: t.procedure
    .input(
      z.object({
        nextToken: z
          .string()
          .regex(/^[A-Za-z0-9\+\:\/\=\?\#-_]+$/)
          .min(1)
          .max(1024)
          .exactOptional(),
        maxResults: z.int().min(0).max(100).exactOptional(),
        outpostId: z.string().regex(/^(op-[a-f0-9]{17}|\d{12}|ec2)$/),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
      }),
    )
    .output(ListSharedEndpointsResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
