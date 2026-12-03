import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          OutpostId: Schema.String.check(
            Schema.isPattern(/^(op-[a-f0-9]{17}|\d{12}|ec2)$/),
          ).annotate({ description: 'The ID of the Outposts. ' }),
          SubnetId: Schema.String.check(
            Schema.isPattern(/^subnet-([0-9a-f]{8}|[0-9a-f]{17})$/),
          ).annotate({
            description:
              'The ID of the subnet in the selected VPC. The endpoint subnet must belong to the Outpost that has Amazon S3 on Outposts provisioned.',
          }),
          SecurityGroupId: Schema.String.check(
            Schema.isPattern(/^sg-([0-9a-f]{8}|[0-9a-f]{17})$/),
          ).annotate({ description: 'The ID of the security group to use with the endpoint.' }),
          AccessType: Schema.optionalKey(
            Schema.Literals(['Private', 'CustomerOwnedIp']).annotate({
              description:
                '<p>The type of access for the network connectivity for the Amazon S3 on Outposts endpoint. To use the Amazon Web Services VPC, choose <code>Private</code>. To use the endpoint with an on-premises network, choose <code>CustomerOwnedIp</code>. If you choose <code>CustomerOwnedIp</code>, you must also provide the customer-owned IP address pool (CoIP pool).</p> <note> <p> <code>Private</code> is the default access type value.</p> </note>',
            }),
          ),
          CustomerOwnedIpv4Pool: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^ipv4pool-coip-([0-9a-f]{17})$/)).annotate({
              description:
                'The ID of the customer-owned IPv4 address pool (CoIP pool) for the endpoint. IP addresses are allocated from this pool for the endpoint.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CreateEndpointResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteS3OutpostsDeleteEndpointEndpointIdOutpostId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          endpointId: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9]{19}$/)),
          outpostId: Schema.String.check(Schema.isPattern(/^(op-[a-f0-9]{17}|\d{12}|ec2)$/)),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getS3OutpostsListEndpoints: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          nextToken: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^[A-Za-z0-9\+\:\/\=\?\#-_]+$/),
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 1024, {
                expected: 'a string of at most 1024 characters',
              }),
            ),
          ),
          maxResults: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(100),
            ),
          ),
          MaxResults: Schema.optionalKey(Schema.String),
          NextToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListEndpointsResultSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getS3OutpostsListOutpostsWithS3: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          nextToken: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^[A-Za-z0-9\+\:\/\=\?\#-_]+$/),
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 1024, {
                expected: 'a string of at most 1024 characters',
              }),
            ),
          ),
          maxResults: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(100),
            ),
          ),
          MaxResults: Schema.optionalKey(Schema.String),
          NextToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListOutpostsWithS3ResultSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getS3OutpostsListSharedEndpointsOutpostId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          nextToken: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^[A-Za-z0-9\+\:\/\=\?\#-_]+$/),
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 1024, {
                expected: 'a string of at most 1024 characters',
              }),
            ),
          ),
          maxResults: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(100),
            ),
          ),
          outpostId: Schema.String.check(Schema.isPattern(/^(op-[a-f0-9]{17}|\d{12}|ec2)$/)),
          MaxResults: Schema.optionalKey(Schema.String),
          NextToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListSharedEndpointsResultSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
