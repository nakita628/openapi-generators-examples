import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { InlineKeyboardMarkupSchema, LabeledPriceSchema, MessageSchema } from '../components'

const t = initTRPC.create()

export const sendInvoiceRouter = t.router({
  postSendInvoice: t.procedure
    .input(
      v.object({
        allow_sending_without_reply: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Pass *True*, if the message should be sent even if the specified replied-to message is not found',
            ),
          ),
        ),
        chat_id: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Unique identifier for the target private chat'),
        ),
        currency: v.pipe(
          v.string(),
          v.description(
            'Three-letter ISO 4217 currency code, see [more on currencies](/bots/payments#supported-currencies)',
          ),
        ),
        description: v.pipe(v.string(), v.description('Product description, 1-255 characters')),
        disable_notification: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Sends the message [silently](https://telegram.org/blog/channels-2-0#silent-messages). Users will receive a notification with no sound.',
            ),
          ),
        ),
        is_flexible: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Pass *True*, if the final price depends on the shipping method'),
          ),
        ),
        need_email: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              "Pass *True*, if you require the user's email address to complete the order",
            ),
          ),
        ),
        need_name: v.optional(
          v.pipe(
            v.boolean(),
            v.description("Pass *True*, if you require the user's full name to complete the order"),
          ),
        ),
        need_phone_number: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              "Pass *True*, if you require the user's phone number to complete the order",
            ),
          ),
        ),
        need_shipping_address: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              "Pass *True*, if you require the user's shipping address to complete the order",
            ),
          ),
        ),
        payload: v.pipe(
          v.string(),
          v.description(
            'Bot-defined invoice payload, 1-128 bytes. This will not be displayed to the user, use for your internal processes.',
          ),
        ),
        photo_height: v.optional(
          v.pipe(v.pipe(v.number(), v.integer()), v.description('Photo height')),
        ),
        photo_size: v.optional(
          v.pipe(v.pipe(v.number(), v.integer()), v.description('Photo size')),
        ),
        photo_url: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'URL of the product photo for the invoice. Can be a photo of the goods or a marketing image for a service. People like it better when they see what they are paying for.',
            ),
          ),
        ),
        photo_width: v.optional(
          v.pipe(v.pipe(v.number(), v.integer()), v.description('Photo width')),
        ),
        prices: v.pipe(
          v.array(LabeledPriceSchema),
          v.description(
            'Price breakdown, a JSON-serialized list of components (e.g. product price, tax, discount, delivery cost, delivery tax, bonus, etc.)',
          ),
        ),
        provider_data: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'A JSON-serialized data about the invoice, which will be shared with the payment provider. A detailed description of required fields should be provided by the payment provider.',
            ),
          ),
        ),
        provider_token: v.pipe(
          v.string(),
          v.description(
            'Payments provider token, obtained via [Botfather](https://t.me/botfather)',
          ),
        ),
        reply_markup: v.optional(InlineKeyboardMarkupSchema),
        reply_to_message_id: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('If the message is a reply, ID of the original message'),
          ),
        ),
        send_email_to_provider: v.optional(
          v.pipe(
            v.boolean(),
            v.description("Pass *True*, if user's email address should be sent to provider"),
          ),
        ),
        send_phone_number_to_provider: v.optional(
          v.pipe(
            v.boolean(),
            v.description("Pass *True*, if user's phone number should be sent to provider"),
          ),
        ),
        start_parameter: v.pipe(
          v.string(),
          v.description(
            'Unique deep-linking parameter that can be used to generate this invoice when used as a start parameter',
          ),
        ),
        title: v.pipe(v.string(), v.description('Product name, 1-32 characters')),
      }),
    )
    .output(v.object({ ok: v.optional(v.boolean(), true), result: MessageSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
