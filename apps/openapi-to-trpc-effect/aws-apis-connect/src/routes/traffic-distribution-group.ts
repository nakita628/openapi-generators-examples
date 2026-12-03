import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  CreateTrafficDistributionGroupResponseSchema,
  DeleteTrafficDistributionGroupResponseSchema,
  DescribeTrafficDistributionGroupResponseSchema,
  TagValueSchema,
} from '../components'

const t = initTRPC.create()

export const trafficDistributionGroupRouter = t.router({
  putTrafficDistributionGroup: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Name: Schema.String.check(
            Schema.isPattern(/(^[\S].*[\S]$)|(^[\S]$)/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 128, {
              expected: 'a string of at most 128 characters',
            }),
          ).annotate({ description: 'The name for the traffic distribution group. ' }),
          Description: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/(^[\S].*[\S]$)|(^[\S]$)/),
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 250, {
                expected: 'a string of at most 250 characters',
              }),
            ).annotate({ description: 'A description for the traffic distribution group.' }),
          ),
          InstanceId: Schema.String.check(
            Schema.isPattern(
              /^(arn:(aws|aws-us-gov):connect:[a-z]{2}-[a-z]+-[0-9]{1}:[0-9]{1,20}:instance\/)?[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/,
            ),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 250, {
              expected: 'a string of at most 250 characters',
            }),
          ).annotate({
            description:
              'The identifier of the Amazon Connect instance that has been replicated. You can find the <code>instanceId</code> in the ARN of the instance.',
          }),
          ClientToken: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 500, {
                expected: 'a string of at most 500 characters',
              }),
            ).annotate({
              description:
                'A unique, case-sensitive identifier that you provide to ensure the idempotency of the request. If not provided, the Amazon Web Services SDK populates this field. For more information about idempotency, see <a href="https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/">Making retries safe with idempotent APIs</a>.',
            }),
          ),
          Tags: Schema.optionalKey(
            Schema.Record(Schema.String, TagValueSchema).annotate({
              description:
                'The tags used to organize, track, or control access for this resource. For example, { "tags": {"key1":"value1", "key2":"value2"} }.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CreateTrafficDistributionGroupResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTrafficDistributionGroupTrafficDistributionGroupId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          TrafficDistributionGroupId: Schema.String.check(
            Schema.isPattern(
              /^(arn:(aws|aws-us-gov):connect:[a-z]{2}-[a-z-]+-[0-9]{1}:[0-9]{1,20}:traffic-distribution-group\/)?[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/,
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DescribeTrafficDistributionGroupResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTrafficDistributionGroupTrafficDistributionGroupId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          TrafficDistributionGroupId: Schema.String.check(
            Schema.isPattern(
              /^(arn:(aws|aws-us-gov):connect:[a-z]{2}-[a-z-]+-[0-9]{1}:[0-9]{1,20}:traffic-distribution-group\/)?[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/,
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DeleteTrafficDistributionGroupResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
