import { os } from '@orpc/server'
import { type } from 'arktype'
import { ConfirmTopicRuleDestinationResponseSchema } from '../components'

export const getConfirmdestinationConfirmationToken = os
  .route({
    method: 'GET',
    path: '/confirmdestination/{confirmationToken}',
    description:
      '<p>Confirms a topic rule destination. When you create a rule requiring a destination, IoT sends a confirmation message to the endpoint or base address you specify. The message includes a token which you pass back when calling <code>ConfirmTopicRuleDestination</code> to confirm that you own or have access to the endpoint.</p> <p>Requires permission to access the <a href="https://docs.aws.amazon.com/service-authorization/latest/reference/list_awsiot.html#awsiot-actions-as-permissions">ConfirmTopicRuleDestination</a> action.</p>',
    successDescription: 'Success',
  })
  .input(
    type({
      confirmationToken: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters')),
    }),
  )
  .output(ConfirmTopicRuleDestinationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
