import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { SendTransacSmsSchema } from '../components'

const t = initTRPC.create()

export const transactionalSMSRouter = t.router({
  postTransactionalSMSSend: t.procedure
    .input(SendTransacSmsSchema)
    .output(
      z.object({
        messageId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ examples: [1511882900176220] }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTransactionalSMSSms: t.procedure
    .input(SendTransacSmsSchema)
    .output(
      z.object({
        messageId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ examples: [1511882900176220] }),
        reference: z.string().meta({ examples: ['ab1cde2fgh3i4jklmno'] }),
        remainingCredits: z
          .float32()
          .meta({ description: 'Remaining SMS credits of the user', examples: [82.85] })
          .exactOptional(),
        smsCount: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: "Count of SMS's to send multiple text messages", examples: [2] })
          .exactOptional(),
        usedCredits: z
          .float32()
          .meta({ description: 'SMS credits used per text message', examples: [0.7] })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTransactionalSMSStatisticsAggregatedReport: t.procedure
    .input(
      z.object({
        startDate: z.string().exactOptional(),
        endDate: z.string().exactOptional(),
        days: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        tag: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        accepted: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'Number of accepted SMS for the timeframe', examples: [252] })
          .exactOptional(),
        blocked: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'Number of blocked contact for the timeframe', examples: [2] })
          .exactOptional(),
        delivered: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'Number of delivered SMS for the timeframe', examples: [249] })
          .exactOptional(),
        hardBounces: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'Number of hardbounces for the timeframe', examples: [1] })
          .exactOptional(),
        range: z
          .string()
          .meta({ description: 'Time frame of the report', examples: ['2016-09-08|2017-04-06'] })
          .exactOptional(),
        rejected: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'Number of rejected SMS for the timeframe', examples: [8] })
          .exactOptional(),
        replied: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'Number of answered SMS for the timeframe', examples: [12] })
          .exactOptional(),
        requests: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'Number of requests for the timeframe', examples: [263] })
          .exactOptional(),
        skipped: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'Number of skipped SMS for the timeframe', examples: [1] })
          .exactOptional(),
        softBounces: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'Number of softbounces for the timeframe', examples: [4] })
          .exactOptional(),
        unsubscribed: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'Number of unsubscription for the timeframe', examples: [6] })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTransactionalSMSStatisticsEvents: t.procedure
    .input(
      z.object({
        limit: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(0n).max(100n))
          .default(50n)
          .exactOptional(),
        startDate: z.string().exactOptional(),
        endDate: z.string().exactOptional(),
        offset: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .default(0n)
          .exactOptional(),
        days: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        phoneNumber: z.string().exactOptional(),
        event: z
          .enum([
            'bounces',
            'hardBounces',
            'softBounces',
            'delivered',
            'sent',
            'accepted',
            'unsubscription',
            'replies',
            'blocked',
            'rejected',
            'skipped',
          ])
          .exactOptional(),
        tags: z.string().exactOptional(),
        sort: z.enum(['asc', 'desc']).default('desc').exactOptional(),
      }),
    )
    .output(
      z.object({
        events: z
          .array(
            z.object({
              date: z
                .string()
                .meta({
                  description: 'UTC date-time on which the event has been generated',
                  examples: ['2017-03-12T12:30:00Z'],
                })
                .exactOptional(),
              event: z
                .enum([
                  'bounces',
                  'hardBounces',
                  'softBounces',
                  'delivered',
                  'sent',
                  'accepted',
                  'unsubscription',
                  'replies',
                  'blocked',
                  'rejected',
                  'skipped',
                ])
                .meta({ description: 'Event which occurred', examples: ['accepted'] })
                .exactOptional(),
              messageId: z
                .string()
                .meta({
                  description: 'Message ID which generated the event',
                  examples: ['1472640582425378'],
                })
                .exactOptional(),
              phoneNumber: z
                .string()
                .meta({
                  description: 'Phone number which has generated the event',
                  examples: [189001094],
                })
                .exactOptional(),
              reason: z
                .string()
                .meta({
                  description:
                    'Reason of bounce (only available if the event is hardbounce or softbounce)',
                  examples: [
                    'Message is undeliverable due to an incorrect / invalid / blacklisted / permanently barred MSISDN for this operator',
                  ],
                })
                .exactOptional(),
              reply: z.string().exactOptional(),
              tag: z
                .string()
                .meta({
                  description: 'Tag of the SMS which generated the event',
                  examples: ['CabWaiting'],
                })
                .exactOptional(),
            }),
          )
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTransactionalSMSStatisticsReports: t.procedure
    .input(
      z.object({
        startDate: z.string().exactOptional(),
        endDate: z.string().exactOptional(),
        days: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        tag: z.string().exactOptional(),
        sort: z.enum(['asc', 'desc']).default('desc').exactOptional(),
      }),
    )
    .output(
      z.object({
        reports: z
          .array(
            z.object({
              accepted: z
                .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                .transform((val) => BigInt(val))
                .pipe(z.int64())
                .meta({ description: 'Number of accepted SMS for the date', examples: [85] })
                .exactOptional(),
              blocked: z
                .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                .transform((val) => BigInt(val))
                .pipe(z.int64())
                .meta({ description: 'Number of blocked contact for the date', examples: [0] })
                .exactOptional(),
              date: z.iso
                .date()
                .meta({
                  description: 'Date for which statistics are retrieved',
                  examples: ['2017-03-17'],
                })
                .exactOptional(),
              delivered: z
                .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                .transform((val) => BigInt(val))
                .pipe(z.int64())
                .meta({ description: 'Number of delivered SMS for the date', examples: [85] })
                .exactOptional(),
              hardBounces: z
                .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                .transform((val) => BigInt(val))
                .pipe(z.int64())
                .meta({ description: 'Number of hardbounces for the date', examples: [1] })
                .exactOptional(),
              rejected: z
                .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                .transform((val) => BigInt(val))
                .pipe(z.int64())
                .meta({ description: 'Number of rejected SMS for the date', examples: [1] })
                .exactOptional(),
              replied: z
                .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                .transform((val) => BigInt(val))
                .pipe(z.int64())
                .meta({ description: 'Number of answered SMS for the date', examples: [2] })
                .exactOptional(),
              requests: z
                .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                .transform((val) => BigInt(val))
                .pipe(z.int64())
                .meta({ description: 'Number of requests for the date', examples: [87] })
                .exactOptional(),
              skipped: z
                .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                .transform((val) => BigInt(val))
                .pipe(z.int64())
                .meta({ description: 'Number of skipped SMS for the date', examples: [1] })
                .exactOptional(),
              softBounces: z
                .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                .transform((val) => BigInt(val))
                .pipe(z.int64())
                .meta({ description: 'Number of softbounces for the date', examples: [1] })
                .exactOptional(),
              unsubscribed: z
                .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                .transform((val) => BigInt(val))
                .pipe(z.int64())
                .meta({ description: 'Number of unsubscription for the date', examples: [1] })
                .exactOptional(),
            }),
          )
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTransactionalSMSTemplates: t.procedure
    .input(
      z.object({
        limit: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(0n).max(100n))
          .default(50n)
          .exactOptional(),
        offset: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .default(0n)
          .exactOptional(),
        sort: z.enum(['asc', 'desc']).default('desc').exactOptional(),
      }),
    )
    .output(
      z.object({
        count: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'Count of transactional sms templates', examples: [1] })
          .exactOptional(),
        templates: z
          .array(
            z.object({
              id: z
                .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                .transform((val) => BigInt(val))
                .pipe(z.int64())
                .meta({ description: 'ID of the template', examples: [4] })
                .exactOptional(),
              name: z
                .string()
                .meta({
                  description: 'Name of the template',
                  examples: ['Order Confirmation - EN'],
                })
                .exactOptional(),
              short_url_enabled: z
                .boolean()
                .meta({ description: 'URL shortening is enabled', examples: [false] })
                .exactOptional(),
              message: z
                .string()
                .meta({
                  description: 'message content for the sms',
                  examples: ['Thanks for your order !'],
                })
                .exactOptional(),
              compliance: z
                .object({
                  compliance_toggle: z
                    .boolean()
                    .meta({ description: 'US compliance is enabled.', examples: [true] })
                    .exactOptional(),
                  organisation_prefix: z
                    .string()
                    .meta({
                      description:
                        'A recognizable prefix will ensure your audience knows who you are. Recommended by the U.S. carriers.',
                      examples: ['BREVO'],
                    })
                    .exactOptional(),
                  stop_keyword: z
                    .string()
                    .meta({
                      description:
                        'Instructions to unsubscribe from future communications. Must include STOP keyword.',
                      examples: ['STOP'],
                    })
                    .exactOptional(),
                })
                .meta({ description: 'Manage US compliance' })
                .exactOptional(),
              encryption: z
                .boolean()
                .meta({ description: 'Enable Unicode encryption.' })
                .exactOptional(),
              unicode_sms: z
                .boolean()
                .meta({ description: 'Support unicode characters in the sms.', examples: [true] })
                .exactOptional(),
              media_file: z
                .string()
                .meta({ description: 'file name of the media.', examples: ['brv-logo.png'] })
                .exactOptional(),
              media_file_size: z
                .string()
                .meta({ description: 'file size in bytes.', examples: [39752] })
                .exactOptional(),
              media_url: z
                .string()
                .meta({
                  description: 'URL of the image.',
                  examples: [
                    'https://img-st2.mailinblue.com/1232/images/content_library/original/69282fe28f55fd22de6e0cf9.png',
                  ],
                })
                .exactOptional(),
              createdAt: z
                .string()
                .meta({
                  description: 'Creation UTC date-time of the template (YYYY-MM-DDTHH:mm:ss.SSSZ)',
                  examples: ['2025-05-01T12:30:00Z'],
                })
                .exactOptional(),
              updatedAt: z
                .string()
                .meta({
                  description: 'Creation UTC date-time of the template (YYYY-MM-DDTHH:mm:ss.SSSZ)',
                  examples: ['2025-05-01T12:30:00Z'],
                })
                .exactOptional(),
            }),
          )
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
