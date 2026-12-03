import { os } from '@orpc/server'
import * as v from 'valibot'
import { SendTransacSmsSchema } from '../components'

export const postTransactionalSMSSend = os
  .route({
    method: 'POST',
    path: '/transactionalSMS/send',
    tags: ['Transactional SMS'],
    summary: 'Send SMS message asynchronously to a mobile number',
    description:
      '<Note>If the user includes stop code in the Transactional SMS, then it will be switched to Marketing SMS automatically and it will be interpreted as a Marketing SMS. To send Transactional SMS as Transactional, it is important not to use stop code.\nNote: For adding a stop code, client has to add reply STOP to [STOP_CODE] and the [STOP_CODE] will be replaced with the number.</Note>\n<Note title="For end users in France">Transactional SMS can be sent at any time without time restrictions. However, if a message is categorized as Marketing, it must adhere to specific time restrictions. Messages sent outside of these restricted hours will experience delays and will be processed during allowable times. Specifically, Marketing SMS cannot be processed between 10pm and 8am, on Sundays, and on French public holidays.</Note>',
    successStatus: 201,
    successDescription: 'SMS has been sent successfully to the recipient',
  })
  .input(SendTransacSmsSchema)
  .output(
    v.object({
      messageId: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.metadata({ examples: [1511882900176220] }),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTransactionalSMSSms = os
  .route({
    method: 'POST',
    path: '/transactionalSMS/sms',
    tags: ['Transactional SMS'],
    summary: 'Send SMS message to a mobile number',
    description:
      'Send a transactional SMS message to a single mobile number. The `sender`, `recipient`, and either `content` or `templateId` fields are required. The sender name is limited to 11 alphanumeric characters or 15 numeric characters, and the recipient must be a valid international phone number (6-15 digits, optional leading +). Tags can be a string or an array of up to 10 strings. The SMS type defaults to `transactional` but can be set to `marketing`; if the content includes a stop code, it is automatically treated as marketing. Returns the message ID, SMS count, credits used, and remaining credits.',
    successStatus: 201,
    successDescription: 'SMS has been sent successfully to the recipient',
  })
  .input(SendTransacSmsSchema)
  .output(
    v.object({
      messageId: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.metadata({ examples: [1511882900176220] }),
      ),
      reference: v.pipe(v.string(), v.metadata({ examples: ['ab1cde2fgh3i4jklmno'] })),
      remainingCredits: v.optional(
        v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description('Remaining SMS credits of the user'),
          v.metadata({ examples: [82.85] }),
        ),
      ),
      smsCount: v.optional(
        v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description("Count of SMS's to send multiple text messages"),
          v.metadata({ examples: [2] }),
        ),
      ),
      usedCredits: v.optional(
        v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description('SMS credits used per text message'),
          v.metadata({ examples: [0.7] }),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTransactionalSMSStatisticsAggregatedReport = os
  .route({
    method: 'GET',
    path: '/transactionalSMS/statistics/aggregatedReport',
    tags: ['Transactional SMS'],
    summary: 'Get your SMS activity aggregated over a period of time',
    description:
      'Retrieve an aggregated report of your transactional SMS activity over a specified time period, including counts for requests, delivered, hard bounces, soft bounces, blocked, unsubscribed, replied, accepted, rejected, and skipped messages. Filter by date range using `startDate` and `endDate` (both required together, YYYY-MM-DD format) or by a number of past `days` (not compatible with date range). You can further narrow results by `tag`. If no date filter is provided, the report covers all available data and returns the auto-detected date range.',
    successDescription: 'Aggregated SMS report informations',
  })
  .input(
    v.object({
      startDate: v.optional(v.string()),
      endDate: v.optional(v.string()),
      days: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      tag: v.optional(v.string()),
    }),
  )
  .output(
    v.partial(
      v.object({
        accepted: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('Number of accepted SMS for the timeframe'),
          v.metadata({ examples: [252] }),
        ),
        blocked: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('Number of blocked contact for the timeframe'),
          v.metadata({ examples: [2] }),
        ),
        delivered: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('Number of delivered SMS for the timeframe'),
          v.metadata({ examples: [249] }),
        ),
        hardBounces: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('Number of hardbounces for the timeframe'),
          v.metadata({ examples: [1] }),
        ),
        range: v.pipe(
          v.string(),
          v.description('Time frame of the report'),
          v.metadata({ examples: ['2016-09-08|2017-04-06'] }),
        ),
        rejected: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('Number of rejected SMS for the timeframe'),
          v.metadata({ examples: [8] }),
        ),
        replied: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('Number of answered SMS for the timeframe'),
          v.metadata({ examples: [12] }),
        ),
        requests: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('Number of requests for the timeframe'),
          v.metadata({ examples: [263] }),
        ),
        skipped: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('Number of skipped SMS for the timeframe'),
          v.metadata({ examples: [1] }),
        ),
        softBounces: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('Number of softbounces for the timeframe'),
          v.metadata({ examples: [4] }),
        ),
        unsubscribed: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('Number of unsubscription for the timeframe'),
          v.metadata({ examples: [6] }),
        ),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTransactionalSMSStatisticsEvents = os
  .route({
    method: 'GET',
    path: '/transactionalSMS/statistics/events',
    tags: ['Transactional SMS'],
    summary: 'Get all your SMS activity (unaggregated events)',
    description:
      'Retrieve a paginated list of individual SMS event records (unaggregated), including event type, phone number, message ID, timestamp, tag, and reason or reply content where applicable. Results default to 50 per page (max 100) and are sorted in descending order unless overridden. Filter by date range (`startDate`/`endDate`), past `days` (not compatible with date range), specific `event` type (e.g. delivered, bounces, replies), `phoneNumber`, or `tags`. Bounce events include the failure reason, and reply events include the reply content.',
    successDescription: 'Sms events report informations',
  })
  .input(
    v.object({
      limit: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(0n),
            v.maxValue(100n),
          ),
          '50',
        ),
      ),
      startDate: v.optional(v.string()),
      endDate: v.optional(v.string()),
      offset: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          '0',
        ),
      ),
      days: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      phoneNumber: v.optional(v.string()),
      event: v.optional(
        v.picklist([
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
        ]),
      ),
      tags: v.optional(v.string()),
      sort: v.optional(v.optional(v.picklist(['asc', 'desc']), 'desc')),
    }),
  )
  .output(
    v.partial(
      v.object({
        events: v.array(
          v.partial(
            v.object({
              date: v.pipe(
                v.string(),
                v.description('UTC date-time on which the event has been generated'),
                v.metadata({ examples: ['2017-03-12T12:30:00Z'] }),
              ),
              event: v.pipe(
                v.picklist([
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
                ]),
                v.description('Event which occurred'),
                v.metadata({ examples: ['accepted'] }),
              ),
              messageId: v.pipe(
                v.string(),
                v.description('Message ID which generated the event'),
                v.metadata({ examples: ['1472640582425378'] }),
              ),
              phoneNumber: v.pipe(
                v.string(),
                v.description('Phone number which has generated the event'),
                v.metadata({ examples: [189001094] }),
              ),
              reason: v.pipe(
                v.string(),
                v.description(
                  'Reason of bounce (only available if the event is hardbounce or softbounce)',
                ),
                v.metadata({
                  examples: [
                    'Message is undeliverable due to an incorrect / invalid / blacklisted / permanently barred MSISDN for this operator',
                  ],
                }),
              ),
              reply: v.string(),
              tag: v.pipe(
                v.string(),
                v.description('Tag of the SMS which generated the event'),
                v.metadata({ examples: ['CabWaiting'] }),
              ),
            }),
          ),
        ),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTransactionalSMSStatisticsReports = os
  .route({
    method: 'GET',
    path: '/transactionalSMS/statistics/reports',
    tags: ['Transactional SMS'],
    summary: 'Get your SMS activity aggregated per day',
    description:
      'Retrieve a day-by-day breakdown of your transactional SMS activity, with each entry containing the date and counts for requests, delivered, hard bounces, soft bounces, blocked, unsubscribed, replied, accepted, rejected, and skipped messages. Filter by date range using `startDate` and `endDate` (both required together, YYYY-MM-DD format), by a number of past `days` (not compatible with date range), or by `tag`. Results are sorted in descending order by default unless overridden with the `sort` parameter.',
    successDescription: 'Aggregated SMS report informations',
  })
  .input(
    v.object({
      startDate: v.optional(v.string()),
      endDate: v.optional(v.string()),
      days: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      tag: v.optional(v.string()),
      sort: v.optional(v.optional(v.picklist(['asc', 'desc']), 'desc')),
    }),
  )
  .output(
    v.partial(
      v.object({
        reports: v.array(
          v.partial(
            v.object({
              accepted: v.pipe(
                v.pipe(
                  v.union([
                    v.bigint(),
                    v.pipe(v.number(), v.integer()),
                    v.pipe(v.string(), v.regex(/^-?\d+$/)),
                  ]),
                  v.transform((input) => BigInt(input)),
                  v.minValue(-9223372036854775808n),
                  v.maxValue(9223372036854775807n),
                ),
                v.description('Number of accepted SMS for the date'),
                v.metadata({ examples: [85] }),
              ),
              blocked: v.pipe(
                v.pipe(
                  v.union([
                    v.bigint(),
                    v.pipe(v.number(), v.integer()),
                    v.pipe(v.string(), v.regex(/^-?\d+$/)),
                  ]),
                  v.transform((input) => BigInt(input)),
                  v.minValue(-9223372036854775808n),
                  v.maxValue(9223372036854775807n),
                ),
                v.description('Number of blocked contact for the date'),
                v.metadata({ examples: [0] }),
              ),
              date: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                  ),
                ),
                v.description('Date for which statistics are retrieved'),
                v.metadata({ examples: ['2017-03-17'] }),
              ),
              delivered: v.pipe(
                v.pipe(
                  v.union([
                    v.bigint(),
                    v.pipe(v.number(), v.integer()),
                    v.pipe(v.string(), v.regex(/^-?\d+$/)),
                  ]),
                  v.transform((input) => BigInt(input)),
                  v.minValue(-9223372036854775808n),
                  v.maxValue(9223372036854775807n),
                ),
                v.description('Number of delivered SMS for the date'),
                v.metadata({ examples: [85] }),
              ),
              hardBounces: v.pipe(
                v.pipe(
                  v.union([
                    v.bigint(),
                    v.pipe(v.number(), v.integer()),
                    v.pipe(v.string(), v.regex(/^-?\d+$/)),
                  ]),
                  v.transform((input) => BigInt(input)),
                  v.minValue(-9223372036854775808n),
                  v.maxValue(9223372036854775807n),
                ),
                v.description('Number of hardbounces for the date'),
                v.metadata({ examples: [1] }),
              ),
              rejected: v.pipe(
                v.pipe(
                  v.union([
                    v.bigint(),
                    v.pipe(v.number(), v.integer()),
                    v.pipe(v.string(), v.regex(/^-?\d+$/)),
                  ]),
                  v.transform((input) => BigInt(input)),
                  v.minValue(-9223372036854775808n),
                  v.maxValue(9223372036854775807n),
                ),
                v.description('Number of rejected SMS for the date'),
                v.metadata({ examples: [1] }),
              ),
              replied: v.pipe(
                v.pipe(
                  v.union([
                    v.bigint(),
                    v.pipe(v.number(), v.integer()),
                    v.pipe(v.string(), v.regex(/^-?\d+$/)),
                  ]),
                  v.transform((input) => BigInt(input)),
                  v.minValue(-9223372036854775808n),
                  v.maxValue(9223372036854775807n),
                ),
                v.description('Number of answered SMS for the date'),
                v.metadata({ examples: [2] }),
              ),
              requests: v.pipe(
                v.pipe(
                  v.union([
                    v.bigint(),
                    v.pipe(v.number(), v.integer()),
                    v.pipe(v.string(), v.regex(/^-?\d+$/)),
                  ]),
                  v.transform((input) => BigInt(input)),
                  v.minValue(-9223372036854775808n),
                  v.maxValue(9223372036854775807n),
                ),
                v.description('Number of requests for the date'),
                v.metadata({ examples: [87] }),
              ),
              skipped: v.pipe(
                v.pipe(
                  v.union([
                    v.bigint(),
                    v.pipe(v.number(), v.integer()),
                    v.pipe(v.string(), v.regex(/^-?\d+$/)),
                  ]),
                  v.transform((input) => BigInt(input)),
                  v.minValue(-9223372036854775808n),
                  v.maxValue(9223372036854775807n),
                ),
                v.description('Number of skipped SMS for the date'),
                v.metadata({ examples: [1] }),
              ),
              softBounces: v.pipe(
                v.pipe(
                  v.union([
                    v.bigint(),
                    v.pipe(v.number(), v.integer()),
                    v.pipe(v.string(), v.regex(/^-?\d+$/)),
                  ]),
                  v.transform((input) => BigInt(input)),
                  v.minValue(-9223372036854775808n),
                  v.maxValue(9223372036854775807n),
                ),
                v.description('Number of softbounces for the date'),
                v.metadata({ examples: [1] }),
              ),
              unsubscribed: v.pipe(
                v.pipe(
                  v.union([
                    v.bigint(),
                    v.pipe(v.number(), v.integer()),
                    v.pipe(v.string(), v.regex(/^-?\d+$/)),
                  ]),
                  v.transform((input) => BigInt(input)),
                  v.minValue(-9223372036854775808n),
                  v.maxValue(9223372036854775807n),
                ),
                v.description('Number of unsubscription for the date'),
                v.metadata({ examples: [1] }),
              ),
            }),
          ),
        ),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTransactionalSMSTemplates = os
  .route({
    method: 'GET',
    path: '/transactionalSMS/templates',
    tags: ['SMS Templates'],
    summary: 'Return all your created SMS templates',
    successDescription: 'transactional sms templates informations',
  })
  .input(
    v.object({
      limit: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(0n),
            v.maxValue(100n),
          ),
          '50',
        ),
      ),
      offset: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          '0',
        ),
      ),
      sort: v.optional(v.optional(v.picklist(['asc', 'desc']), 'desc')),
    }),
  )
  .output(
    v.partial(
      v.object({
        count: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('Count of transactional sms templates'),
          v.metadata({ examples: [1] }),
        ),
        templates: v.array(
          v.partial(
            v.object({
              id: v.pipe(
                v.pipe(
                  v.union([
                    v.bigint(),
                    v.pipe(v.number(), v.integer()),
                    v.pipe(v.string(), v.regex(/^-?\d+$/)),
                  ]),
                  v.transform((input) => BigInt(input)),
                  v.minValue(-9223372036854775808n),
                  v.maxValue(9223372036854775807n),
                ),
                v.description('ID of the template'),
                v.metadata({ examples: [4] }),
              ),
              name: v.pipe(
                v.string(),
                v.description('Name of the template'),
                v.metadata({ examples: ['Order Confirmation - EN'] }),
              ),
              short_url_enabled: v.pipe(
                v.boolean(),
                v.description('URL shortening is enabled'),
                v.metadata({ examples: [false] }),
              ),
              message: v.pipe(
                v.string(),
                v.description('message content for the sms'),
                v.metadata({ examples: ['Thanks for your order !'] }),
              ),
              compliance: v.pipe(
                v.partial(
                  v.object({
                    compliance_toggle: v.pipe(
                      v.boolean(),
                      v.description('US compliance is enabled.'),
                      v.metadata({ examples: [true] }),
                    ),
                    organisation_prefix: v.pipe(
                      v.string(),
                      v.description(
                        'A recognizable prefix will ensure your audience knows who you are. Recommended by the U.S. carriers.',
                      ),
                      v.metadata({ examples: ['BREVO'] }),
                    ),
                    stop_keyword: v.pipe(
                      v.string(),
                      v.description(
                        'Instructions to unsubscribe from future communications. Must include STOP keyword.',
                      ),
                      v.metadata({ examples: ['STOP'] }),
                    ),
                  }),
                ),
                v.description('Manage US compliance'),
              ),
              encryption: v.pipe(v.boolean(), v.description('Enable Unicode encryption.')),
              unicode_sms: v.pipe(
                v.boolean(),
                v.description('Support unicode characters in the sms.'),
                v.metadata({ examples: [true] }),
              ),
              media_file: v.pipe(
                v.string(),
                v.description('file name of the media.'),
                v.metadata({ examples: ['brv-logo.png'] }),
              ),
              media_file_size: v.pipe(
                v.string(),
                v.description('file size in bytes.'),
                v.metadata({ examples: [39752] }),
              ),
              media_url: v.pipe(
                v.string(),
                v.description('URL of the image.'),
                v.metadata({
                  examples: [
                    'https://img-st2.mailinblue.com/1232/images/content_library/original/69282fe28f55fd22de6e0cf9.png',
                  ],
                }),
              ),
              createdAt: v.pipe(
                v.string(),
                v.description('Creation UTC date-time of the template (YYYY-MM-DDTHH:mm:ss.SSSZ)'),
                v.metadata({ examples: ['2025-05-01T12:30:00Z'] }),
              ),
              updatedAt: v.pipe(
                v.string(),
                v.description('Creation UTC date-time of the template (YYYY-MM-DDTHH:mm:ss.SSSZ)'),
                v.metadata({ examples: ['2025-05-01T12:30:00Z'] }),
              ),
            }),
          ),
        ),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
