import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import { InlineKeyboardMarkupSchema, LabeledPriceSchema, MessageSchema } from '../components'

const t = initTRPC.create()

export const sendInvoiceRouter = t.router({
  postSendInvoice: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          allow_sending_without_reply: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Pass *True*, if the message should be sent even if the specified replied-to message is not found',
            }),
          ),
          chat_id: Schema.Number.check(Schema.isInt()).annotate({
            description: 'Unique identifier for the target private chat',
          }),
          currency: Schema.String.annotate({
            description:
              'Three-letter ISO 4217 currency code, see [more on currencies](/bots/payments#supported-currencies)',
          }),
          description: Schema.String.annotate({
            description: 'Product description, 1-255 characters',
          }),
          disable_notification: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Sends the message [silently](https://telegram.org/blog/channels-2-0#silent-messages). Users will receive a notification with no sound.',
            }),
          ),
          is_flexible: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Pass *True*, if the final price depends on the shipping method',
            }),
          ),
          need_email: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                "Pass *True*, if you require the user's email address to complete the order",
            }),
          ),
          need_name: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: "Pass *True*, if you require the user's full name to complete the order",
            }),
          ),
          need_phone_number: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                "Pass *True*, if you require the user's phone number to complete the order",
            }),
          ),
          need_shipping_address: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                "Pass *True*, if you require the user's shipping address to complete the order",
            }),
          ),
          payload: Schema.String.annotate({
            description:
              'Bot-defined invoice payload, 1-128 bytes. This will not be displayed to the user, use for your internal processes.',
          }),
          photo_height: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: 'Photo height' }),
          ),
          photo_size: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: 'Photo size' }),
          ),
          photo_url: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'URL of the product photo for the invoice. Can be a photo of the goods or a marketing image for a service. People like it better when they see what they are paying for.',
            }),
          ),
          photo_width: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: 'Photo width' }),
          ),
          prices: Schema.Array(LabeledPriceSchema).annotate({
            description:
              'Price breakdown, a JSON-serialized list of components (e.g. product price, tax, discount, delivery cost, delivery tax, bonus, etc.)',
          }),
          provider_data: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A JSON-serialized data about the invoice, which will be shared with the payment provider. A detailed description of required fields should be provided by the payment provider.',
            }),
          ),
          provider_token: Schema.String.annotate({
            description:
              'Payments provider token, obtained via [Botfather](https://t.me/botfather)',
          }),
          reply_markup: Schema.optionalKey(InlineKeyboardMarkupSchema),
          reply_to_message_id: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'If the message is a reply, ID of the original message',
            }),
          ),
          send_email_to_provider: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: "Pass *True*, if user's email address should be sent to provider",
            }),
          ),
          send_phone_number_to_provider: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: "Pass *True*, if user's phone number should be sent to provider",
            }),
          ),
          start_parameter: Schema.String.annotate({
            description:
              'Unique deep-linking parameter that can be used to generate this invoice when used as a start parameter',
          }),
          title: Schema.String.annotate({ description: 'Product name, 1-32 characters' }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ok: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          result: MessageSchema,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
