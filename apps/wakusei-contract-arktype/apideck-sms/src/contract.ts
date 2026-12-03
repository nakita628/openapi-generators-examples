import { oc } from '@orpc/contract'
import { type } from 'arktype'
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
      type({
        'raw?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'cursor?': type('string | null'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 200'),
        'fields?': type('string | null'),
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
      type({
        'raw?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        body: type('string')
          .narrow((data, ctx) => [...data].length <= 1600 || ctx.mustBe('at most 1600 characters'))
          .describe('The message text.'),
        'created_at?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('The date and time when the object was created.'),
        'created_by?': type('string | null').describe('The user who created the object.'),
        'direction?': type(
          "'inbound' | 'outbound-api' | 'outbound-call' | 'outbound-reply' | 'unknown'",
        ).describe('The direction of the message.'),
        'error?': type({
          'code?': type('string').describe(
            'The error_code provides more information about the failure. If the message was successful, this value is null',
          ),
          'message?': 'string',
        }).describe('The error returned if your message status is failed or undelivered.'),
        from: type('string').describe('The phone number that initiated the message.'),
        'id?': type('string').describe('A unique identifier for an object.'),
        'messaging_service_id?': type('string').describe(
          'The ID of the Messaging Service used with the message. In case of Plivo this links to the Powerpack ID.',
        ),
        'number_of_media_files?': type('number.integer').describe(
          'The number of media files associated with the message.',
        ),
        'number_of_units?': type('number.integer').describe(
          'The number of units that make up the complete message. Messages can be split up due to the constraints of the message size.',
        ),
        'price?': type({
          'currency?': CurrencySchema,
          'per_unit?': type('string').describe(''),
          'total_amount?': type('string').describe(''),
        }).describe('Price of the message.'),
        'reference?': type('string').describe('A client reference.'),
        'scheduled_at?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('The scheduled date and time of the message.'),
        'sent_at?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('The date and time that the message was sent'),
        'status?': type(
          "'accepted' | 'scheduled' | 'canceled' | 'queued' | 'sending' | 'sent' | 'failed' | 'delivered' | 'undelivered' | 'receiving' | 'received' | 'read'",
        ).describe('Status of the delivery of the message.'),
        'subject?': type('string'),
        to: type('string').describe('The phone number that received the message.'),
        'type?': type("'sms' | 'mms'").describe(
          'Set to sms for SMS messages and mms for MMS messages.',
        ),
        'updated_at?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        )
          .or('null')
          .describe('The date and time when the object was last updated.'),
        'updated_by?': type('string | null').describe('The user who last updated the object.'),
        'webhook_url?': type('string').describe(
          'Define a webhook to receive delivery notifications.',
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
      type({
        id: type('string'),
        'raw?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'fields?': type('string | null'),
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
      type({
        id: type('string'),
        'raw?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
      type({
        id: type('string'),
        'raw?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        body: type('string')
          .narrow((data, ctx) => [...data].length <= 1600 || ctx.mustBe('at most 1600 characters'))
          .describe('The message text.'),
        'created_at?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('The date and time when the object was created.'),
        'created_by?': type('string | null').describe('The user who created the object.'),
        'direction?': type(
          "'inbound' | 'outbound-api' | 'outbound-call' | 'outbound-reply' | 'unknown'",
        ).describe('The direction of the message.'),
        'error?': type({
          'code?': type('string').describe(
            'The error_code provides more information about the failure. If the message was successful, this value is null',
          ),
          'message?': 'string',
        }).describe('The error returned if your message status is failed or undelivered.'),
        from: type('string').describe('The phone number that initiated the message.'),
        'messaging_service_id?': type('string').describe(
          'The ID of the Messaging Service used with the message. In case of Plivo this links to the Powerpack ID.',
        ),
        'number_of_media_files?': type('number.integer').describe(
          'The number of media files associated with the message.',
        ),
        'number_of_units?': type('number.integer').describe(
          'The number of units that make up the complete message. Messages can be split up due to the constraints of the message size.',
        ),
        'price?': type({
          'currency?': CurrencySchema,
          'per_unit?': type('string').describe(''),
          'total_amount?': type('string').describe(''),
        }).describe('Price of the message.'),
        'reference?': type('string').describe('A client reference.'),
        'scheduled_at?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('The scheduled date and time of the message.'),
        'sent_at?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('The date and time that the message was sent'),
        'status?': type(
          "'accepted' | 'scheduled' | 'canceled' | 'queued' | 'sending' | 'sent' | 'failed' | 'delivered' | 'undelivered' | 'receiving' | 'received' | 'read'",
        ).describe('Status of the delivery of the message.'),
        'subject?': type('string'),
        to: type('string').describe('The phone number that received the message.'),
        'type?': type("'sms' | 'mms'").describe(
          'Set to sms for SMS messages and mms for MMS messages.',
        ),
        'updated_at?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        )
          .or('null')
          .describe('The date and time when the object was last updated.'),
        'updated_by?': type('string | null').describe('The user who last updated the object.'),
        'webhook_url?': type('string').describe(
          'Define a webhook to receive delivery notifications.',
        ),
      }),
    )
    .output(UpdateMessageResponseSchema),
}
