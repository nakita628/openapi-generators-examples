import { os } from '@orpc/server'
import { type } from 'arktype'

export const postAnswerPreCheckoutQuery = os
  .route({
    method: 'POST',
    path: '/answerPreCheckoutQuery',
    description:
      'Once the user has confirmed their payment and shipping details, the Bot API sends the final confirmation in the form of an [Update](https://core.telegram.org/bots/api/#update) with the field *pre\\_checkout\\_query*. Use this method to respond to such pre-checkout queries. On success, True is returned. **Note:** The Bot API must receive an answer within 10 seconds after the pre-checkout query was sent.',
  })
  .input(
    type({
      'error_message?': type('string').describe(
        'Required if *ok* is *False*. Error message in human readable form that explains the reason for failure to proceed with the checkout (e.g. "Sorry, somebody just bought the last of our amazing black T-shirts while you were busy filling out your payment details. Please choose a different color or garment!"). Telegram will display this message to the user.',
      ),
      ok: type('boolean').describe(
        'Specify *True* if everything is alright (goods are available, etc.) and the bot is ready to proceed with the order. Use *False* if there are any problems.',
      ),
      pre_checkout_query_id: type('string').describe(
        'Unique identifier for the query to be answered',
      ),
    }),
  )
  .output(type({ ok: 'boolean', result: 'boolean' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
