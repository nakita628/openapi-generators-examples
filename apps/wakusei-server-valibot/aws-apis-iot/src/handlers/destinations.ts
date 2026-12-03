import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  CreateTopicRuleDestinationResponseSchema,
  DeleteTopicRuleDestinationResponseSchema,
  GetTopicRuleDestinationResponseSchema,
  HttpUrlDestinationConfigurationSchema,
  ListTopicRuleDestinationsResponseSchema,
  UpdateTopicRuleDestinationResponseSchema,
  VpcDestinationConfigurationSchema,
} from '../components'

export const getDestinations = os
  .route({
    method: 'GET',
    path: '/destinations',
    description:
      '<p>Lists all the topic rule destinations in your Amazon Web Services account.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">ListTopicRuleDestinations</a> action.</p>',
    successDescription: 'Success',
  })
  .input(
    v.object({
      maxResults: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(1000),
        ),
      ),
      nextToken: v.optional(v.string()),
    }),
  )
  .output(ListTopicRuleDestinationsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDestinations = os
  .route({
    method: 'POST',
    path: '/destinations',
    description:
      '<p>Creates a topic rule destination. The destination must be confirmed prior to use.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">CreateTopicRuleDestination</a> action.</p>',
    successDescription: 'Success',
  })
  .input(
    v.object({
      destinationConfiguration: v.pipe(
        v.partial(
          v.object({
            httpUrlConfiguration: v.intersect([
              HttpUrlDestinationConfigurationSchema,
              v.pipe(v.any(), v.description('Configuration of the HTTP URL.')),
            ]),
            vpcConfiguration: v.intersect([
              VpcDestinationConfigurationSchema,
              v.pipe(
                v.any(),
                v.description('Configuration of the virtual private cloud (VPC) connection.'),
              ),
            ]),
          }),
        ),
        v.description('Configuration of the topic rule destination.'),
      ),
    }),
  )
  .output(CreateTopicRuleDestinationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchDestinations = os
  .route({
    method: 'PATCH',
    path: '/destinations',
    description:
      '<p>Updates a topic rule destination. You use this to change the status, endpoint URL, or confirmation URL of the destination.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">UpdateTopicRuleDestination</a> action.</p>',
    successDescription: 'Success',
  })
  .input(
    v.object({
      arn: v.pipe(v.string(), v.description('The ARN of the topic rule destination.')),
      status: v.pipe(
        v.picklist(['ENABLED', 'IN_PROGRESS', 'DISABLED', 'ERROR', 'DELETING']),
        v.description(
          '<p>The status of the topic rule destination. Valid values are:</p> <dl> <dt>IN_PROGRESS</dt> <dd> <p>A topic rule destination was created but has not been confirmed. You can set <code>status</code> to <code>IN_PROGRESS</code> by calling <code>UpdateTopicRuleDestination</code>. Calling <code>UpdateTopicRuleDestination</code> causes a new confirmation challenge to be sent to your confirmation endpoint.</p> </dd> <dt>ENABLED</dt> <dd> <p>Confirmation was completed, and traffic to this destination is allowed. You can set <code>status</code> to <code>DISABLED</code> by calling <code>UpdateTopicRuleDestination</code>.</p> </dd> <dt>DISABLED</dt> <dd> <p>Confirmation was completed, and traffic to this destination is not allowed. You can set <code>status</code> to <code>ENABLED</code> by calling <code>UpdateTopicRuleDestination</code>.</p> </dd> <dt>ERROR</dt> <dd> <p>Confirmation could not be completed, for example if the confirmation timed out. You can call <code>GetTopicRuleDestination</code> for details about the error. You can set <code>status</code> to <code>IN_PROGRESS</code> by calling <code>UpdateTopicRuleDestination</code>. Calling <code>UpdateTopicRuleDestination</code> causes a new confirmation challenge to be sent to your confirmation endpoint.</p> </dd> </dl>',
        ),
      ),
    }),
  )
  .output(UpdateTopicRuleDestinationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDestinationsArn = os
  .route({
    method: 'GET',
    path: '/destinations/{arn}',
    description:
      '<p>Gets information about a topic rule destination.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">GetTopicRuleDestination</a> action.</p>',
    successDescription: 'Success',
  })
  .input(v.object({ arn: v.string() }))
  .output(GetTopicRuleDestinationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDestinationsArn = os
  .route({
    method: 'DELETE',
    path: '/destinations/{arn}',
    description:
      '<p>Deletes a topic rule destination.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">DeleteTopicRuleDestination</a> action.</p>',
    successDescription: 'Success',
  })
  .input(v.object({ arn: v.string() }))
  .output(DeleteTopicRuleDestinationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
