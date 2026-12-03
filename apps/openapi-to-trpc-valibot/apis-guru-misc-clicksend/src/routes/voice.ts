import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const voiceRouter = t.router({
  putVoiceCancelAll: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getVoiceHistoryExportFilenameFilename: t.procedure
    .input(v.object({ filename: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVoiceHistoryDateFromDateFromDateToDateTo: t.procedure
    .input(v.object({ date_from: v.string(), date_to: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVoiceLang: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postVoicePrice: t.procedure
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
                "Your list ID if sending to a whole list. Can be used instead of 'to'.",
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVoiceReceipts: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postVoiceReceipts: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putVoiceReceiptsReadDateBeforeDateBefore: t.procedure
    .input(v.object({ date_before: v.number() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVoiceReceiptsMessageId: t.procedure.input(v.object({ message_id: v.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postVoiceSend: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putVoiceMessageIdCancel: t.procedure.input(v.object({ message_id: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
