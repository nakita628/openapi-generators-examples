import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const faxRouter = t.router({
  getFaxHistoryExportFilenameFilename: t.procedure
    .input(v.object({ filename: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFaxHistoryDateFromDateFromDateToDateToQQOrderByOrderBy: t.procedure
    .input(
      v.object({ date_from: v.number(), date_to: v.number(), q: v.string(), order_by: v.string() }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFaxPrice: t.procedure
    .input(
      v.pipe(
        v.object({
          country: v.optional(v.pipe(v.string(), v.description('Recipient country.'))),
          custom_string: v.optional(
            v.pipe(
              v.string(),
              v.description(
                'Your reference. Will be passed back with all replies and delivery reports.',
              ),
            ),
          ),
          file_url: v.pipe(v.string(), v.description('Your URL to your PDF file.')),
          from: v.optional(
            v.pipe(v.string(), v.description('Your sender id. Must be a valid fax number.')),
          ),
          from_email: v.optional(
            v.pipe(
              v.string(),
              v.description('An email address where the reply should be emailed to.'),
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
          messages: v.pipe(v.array(v.any()), v.description('Your messages.')),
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
        }),
        v.metadata({
          examples: [
            {
              file_url:
                'https://s3-ap-southeast-2.amazonaws.com/clicksend-api-downloads/_public/_examples/document.pdf',
              messages: [
                {
                  country: 'AF',
                  custom_string: 'custom_string',
                  from_email: 'will@smith.com',
                  schedule: '1436874701',
                  source: 'php',
                  to: '+61261111111',
                },
                {
                  country: 'AF',
                  custom_string: 'custom_string',
                  from_email: 'john@doe.com',
                  schedule: '1436874701',
                  source: 'php',
                  to: '+61261111122',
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
  getFaxReceipts: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postFaxReceipts: t.procedure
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
  putFaxReceiptsRead: t.procedure
    .input(
      v.pipe(
        v.partial(
          v.object({
            date_before: v.pipe(
              v.number(),
              v.description(
                'An optional [unix timestamp](http://help.clicksend.com/what-is-a-unix-timestamp) - mark all as read before this timestamp. If not given, all receipts will be marked as read.',
              ),
            ),
          }),
        ),
        v.metadata({ examples: [{ date_before: 1441958441 }] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFaxReceiptsMessageId: t.procedure.input(v.object({ message_id: v.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postFaxSend: t.procedure
    .input(
      v.pipe(
        v.object({
          country: v.optional(v.pipe(v.string(), v.description('Recipient country.'))),
          custom_string: v.optional(
            v.pipe(
              v.string(),
              v.description(
                'Your reference. Will be passed back with all replies and delivery reports.',
              ),
            ),
          ),
          file_url: v.pipe(v.string(), v.description('Your URL to your PDF file.')),
          from: v.optional(
            v.pipe(v.string(), v.description('Your sender id. Must be a valid fax number.')),
          ),
          from_email: v.optional(
            v.pipe(
              v.string(),
              v.description('An email address where the reply should be emailed to.'),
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
          messages: v.pipe(v.array(v.any()), v.description('Your messages.')),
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
        }),
        v.metadata({
          examples: [
            {
              file_url:
                'https://s3-ap-southeast-2.amazonaws.com/clicksend-api-downloads/_public/_examples/document.pdf',
              messages: [
                {
                  country: 'AF',
                  custom_string: 'custom_string',
                  from_email: 'will@smith.com',
                  schedule: '1436874701',
                  source: 'php',
                  to: '+61261111111',
                },
                {
                  country: 'AF',
                  custom_string: 'custom_string',
                  from_email: 'john@doe.com',
                  schedule: '1436874701',
                  source: 'php',
                  to: '+61261111122',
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
})
