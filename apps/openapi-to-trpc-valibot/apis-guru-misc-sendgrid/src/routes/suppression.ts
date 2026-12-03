import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  BlocksResponseSchema,
  BounceResponseSchema,
  InvalidEmailSchema,
  SpamReportsResponseSchema,
} from '../components'

const t = initTRPC.create()

export const suppressionRouter = t.router({
  getSuppressionBlocks: t.procedure
    .input(
      v.partial(
        v.object({
          start_time: v.pipe(v.number(), v.integer()),
          end_time: v.pipe(v.number(), v.integer()),
          limit: v.pipe(v.number(), v.integer()),
          offset: v.pipe(v.number(), v.integer()),
        }),
      ),
    )
    .output(BlocksResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSuppressionBlocks: t.procedure
    .input(
      v.pipe(
        v.partial(
          v.object({
            delete_all: v.pipe(
              v.boolean(),
              v.description('Indicates if you want to delete all blocked email addresses.'),
            ),
            emails: v.pipe(
              v.array(v.string()),
              v.description('The specific blocked email addresses that you want to delete.'),
            ),
          }),
        ),
        v.metadata({
          examples: [
            { delete_all: false, emails: ['example1@example.com', 'example2@example.com'] },
          ],
        }),
      ),
    )
    .output(v.partial(v.object({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSuppressionBlocksEmail: t.procedure
    .input(v.object({ email: v.pipe(v.string(), v.email()) }))
    .output(BlocksResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSuppressionBlocksEmail: t.procedure
    .input(v.object({ email: v.pipe(v.string(), v.email()) }))
    .output(v.partial(v.object({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSuppressionBounces: t.procedure
    .input(
      v.partial(
        v.object({
          start_time: v.pipe(v.number(), v.integer()),
          end_time: v.pipe(v.number(), v.integer()),
        }),
      ),
    )
    .output(v.array(BounceResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSuppressionBounces: t.procedure
    .input(
      v.pipe(
        v.partial(
          v.object({
            delete_all: v.pipe(
              v.boolean(),
              v.description(
                'This parameter allows you to delete **every** email in your bounce list. This should not be used with the emails parameter.',
              ),
            ),
            emails: v.pipe(
              v.array(v.string()),
              v.description(
                'Delete multiple emails from your bounce list at the same time. This should not be used with the delete_all parameter.',
              ),
            ),
          }),
        ),
        v.metadata({
          examples: [
            { delete_all: false, emails: ['example@example.com', 'example2@example.com'] },
          ],
        }),
      ),
    )
    .output(v.nullable(v.any()))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSuppressionBouncesEmail: t.procedure
    .input(v.object({ email: v.string() }))
    .output(v.array(BounceResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSuppressionBouncesEmail: t.procedure
    .input(
      v.object({
        email: v.string(),
        email_address: v.pipe(v.string(), v.email()),
        body: v.nullable(v.any()),
      }),
    )
    .output(v.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSuppressionInvalidEmails: t.procedure
    .input(
      v.partial(
        v.object({
          start_time: v.pipe(v.number(), v.integer()),
          end_time: v.pipe(v.number(), v.integer()),
          limit: v.pipe(v.number(), v.integer()),
          offset: v.pipe(v.number(), v.integer()),
        }),
      ),
    )
    .output(
      v.pipe(v.array(InvalidEmailSchema), v.description('The list of invalid email addresses.')),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSuppressionInvalidEmails: t.procedure
    .input(
      v.pipe(
        v.partial(
          v.object({
            delete_all: v.pipe(
              v.boolean(),
              v.description(
                'Indicates if you want to remove all email address from the invalid emails list.',
              ),
            ),
            emails: v.pipe(
              v.array(v.pipe(v.string(), v.email())),
              v.description('The list of specific email addresses that you want to remove.'),
            ),
          }),
        ),
        v.metadata({
          examples: [
            { delete_all: false, emails: ['example1@example.com', 'example2@example.com'] },
          ],
        }),
      ),
    )
    .output(v.partial(v.object({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSuppressionInvalidEmailsEmail: t.procedure
    .input(v.object({ email: v.string() }))
    .output(
      v.pipe(
        v.pipe(v.array(InvalidEmailSchema), v.minLength(0), v.maxLength(1)),
        v.description('A specific invalid email.'),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSuppressionInvalidEmailsEmail: t.procedure
    .input(v.object({ email: v.string() }))
    .output(v.partial(v.object({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSuppressionSpamReports: t.procedure
    .input(
      v.partial(
        v.object({
          start_time: v.pipe(v.number(), v.integer()),
          end_time: v.pipe(v.number(), v.integer()),
          limit: v.pipe(v.number(), v.integer()),
          offset: v.pipe(v.number(), v.integer()),
        }),
      ),
    )
    .output(SpamReportsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSuppressionSpamReports: t.procedure
    .input(
      v.pipe(
        v.partial(
          v.object({
            delete_all: v.pipe(
              v.boolean(),
              v.description(
                'Indicates if you want to delete all email addresses on the spam report list.',
              ),
            ),
            emails: v.pipe(
              v.array(v.string()),
              v.description(
                'A list of specific email addresses that you want to remove from the spam report list.',
              ),
            ),
          }),
        ),
        v.metadata({
          examples: [
            { delete_all: false, emails: ['example1@example.com', 'example2@example.com'] },
          ],
        }),
      ),
    )
    .output(v.partial(v.object({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSuppressionSpamReportsEmail: t.procedure
    .input(v.object({ email: v.pipe(v.string(), v.email()) }))
    .output(SpamReportsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSuppressionSpamReportsEmail: t.procedure
    .input(v.object({ email: v.pipe(v.string(), v.email()) }))
    .output(v.partial(v.object({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSuppressionUnsubscribes: t.procedure
    .input(
      v.partial(
        v.object({
          start_time: v.pipe(v.number(), v.integer()),
          end_time: v.pipe(v.number(), v.integer()),
          limit: v.pipe(v.number(), v.integer()),
          offset: v.pipe(v.number(), v.integer()),
        }),
      ),
    )
    .output(
      v.array(
        v.object({
          created: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'A Unix timestamp indicating when the recipient was added to the global suppression list.',
            ),
          ),
          email: v.pipe(
            v.pipe(v.string(), v.email()),
            v.description('The email address of the recipient who is globally suppressed.'),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
