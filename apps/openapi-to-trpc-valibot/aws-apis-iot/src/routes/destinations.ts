import { initTRPC, TRPCError } from '@trpc/server'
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

const t = initTRPC.create()

export const destinationsRouter = t.router({
  getDestinations: t.procedure
    .input(
      v.partial(
        v.object({
          maxResults: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(1000)),
          nextToken: v.string(),
        }),
      ),
    )
    .output(ListTopicRuleDestinationsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDestinations: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDestinations: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDestinationsArn: t.procedure
    .input(v.object({ arn: v.string() }))
    .output(GetTopicRuleDestinationResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDestinationsArn: t.procedure
    .input(v.object({ arn: v.string() }))
    .output(DeleteTopicRuleDestinationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
