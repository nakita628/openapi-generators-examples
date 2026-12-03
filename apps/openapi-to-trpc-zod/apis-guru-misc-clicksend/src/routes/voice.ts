import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const voiceRouter = t.router({
  putVoiceCancelAll: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getVoiceHistoryExportFilenameFilename: t.procedure
    .input(z.object({ filename: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVoiceHistoryDateFromDateFromDateToDateTo: t.procedure
    .input(z.object({ date_from: z.string(), date_to: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVoiceLang: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postVoicePrice: t.procedure
    .input(
      z
        .object({
          body: z.string().meta({ description: 'Your message.' }),
          country: z
            .string()
            .meta({ description: 'The country of the recipient.' })
            .exactOptional(),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVoiceReceipts: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postVoiceReceipts: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putVoiceReceiptsReadDateBeforeDateBefore: t.procedure
    .input(z.object({ date_before: z.number() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVoiceReceiptsMessageId: t.procedure.input(z.object({ message_id: z.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postVoiceSend: t.procedure
    .input(
      z
        .object({
          body: z.string().meta({ description: 'Your message.' }),
          country: z
            .string()
            .meta({ description: 'The country of the recipient.' })
            .exactOptional(),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putVoiceMessageIdCancel: t.procedure.input(z.object({ message_id: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
