import { os } from '@orpc/server'
import * as v from 'valibot'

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
  .input(v.object({ filename: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getVoiceHistoryDateFromDateFromDateToDateTo = os
  .route({
    method: 'GET',
    path: '/voice/history?date_from={date_from}&date_to={date_to}',
    tags: ['Voice'],
    summary: 'Get Voice History',
  })
  .input(v.object({ date_from: v.string(), date_to: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getVoiceLang = os
  .route({ method: 'GET', path: '/voice/lang', tags: ['Voice'], summary: 'Voice Languages' })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postVoicePrice = os
  .route({ method: 'POST', path: '/voice/price', tags: ['Voice'], summary: 'Calculate Price' })
  .input(
    v.pipe(
      v.object({
        body: v.pipe(v.string(), v.description('Your message.')),
        country: v.optional(v.pipe(v.string(), v.description('The country of the recipient.'))),
        custom_string: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Your reference. Will be passed back with all replies and delivery reports.',
            ),
          ),
        ),
        lang: v.optional(
          v.pipe(
            v.string(),
            v.description('au (string, required) - See section on available languages.'),
          ),
        ),
        list_id: v.optional(
          v.pipe(
            v.number(),
            v.description("Your list ID if sending to a whole list. Can be used instead of 'to'."),
          ),
        ),
        require_input: v.optional(
          v.pipe(
            v.number(),
            v.description(
              'Whether you want to receive a keypress from the call recipient (1 for on, 0 [default] for off)',
            ),
          ),
        ),
        schedule: v.optional(
          v.pipe(
            v.number(),
            v.description(
              'Leave blank for immediate delivery. Your schedule time as a [unix timestamp](http://help.clicksend.com/what-is-a-unix-timestamp).',
            ),
          ),
        ),
        source: v.optional(
          v.pipe(
            v.string(),
            v.description("Your method of sending e.g. 'wordpress', 'php', 'c#'."),
          ),
        ),
        to: v.pipe(
          v.string(),
          v.description(
            'Recipient number in E.164 format or local format ([more info](https://help.clicksend.com/SMS/what-format-does-the-recipient-phone-number-need-to-be-in)).',
          ),
        ),
        voice: v.pipe(v.string(), v.description("Either 'female' or 'male'.")),
      }),
      v.metadata({
        examples: [
          {
            messages: [
              {
                body: 'Jelly liquorice marshmallow candy carrot cake 4Eyffjs1vL.',
                custom_string: 'this is a test',
                lang: 'en-au',
                schedule: 1436874701,
                source: 'php',
                to: '+61411111111',
                voice: 'female',
              },
              {
                body: 'Chocolate bar icing icing oat cake carrot cake jelly cotton MWEvciEPIr.',
                custom_string: 'this is a test',
                lang: 'en-au',
                list_id: 428,
                require_input: 1,
                schedule: 1436876011,
                source: 'php',
                voice: 'female',
              },
            ],
          },
        ],
      }),
    ),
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
    v.pipe(
      v.object({
        url: v.pipe(
          v.string(),
          v.description("Your URL if using the push option or 'poll' if using the pull option."),
        ),
      }),
      v.metadata({ examples: [{ url: 'http://yourdomain.com' }] }),
    ),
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
    v.object({
      date_before: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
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
  .input(v.object({ message_id: v.string() }))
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
    v.pipe(
      v.object({
        body: v.pipe(v.string(), v.description('Your message.')),
        country: v.optional(v.pipe(v.string(), v.description('The country of the recipient.'))),
        custom_string: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Your reference. Will be passed back with all replies and delivery reports.',
            ),
          ),
        ),
        lang: v.optional(
          v.pipe(
            v.string(),
            v.description('au (string, required) - See section on available languages.'),
          ),
        ),
        list_id: v.optional(
          v.pipe(
            v.number(),
            v.description(
              "Your list ID if sending to a whole list. Can be used instead of 'to'. Will override 'to' if both are used.",
            ),
          ),
        ),
        machine_detection: v.optional(
          v.pipe(
            v.number(),
            v.description(
              'Whether to attempt to detect an answering machine or voicemail service and leave a message (1 for on, 0 [default] for off)',
            ),
          ),
        ),
        require_input: v.optional(
          v.pipe(
            v.number(),
            v.description(
              'Whether you want to receive a keypress from the call recipient (1 for on, 0 [default] for off)',
            ),
          ),
        ),
        schedule: v.optional(
          v.pipe(
            v.number(),
            v.description(
              'Leave blank for immediate delivery. Your schedule time as a [unix timestamp](http://help.clicksend.com/what-is-a-unix-timestamp).',
            ),
          ),
        ),
        source: v.optional(
          v.pipe(
            v.string(),
            v.description("Your method of sending e.g. 'wordpress', 'php', 'c#'."),
          ),
        ),
        to: v.pipe(
          v.string(),
          v.description(
            'Recipient number in E.164 format or local format ([more info](https://help.clicksend.com/SMS/what-format-does-the-recipient-phone-number-need-to-be-in)).',
          ),
        ),
        voice: v.pipe(v.string(), v.description("Either 'female' or 'male'.")),
      }),
      v.metadata({
        examples: [
          {
            messages: [
              {
                body: 'Jelly liquorice marshmallow candy carrot cake 4Eyffjs1vL.',
                custom_string: 'this is a test',
                lang: 'en-au',
                machine_detection: 1,
                require_input: 1,
                schedule: 1436874701,
                source: 'php',
                to: '+61411111111',
                voice: 'female',
              },
              {
                body: 'Chocolate bar icing icing oat cake carrot cake jelly cotton MWEvciEPIr.',
                custom_string: 'this is a test',
                lang: 'en-au',
                list_id: 428,
                schedule: 1436876011,
                source: 'php',
                voice: 'female',
              },
            ],
          },
        ],
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putVoiceMessageIdCancel = os
  .route({
    method: 'PUT',
    path: '/voice/{message_id}/cancel',
    tags: ['Voice'],
    summary: 'Cancel a Specific Voice Call',
  })
  .input(v.object({ message_id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
