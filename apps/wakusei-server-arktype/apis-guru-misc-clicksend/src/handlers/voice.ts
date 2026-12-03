import { os } from '@orpc/server'
import { type } from 'arktype'

export const putVoiceCancelAll = os
  .route({
    method: 'PUT',
    path: '/voice/cancel-all',
    tags: ['Voice'],
    summary: 'Cancel all Voice Calls',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getVoiceHistoryExportFilenameFilename = os
  .route({
    method: 'GET',
    path: '/voice/history/export?filename={filename}',
    tags: ['Voice'],
    summary: 'Export Voice History',
  })
  .input(type({ filename: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getVoiceHistoryDateFromDateFromDateToDateTo = os
  .route({
    method: 'GET',
    path: '/voice/history?date_from={date_from}&date_to={date_to}',
    tags: ['Voice'],
    summary: 'Get Voice History',
  })
  .input(type({ date_from: type('string'), date_to: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getVoiceLang = os
  .route({ method: 'GET', path: '/voice/lang', tags: ['Voice'], summary: 'Voice Languages' })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postVoicePrice = os
  .route({ method: 'POST', path: '/voice/price', tags: ['Voice'], summary: 'Calculate Price' })
  .input(
    type({
      body: type('string').describe('Your message.'),
      'country?': type('string').describe('The country of the recipient.'),
      'custom_string?': type('string').describe(
        'Your reference. Will be passed back with all replies and delivery reports.',
      ),
      'lang?': type('string').describe(
        'au (string, required) - See section on available languages.',
      ),
      'list_id?': type('number').describe(
        "Your list ID if sending to a whole list. Can be used instead of 'to'.",
      ),
      'require_input?': type('number').describe(
        'Whether you want to receive a keypress from the call recipient (1 for on, 0 [default] for off)',
      ),
      'schedule?': type('number').describe(
        'Leave blank for immediate delivery. Your schedule time as a [unix timestamp](http://help.clicksend.com/what-is-a-unix-timestamp).',
      ),
      'source?': type('string').describe("Your method of sending e.g. 'wordpress', 'php', 'c#'."),
      to: type('string').describe(
        'Recipient number in E.164 format or local format ([more info](https://help.clicksend.com/SMS/what-format-does-the-recipient-phone-number-need-to-be-in)).',
      ),
      voice: type('string').describe("Either 'female' or 'male'."),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getVoiceReceipts = os
  .route({ method: 'GET', path: '/voice/receipts', tags: ['Voice'], summary: 'Get Voice receipts' })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postVoiceReceipts = os
  .route({
    method: 'POST',
    path: '/voice/receipts',
    tags: ['Voice'],
    summary: 'Add a Test Delivery Receipt',
  })
  .input(
    type({
      url: type('string').describe(
        "Your URL if using the push option or 'poll' if using the pull option.",
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putVoiceReceiptsReadDateBeforeDateBefore = os
  .route({
    method: 'PUT',
    path: '/voice/receipts-read?date_before={date_before}',
    tags: ['Voice'],
    summary: 'Marked Voice Receipts as Read',
  })
  .input(
    type({
      date_before: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getVoiceReceiptsMessageId = os
  .route({
    method: 'GET',
    path: '/voice/receipts/{message_id}',
    tags: ['Voice'],
    summary: 'Get Specific Voice Receipt',
  })
  .input(type({ message_id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postVoiceSend = os
  .route({
    method: 'POST',
    path: '/voice/send',
    tags: ['Voice'],
    summary: 'Send a Voice Call',
    description:
      'You can post **up to 1000 messages** with each API call.\n\nWe support some SSML tags allowing custom breaks or pauses to be entered, and the readout rate to be altered. [More info](https://help.clicksend.com/voice/how-to-adjust-tts-voice-calls).',
  })
  .input(
    type({
      body: type('string').describe('Your message.'),
      'country?': type('string').describe('The country of the recipient.'),
      'custom_string?': type('string').describe(
        'Your reference. Will be passed back with all replies and delivery reports.',
      ),
      'lang?': type('string').describe(
        'au (string, required) - See section on available languages.',
      ),
      'list_id?': type('number').describe(
        "Your list ID if sending to a whole list. Can be used instead of 'to'. Will override 'to' if both are used.",
      ),
      'machine_detection?': type('number').describe(
        'Whether to attempt to detect an answering machine or voicemail service and leave a message (1 for on, 0 [default] for off)',
      ),
      'require_input?': type('number').describe(
        'Whether you want to receive a keypress from the call recipient (1 for on, 0 [default] for off)',
      ),
      'schedule?': type('number').describe(
        'Leave blank for immediate delivery. Your schedule time as a [unix timestamp](http://help.clicksend.com/what-is-a-unix-timestamp).',
      ),
      'source?': type('string').describe("Your method of sending e.g. 'wordpress', 'php', 'c#'."),
      to: type('string').describe(
        'Recipient number in E.164 format or local format ([more info](https://help.clicksend.com/SMS/what-format-does-the-recipient-phone-number-need-to-be-in)).',
      ),
      voice: type('string').describe("Either 'female' or 'male'."),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putVoiceMessageIdCancel = os
  .route({
    method: 'PUT',
    path: '/voice/{message_id}/cancel',
    tags: ['Voice'],
    summary: 'Cancel a Specific Voice Call',
  })
  .input(type({ message_id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
