import { oc } from '@orpc/contract'
import * as v from 'valibot'
import {
  CreateMessageResponseSchema,
  CurrencySchema,
  DeleteMessageResponseSchema,
  GetMessageResponseSchema,
  GetMessagesResponseSchema,
  UpdateMessageResponseSchema,
} from './components'

export const contract = {
  getSmsMessages: oc
    .route({
      method: 'GET',
      path: '/sms/messages',
      tags: ['Messages'],
      summary: 'List Messages',
      description: 'List Messages',
      successDescription: 'Messages',
    })
    .input(
      v.object({
        raw: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        cursor: v.optional(v.nullable(v.string())),
        limit: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 200 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(200),
              ),
              '20',
            ),
            v.metadata({ default: 20 }),
          ),
        ),
        fields: v.optional(v.nullable(v.string())),
      }),
    )
    .output(GetMessagesResponseSchema),
  postSmsMessages: oc
    .route({
      method: 'POST',
      path: '/sms/messages',
      tags: ['Messages'],
      summary: 'Create Message',
      description: 'Create Message',
      successStatus: 201,
      successDescription: 'Messages',
    })
    .input(
      v.object({
        raw: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        body: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(1600)),
          v.description('The message text.'),
          v.metadata({ examples: ['Hi! How are you doing?'] }),
        ),
        created_at: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('The date and time when the object was created.'),
            v.metadata({ examples: ['2020-09-30T07:43:32.000Z'], readOnly: true }),
          ),
        ),
        created_by: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('The user who created the object.'),
            v.metadata({ examples: ['12345'], readOnly: true }),
          ),
        ),
        direction: v.optional(
          v.pipe(
            v.picklist(['inbound', 'outbound-api', 'outbound-call', 'outbound-reply', 'unknown']),
            v.description('The direction of the message.'),
            v.metadata({ examples: ['outbound-api'], readOnly: true }),
          ),
        ),
        error: v.optional(
          v.pipe(
            v.partial(
              v.object({
                code: v.pipe(
                  v.string(),
                  v.description(
                    'The error_code provides more information about the failure. If the message was successful, this value is null',
                  ),
                  v.metadata({ examples: ['X1'], readOnly: true }),
                ),
                message: v.pipe(
                  v.string(),
                  v.metadata({ examples: ['Something went wrong'], readOnly: true }),
                ),
              }),
            ),
            v.description('The error returned if your message status is failed or undelivered.'),
            v.metadata({
              examples: [{ code: 'X1', message: 'Something went wrong' }],
              readOnly: true,
            }),
          ),
        ),
        from: v.pipe(
          v.string(),
          v.description('The phone number that initiated the message.'),
          v.metadata({ examples: ['+15017122661'] }),
        ),
        id: v.optional(
          v.pipe(
            v.string(),
            v.description('A unique identifier for an object.'),
            v.metadata({ examples: ['12345'], readOnly: true }),
          ),
        ),
        messaging_service_id: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The ID of the Messaging Service used with the message. In case of Plivo this links to the Powerpack ID.',
            ),
            v.metadata({ examples: ['123456'] }),
          ),
        ),
        number_of_media_files: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The number of media files associated with the message.'),
            v.metadata({ examples: [1], readOnly: true }),
          ),
        ),
        number_of_units: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'The number of units that make up the complete message. Messages can be split up due to the constraints of the message size.',
            ),
            v.metadata({ examples: [1], readOnly: true }),
          ),
        ),
        price: v.optional(
          v.pipe(
            v.partial(
              v.object({
                currency: CurrencySchema,
                per_unit: v.pipe(
                  v.string(),
                  v.description(''),
                  v.metadata({ examples: ['0.01'], readOnly: true }),
                ),
                total_amount: v.pipe(
                  v.string(),
                  v.description(''),
                  v.metadata({ examples: ['0.01'], readOnly: true }),
                ),
              }),
            ),
            v.description('Price of the message.'),
            v.metadata({
              examples: [{ currency: 'USD', per_unit: '0.01', total_amount: '0.01' }],
              readOnly: true,
            }),
          ),
        ),
        reference: v.optional(
          v.pipe(
            v.string(),
            v.description('A client reference.'),
            v.metadata({ examples: ['CUST001'] }),
          ),
        ),
        scheduled_at: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('The scheduled date and time of the message.'),
            v.metadata({ examples: ['2020-09-30T07:43:32.000Z'] }),
          ),
        ),
        sent_at: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('The date and time that the message was sent'),
            v.metadata({ examples: ['2020-09-30T07:43:32.000Z'], readOnly: true }),
          ),
        ),
        status: v.optional(
          v.pipe(
            v.picklist([
              'accepted',
              'scheduled',
              'canceled',
              'queued',
              'sending',
              'sent',
              'failed',
              'delivered',
              'undelivered',
              'receiving',
              'received',
              'read',
            ]),
            v.description('Status of the delivery of the message.'),
            v.metadata({ examples: ['sent'], readOnly: true }),
          ),
        ),
        subject: v.optional(v.pipe(v.string(), v.metadata({ examples: ['Picture'] }))),
        to: v.pipe(
          v.string(),
          v.description('The phone number that received the message.'),
          v.metadata({ examples: ['+15017122662'] }),
        ),
        type: v.optional(
          v.pipe(
            v.picklist(['sms', 'mms']),
            v.description('Set to sms for SMS messages and mms for MMS messages.'),
            v.metadata({ examples: ['sms'] }),
          ),
        ),
        updated_at: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.description('The date and time when the object was last updated.'),
            v.metadata({ examples: ['2020-09-30T07:43:32.000Z'], readOnly: true }),
          ),
        ),
        updated_by: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('The user who last updated the object.'),
            v.metadata({ examples: ['12345'], readOnly: true }),
          ),
        ),
        webhook_url: v.optional(
          v.pipe(
            v.string(),
            v.description('Define a webhook to receive delivery notifications.'),
            v.metadata({
              examples: ['https://unify.apideck.com/webhook/webhooks/eyz329dkffdl4949/x/sms'],
            }),
          ),
        ),
      }),
    )
    .output(CreateMessageResponseSchema),
  getSmsMessagesId: oc
    .route({
      method: 'GET',
      path: '/sms/messages/{id}',
      tags: ['Messages'],
      summary: 'Get Message',
      description: 'Get Message',
      successDescription: 'Messages',
    })
    .input(
      v.object({
        id: v.string(),
        raw: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        fields: v.optional(v.nullable(v.string())),
      }),
    )
    .output(GetMessageResponseSchema),
  deleteSmsMessagesId: oc
    .route({
      method: 'DELETE',
      path: '/sms/messages/{id}',
      tags: ['Messages'],
      summary: 'Delete Message',
      description: 'Delete Message',
      successDescription: 'Messages',
    })
    .input(
      v.object({
        id: v.string(),
        raw: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
      }),
    )
    .output(DeleteMessageResponseSchema),
  patchSmsMessagesId: oc
    .route({
      method: 'PATCH',
      path: '/sms/messages/{id}',
      tags: ['Messages'],
      summary: 'Update Message',
      description: 'Update Message',
      successDescription: 'Messages',
    })
    .input(
      v.object({
        id: v.string(),
        raw: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        body: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(1600)),
          v.description('The message text.'),
          v.metadata({ examples: ['Hi! How are you doing?'] }),
        ),
        created_at: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('The date and time when the object was created.'),
            v.metadata({ examples: ['2020-09-30T07:43:32.000Z'], readOnly: true }),
          ),
        ),
        created_by: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('The user who created the object.'),
            v.metadata({ examples: ['12345'], readOnly: true }),
          ),
        ),
        direction: v.optional(
          v.pipe(
            v.picklist(['inbound', 'outbound-api', 'outbound-call', 'outbound-reply', 'unknown']),
            v.description('The direction of the message.'),
            v.metadata({ examples: ['outbound-api'], readOnly: true }),
          ),
        ),
        error: v.optional(
          v.pipe(
            v.partial(
              v.object({
                code: v.pipe(
                  v.string(),
                  v.description(
                    'The error_code provides more information about the failure. If the message was successful, this value is null',
                  ),
                  v.metadata({ examples: ['X1'], readOnly: true }),
                ),
                message: v.pipe(
                  v.string(),
                  v.metadata({ examples: ['Something went wrong'], readOnly: true }),
                ),
              }),
            ),
            v.description('The error returned if your message status is failed or undelivered.'),
            v.metadata({
              examples: [{ code: 'X1', message: 'Something went wrong' }],
              readOnly: true,
            }),
          ),
        ),
        from: v.pipe(
          v.string(),
          v.description('The phone number that initiated the message.'),
          v.metadata({ examples: ['+15017122661'] }),
        ),
        messaging_service_id: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The ID of the Messaging Service used with the message. In case of Plivo this links to the Powerpack ID.',
            ),
            v.metadata({ examples: ['123456'] }),
          ),
        ),
        number_of_media_files: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The number of media files associated with the message.'),
            v.metadata({ examples: [1], readOnly: true }),
          ),
        ),
        number_of_units: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'The number of units that make up the complete message. Messages can be split up due to the constraints of the message size.',
            ),
            v.metadata({ examples: [1], readOnly: true }),
          ),
        ),
        price: v.optional(
          v.pipe(
            v.partial(
              v.object({
                currency: CurrencySchema,
                per_unit: v.pipe(
                  v.string(),
                  v.description(''),
                  v.metadata({ examples: ['0.01'], readOnly: true }),
                ),
                total_amount: v.pipe(
                  v.string(),
                  v.description(''),
                  v.metadata({ examples: ['0.01'], readOnly: true }),
                ),
              }),
            ),
            v.description('Price of the message.'),
            v.metadata({
              examples: [{ currency: 'USD', per_unit: '0.01', total_amount: '0.01' }],
              readOnly: true,
            }),
          ),
        ),
        reference: v.optional(
          v.pipe(
            v.string(),
            v.description('A client reference.'),
            v.metadata({ examples: ['CUST001'] }),
          ),
        ),
        scheduled_at: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('The scheduled date and time of the message.'),
            v.metadata({ examples: ['2020-09-30T07:43:32.000Z'] }),
          ),
        ),
        sent_at: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('The date and time that the message was sent'),
            v.metadata({ examples: ['2020-09-30T07:43:32.000Z'], readOnly: true }),
          ),
        ),
        status: v.optional(
          v.pipe(
            v.picklist([
              'accepted',
              'scheduled',
              'canceled',
              'queued',
              'sending',
              'sent',
              'failed',
              'delivered',
              'undelivered',
              'receiving',
              'received',
              'read',
            ]),
            v.description('Status of the delivery of the message.'),
            v.metadata({ examples: ['sent'], readOnly: true }),
          ),
        ),
        subject: v.optional(v.pipe(v.string(), v.metadata({ examples: ['Picture'] }))),
        to: v.pipe(
          v.string(),
          v.description('The phone number that received the message.'),
          v.metadata({ examples: ['+15017122662'] }),
        ),
        type: v.optional(
          v.pipe(
            v.picklist(['sms', 'mms']),
            v.description('Set to sms for SMS messages and mms for MMS messages.'),
            v.metadata({ examples: ['sms'] }),
          ),
        ),
        updated_at: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.description('The date and time when the object was last updated.'),
            v.metadata({ examples: ['2020-09-30T07:43:32.000Z'], readOnly: true }),
          ),
        ),
        updated_by: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('The user who last updated the object.'),
            v.metadata({ examples: ['12345'], readOnly: true }),
          ),
        ),
        webhook_url: v.optional(
          v.pipe(
            v.string(),
            v.description('Define a webhook to receive delivery notifications.'),
            v.metadata({
              examples: ['https://unify.apideck.com/webhook/webhooks/eyz329dkffdl4949/x/sms'],
            }),
          ),
        ),
      }),
    )
    .output(UpdateMessageResponseSchema),
}
