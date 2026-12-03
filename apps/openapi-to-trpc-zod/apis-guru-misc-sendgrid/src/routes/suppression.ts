import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        start_time: z.int().exactOptional(),
        end_time: z.int().exactOptional(),
        limit: z.int().exactOptional(),
        offset: z.int().exactOptional(),
      }),
    )
    .output(BlocksResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSuppressionBlocks: t.procedure
    .input(
      z
        .object({
          delete_all: z
            .boolean()
            .meta({ description: 'Indicates if you want to delete all blocked email addresses.' })
            .exactOptional(),
          emails: z
            .array(z.string())
            .meta({ description: 'The specific blocked email addresses that you want to delete.' })
            .exactOptional(),
        })
        .meta({
          examples: [
            { delete_all: false, emails: ['example1@example.com', 'example2@example.com'] },
          ],
        }),
    )
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSuppressionBlocksEmail: t.procedure
    .input(z.object({ email: z.email() }))
    .output(BlocksResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSuppressionBlocksEmail: t.procedure
    .input(z.object({ email: z.email() }))
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSuppressionBounces: t.procedure
    .input(z.object({ start_time: z.int().exactOptional(), end_time: z.int().exactOptional() }))
    .output(z.array(BounceResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSuppressionBounces: t.procedure
    .input(
      z
        .object({
          delete_all: z
            .boolean()
            .meta({
              description:
                'This parameter allows you to delete **every** email in your bounce list. This should not be used with the emails parameter.',
            })
            .exactOptional(),
          emails: z
            .array(z.string())
            .meta({
              description:
                'Delete multiple emails from your bounce list at the same time. This should not be used with the delete_all parameter.',
            })
            .exactOptional(),
        })
        .meta({
          examples: [
            { delete_all: false, emails: ['example@example.com', 'example2@example.com'] },
          ],
        }),
    )
    .output(z.any().nullable())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSuppressionBouncesEmail: t.procedure
    .input(z.object({ email: z.string() }))
    .output(z.array(BounceResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSuppressionBouncesEmail: t.procedure
    .input(z.object({ email: z.string(), email_address: z.email(), body: z.any().nullable() }))
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSuppressionInvalidEmails: t.procedure
    .input(
      z.object({
        start_time: z.int().exactOptional(),
        end_time: z.int().exactOptional(),
        limit: z.int().exactOptional(),
        offset: z.int().exactOptional(),
      }),
    )
    .output(
      z.array(InvalidEmailSchema).meta({ description: 'The list of invalid email addresses.' }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSuppressionInvalidEmails: t.procedure
    .input(
      z
        .object({
          delete_all: z
            .boolean()
            .meta({
              description:
                'Indicates if you want to remove all email address from the invalid emails list.',
            })
            .exactOptional(),
          emails: z
            .array(z.email())
            .meta({ description: 'The list of specific email addresses that you want to remove.' })
            .exactOptional(),
        })
        .meta({
          examples: [
            { delete_all: false, emails: ['example1@example.com', 'example2@example.com'] },
          ],
        }),
    )
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSuppressionInvalidEmailsEmail: t.procedure
    .input(z.object({ email: z.string() }))
    .output(
      z.array(InvalidEmailSchema).min(0).max(1).meta({ description: 'A specific invalid email.' }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSuppressionInvalidEmailsEmail: t.procedure
    .input(z.object({ email: z.string() }))
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSuppressionSpamReports: t.procedure
    .input(
      z.object({
        start_time: z.int().exactOptional(),
        end_time: z.int().exactOptional(),
        limit: z.int().exactOptional(),
        offset: z.int().exactOptional(),
      }),
    )
    .output(SpamReportsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSuppressionSpamReports: t.procedure
    .input(
      z
        .object({
          delete_all: z
            .boolean()
            .meta({
              description:
                'Indicates if you want to delete all email addresses on the spam report list.',
            })
            .exactOptional(),
          emails: z
            .array(z.string())
            .meta({
              description:
                'A list of specific email addresses that you want to remove from the spam report list.',
            })
            .exactOptional(),
        })
        .meta({
          examples: [
            { delete_all: false, emails: ['example1@example.com', 'example2@example.com'] },
          ],
        }),
    )
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSuppressionSpamReportsEmail: t.procedure
    .input(z.object({ email: z.email() }))
    .output(SpamReportsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSuppressionSpamReportsEmail: t.procedure
    .input(z.object({ email: z.email() }))
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSuppressionUnsubscribes: t.procedure
    .input(
      z.object({
        start_time: z.int().exactOptional(),
        end_time: z.int().exactOptional(),
        limit: z.int().exactOptional(),
        offset: z.int().exactOptional(),
      }),
    )
    .output(
      z.array(
        z.object({
          created: z
            .int()
            .meta({
              description:
                'A Unix timestamp indicating when the recipient was added to the global suppression list.',
            }),
          email: z
            .email()
            .meta({
              description: 'The email address of the recipient who is globally suppressed.',
            }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
