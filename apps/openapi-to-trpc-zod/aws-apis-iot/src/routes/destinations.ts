import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        maxResults: z.int().min(1).max(1000).exactOptional(),
        nextToken: z.string().exactOptional(),
      }),
    )
    .output(ListTopicRuleDestinationsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDestinations: t.procedure
    .input(
      z.object({
        destinationConfiguration: z
          .object({
            httpUrlConfiguration: z
              .intersection(
                HttpUrlDestinationConfigurationSchema,
                z.any().meta({ description: 'Configuration of the HTTP URL.' }),
              )
              .exactOptional(),
            vpcConfiguration: z
              .intersection(
                VpcDestinationConfigurationSchema,
                z
                  .any()
                  .meta({
                    description: 'Configuration of the virtual private cloud (VPC) connection.',
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Configuration of the topic rule destination.' }),
      }),
    )
    .output(CreateTopicRuleDestinationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDestinations: t.procedure
    .input(
      z.object({
        arn: z.string().meta({ description: 'The ARN of the topic rule destination.' }),
        status: z
          .enum(['ENABLED', 'IN_PROGRESS', 'DISABLED', 'ERROR', 'DELETING'])
          .meta({
            description:
              '<p>The status of the topic rule destination. Valid values are:</p> <dl> <dt>IN_PROGRESS</dt> <dd> <p>A topic rule destination was created but has not been confirmed. You can set <code>status</code> to <code>IN_PROGRESS</code> by calling <code>UpdateTopicRuleDestination</code>. Calling <code>UpdateTopicRuleDestination</code> causes a new confirmation challenge to be sent to your confirmation endpoint.</p> </dd> <dt>ENABLED</dt> <dd> <p>Confirmation was completed, and traffic to this destination is allowed. You can set <code>status</code> to <code>DISABLED</code> by calling <code>UpdateTopicRuleDestination</code>.</p> </dd> <dt>DISABLED</dt> <dd> <p>Confirmation was completed, and traffic to this destination is not allowed. You can set <code>status</code> to <code>ENABLED</code> by calling <code>UpdateTopicRuleDestination</code>.</p> </dd> <dt>ERROR</dt> <dd> <p>Confirmation could not be completed, for example if the confirmation timed out. You can call <code>GetTopicRuleDestination</code> for details about the error. You can set <code>status</code> to <code>IN_PROGRESS</code> by calling <code>UpdateTopicRuleDestination</code>. Calling <code>UpdateTopicRuleDestination</code> causes a new confirmation challenge to be sent to your confirmation endpoint.</p> </dd> </dl>',
          }),
      }),
    )
    .output(UpdateTopicRuleDestinationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDestinationsArn: t.procedure
    .input(z.object({ arn: z.string() }))
    .output(GetTopicRuleDestinationResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDestinationsArn: t.procedure
    .input(z.object({ arn: z.string() }))
    .output(DeleteTopicRuleDestinationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
