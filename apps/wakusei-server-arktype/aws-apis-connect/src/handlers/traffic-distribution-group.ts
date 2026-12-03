import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  CreateTrafficDistributionGroupResponseSchema,
  DeleteTrafficDistributionGroupResponseSchema,
  DescribeTrafficDistributionGroupResponseSchema,
  TagValueSchema,
} from '../components'

export const putTrafficDistributionGroup = os
  .route({
    method: 'PUT',
    path: '/traffic-distribution-group',
    description:
      '<p>Creates a traffic distribution group given an Amazon Connect instance that has been replicated. </p> <p>For more information about creating traffic distribution groups, see <a href="https://docs.aws.amazon.com/connect/latest/adminguide/setup-traffic-distribution-groups.html">Set up traffic distribution groups</a> in the <i>Amazon Connect Administrator Guide</i>. </p>',
    successDescription: 'Success',
  })
  .input(
    type({
      Name: type('string')
        .and(/(^[\S].*[\S]$)|(^[\S]$)/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
        .describe('The name for the traffic distribution group. '),
      'Description?': type('string')
        .and(/(^[\S].*[\S]$)|(^[\S]$)/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'))
        .describe('A description for the traffic distribution group.'),
      InstanceId: type('string')
        .and(
          /^(arn:(aws|aws-us-gov):connect:[a-z]{2}-[a-z]+-[0-9]{1}:[0-9]{1,20}:instance\/)?[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/,
        )
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'))
        .describe(
          'The identifier of the Amazon Connect instance that has been replicated. You can find the <code>instanceId</code> in the ARN of the instance.',
        ),
      'ClientToken?': type('string')
        .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))
        .describe(
          'A unique, case-sensitive identifier that you provide to ensure the idempotency of the request. If not provided, the Amazon Web Services SDK populates this field. For more information about idempotency, see <a href="https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/">Making retries safe with idempotent APIs</a>.',
        ),
      'Tags?': type({ '[string]': TagValueSchema }).describe(
        'The tags used to organize, track, or control access for this resource. For example, { "tags": {"key1":"value1", "key2":"value2"} }.',
      ),
    }),
  )
  .output(CreateTrafficDistributionGroupResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTrafficDistributionGroupTrafficDistributionGroupId = os
  .route({
    method: 'GET',
    path: '/traffic-distribution-group/{TrafficDistributionGroupId}',
    description: 'Gets details and status of a traffic distribution group.',
    successDescription: 'Success',
  })
  .input(
    type({
      TrafficDistributionGroupId: type('string').and(
        /^(arn:(aws|aws-us-gov):connect:[a-z]{2}-[a-z-]+-[0-9]{1}:[0-9]{1,20}:traffic-distribution-group\/)?[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/,
      ),
    }),
  )
  .output(DescribeTrafficDistributionGroupResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteTrafficDistributionGroupTrafficDistributionGroupId = os
  .route({
    method: 'DELETE',
    path: '/traffic-distribution-group/{TrafficDistributionGroupId}',
    description:
      '<p>Deletes a traffic distribution group. This API can be called only in the Region where the traffic distribution group is created.</p> <p>For more information about deleting traffic distribution groups, see <a href="https://docs.aws.amazon.com/connect/latest/adminguide/delete-traffic-distribution-groups.html">Delete traffic distribution groups</a> in the <i>Amazon Connect Administrator Guide</i>.</p>',
    successDescription: 'Success',
  })
  .input(
    type({
      TrafficDistributionGroupId: type('string').and(
        /^(arn:(aws|aws-us-gov):connect:[a-z]{2}-[a-z-]+-[0-9]{1}:[0-9]{1,20}:traffic-distribution-group\/)?[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/,
      ),
    }),
  )
  .output(DeleteTrafficDistributionGroupResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
