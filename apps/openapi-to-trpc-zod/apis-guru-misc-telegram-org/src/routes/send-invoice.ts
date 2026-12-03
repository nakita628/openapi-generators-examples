import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { InlineKeyboardMarkupSchema, LabeledPriceSchema, MessageSchema } from '../components'

const t = initTRPC.create()

export const sendInvoiceRouter = t.router({
  postSendInvoice: t.procedure
    .input(
      z.object({
        allow_sending_without_reply: z
          .boolean()
          .meta({
            description:
              'Pass *True*, if the message should be sent even if the specified replied-to message is not found',
          })
          .exactOptional(),
        chat_id: z.int().meta({ description: 'Unique identifier for the target private chat' }),
        currency: z
          .string()
          .meta({
            description:
              'Three-letter ISO 4217 currency code, see [more on currencies](/bots/payments#supported-currencies)',
          }),
        description: z.string().meta({ description: 'Product description, 1-255 characters' }),
        disable_notification: z
          .boolean()
          .meta({
            description:
              'Sends the message [silently](https://telegram.org/blog/channels-2-0#silent-messages). Users will receive a notification with no sound.',
          })
          .exactOptional(),
        is_flexible: z
          .boolean()
          .meta({ description: 'Pass *True*, if the final price depends on the shipping method' })
          .exactOptional(),
        need_email: z
          .boolean()
          .meta({
            description:
              "Pass *True*, if you require the user's email address to complete the order",
          })
          .exactOptional(),
        need_name: z
          .boolean()
          .meta({
            description: "Pass *True*, if you require the user's full name to complete the order",
          })
          .exactOptional(),
        need_phone_number: z
          .boolean()
          .meta({
            description:
              "Pass *True*, if you require the user's phone number to complete the order",
          })
          .exactOptional(),
        need_shipping_address: z
          .boolean()
          .meta({
            description:
              "Pass *True*, if you require the user's shipping address to complete the order",
          })
          .exactOptional(),
        payload: z
          .string()
          .meta({
            description:
              'Bot-defined invoice payload, 1-128 bytes. This will not be displayed to the user, use for your internal processes.',
          }),
        photo_height: z.int().meta({ description: 'Photo height' }).exactOptional(),
        photo_size: z.int().meta({ description: 'Photo size' }).exactOptional(),
        photo_url: z
          .string()
          .meta({
            description:
              'URL of the product photo for the invoice. Can be a photo of the goods or a marketing image for a service. People like it better when they see what they are paying for.',
          })
          .exactOptional(),
        photo_width: z.int().meta({ description: 'Photo width' }).exactOptional(),
        prices: z
          .array(LabeledPriceSchema)
          .meta({
            description:
              'Price breakdown, a JSON-serialized list of components (e.g. product price, tax, discount, delivery cost, delivery tax, bonus, etc.)',
          }),
        provider_data: z
          .string()
          .meta({
            description:
              'A JSON-serialized data about the invoice, which will be shared with the payment provider. A detailed description of required fields should be provided by the payment provider.',
          })
          .exactOptional(),
        provider_token: z
          .string()
          .meta({
            description:
              'Payments provider token, obtained via [Botfather](https://t.me/botfather)',
          }),
        reply_markup: InlineKeyboardMarkupSchema.exactOptional(),
        reply_to_message_id: z
          .int()
          .meta({ description: 'If the message is a reply, ID of the original message' })
          .exactOptional(),
        send_email_to_provider: z
          .boolean()
          .meta({ description: "Pass *True*, if user's email address should be sent to provider" })
          .exactOptional(),
        send_phone_number_to_provider: z
          .boolean()
          .meta({ description: "Pass *True*, if user's phone number should be sent to provider" })
          .exactOptional(),
        start_parameter: z
          .string()
          .meta({
            description:
              'Unique deep-linking parameter that can be used to generate this invoice when used as a start parameter',
          }),
        title: z.string().meta({ description: 'Product name, 1-32 characters' }),
      }),
    )
    .output(z.object({ ok: z.boolean().default(true), result: MessageSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
