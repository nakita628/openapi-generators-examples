import { os } from '@orpc/server'
import { type } from 'arktype'
import { ShippingOptionSchema } from '../components'

export const postAnswerShippingQuery = os
  .route({
    method: 'POST',
    path: '/answerShippingQuery',
    description:
      'If you sent an invoice requesting a shipping address and the parameter *is\\_flexible* was specified, the Bot API will send an [Update](https://core.telegram.org/bots/api/#update) with a *shipping\\_query* field to the bot. Use this method to reply to shipping queries. On success, True is returned.',
  })
  .input(
    type({
      'error_message?': type('string').describe(
        'Required if *ok* is False. Error message in human readable form that explains why it is impossible to complete the order (e.g. "Sorry, delivery to your desired address is unavailable\'). Telegram will display this message to the user.',
      ),
      ok: type('boolean').describe(
        'Specify True if delivery to the specified address is possible and False if there are any problems (for example, if delivery to the specified address is not possible)',
      ),
      'shipping_options?': type(ShippingOptionSchema)
        .array()
        .describe(
          'Required if *ok* is True. A JSON-serialized array of available shipping options.',
        ),
      shipping_query_id: type('string').describe('Unique identifier for the query to be answered'),
    }),
  )
  .output(type({ ok: 'boolean', result: 'boolean' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
