import { os } from '@orpc/server'
import * as z from 'zod'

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
  .input(z.object({ filename: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getVoiceHistoryDateFromDateFromDateToDateTo = os
  .route({
    method: 'GET',
    path: '/voice/history?date_from={date_from}&date_to={date_to}',
    tags: ['Voice'],
    summary: 'Get Voice History',
  })
  .input(z.object({ date_from: z.string(), date_to: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getVoiceLang = os
  .route({ method: 'GET', path: '/voice/lang', tags: ['Voice'], summary: 'Voice Languages' })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postVoicePrice = os
  .route({ method: 'POST', path: '/voice/price', tags: ['Voice'], summary: 'Calculate Price' })
  .input(
    z
      .object({
        body: z.string().meta({ description: 'Your message.' }),
        country: z.string().meta({ description: 'The country of the recipient.' }).exactOptional(),
        custom_string: z
          .string()
          .meta({
            description:
              'Your reference. Will be passed back with all replies and delivery reports.',
          })
          .exactOptional(),
        lang: z
          .string()
          .meta({ description: 'au (string, required) - See section on available languages.' })
          .exactOptional(),
        list_id: z
          .number()
          .meta({
            description: "Your list ID if sending to a whole list. Can be used instead of 'to'.",
          })
          .exactOptional(),
        require_input: z
          .number()
          .meta({
            description:
              'Whether you want to receive a keypress from the call recipient (1 for on, 0 [default] for off)',
          })
          .exactOptional(),
        schedule: z
          .number()
          .meta({
            description:
              'Leave blank for immediate delivery. Your schedule time as a [unix timestamp](http://help.clicksend.com/what-is-a-unix-timestamp).',
          })
          .exactOptional(),
        source: z
          .string()
          .meta({ description: "Your method of sending e.g. 'wordpress', 'php', 'c#'." })
          .exactOptional(),
        to: z
          .string()
          .meta({
            description:
              'Recipient number in E.164 format or local format ([more info](https://help.clicksend.com/SMS/what-format-does-the-recipient-phone-number-need-to-be-in)).',
          }),
        voice: z.string().meta({ description: "Either 'female' or 'male'." }),
      })
      .meta({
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
    z
      .object({
        url: z
          .string()
          .meta({
            description: "Your URL if using the push option or 'poll' if using the pull option.",
          }),
      })
      .meta({ examples: [{ url: 'http://yourdomain.com' }] }),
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
    z.object({
      date_before: z.preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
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
  .input(z.object({ message_id: z.string() }))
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
    z
      .object({
        body: z.string().meta({ description: 'Your message.' }),
        country: z.string().meta({ description: 'The country of the recipient.' }).exactOptional(),
        custom_string: z
          .string()
          .meta({
            description:
              'Your reference. Will be passed back with all replies and delivery reports.',
          })
          .exactOptional(),
        lang: z
          .string()
          .meta({ description: 'au (string, required) - See section on available languages.' })
          .exactOptional(),
        list_id: z
          .number()
          .meta({
            description:
              "Your list ID if sending to a whole list. Can be used instead of 'to'. Will override 'to' if both are used.",
          })
          .exactOptional(),
        machine_detection: z
          .number()
          .meta({
            description:
              'Whether to attempt to detect an answering machine or voicemail service and leave a message (1 for on, 0 [default] for off)',
          })
          .exactOptional(),
        require_input: z
          .number()
          .meta({
            description:
              'Whether you want to receive a keypress from the call recipient (1 for on, 0 [default] for off)',
          })
          .exactOptional(),
        schedule: z
          .number()
          .meta({
            description:
              'Leave blank for immediate delivery. Your schedule time as a [unix timestamp](http://help.clicksend.com/what-is-a-unix-timestamp).',
          })
          .exactOptional(),
        source: z
          .string()
          .meta({ description: "Your method of sending e.g. 'wordpress', 'php', 'c#'." })
          .exactOptional(),
        to: z
          .string()
          .meta({
            description:
              'Recipient number in E.164 format or local format ([more info](https://help.clicksend.com/SMS/what-format-does-the-recipient-phone-number-need-to-be-in)).',
          }),
        voice: z.string().meta({ description: "Either 'female' or 'male'." }),
      })
      .meta({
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putVoiceMessageIdCancel = os
  .route({
    method: 'PUT',
    path: '/voice/{message_id}/cancel',
    tags: ['Voice'],
    summary: 'Cancel a Specific Voice Call',
  })
  .input(z.object({ message_id: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
