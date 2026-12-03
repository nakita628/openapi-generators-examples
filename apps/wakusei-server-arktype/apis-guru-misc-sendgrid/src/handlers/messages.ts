import { os } from '@orpc/server'
import { type } from 'arktype'
import { EmailActivityResponseCommonFieldsSchema } from '../components'

export const getMessages = os
  .route({
    method: 'GET',
    path: '/messages',
    tags: ['Query', 'Messages'],
    summary: 'Filter all messages',
    description:
      'This is **BETA** functionality. You may not have access, and we reserve the right to change functionality without notice.\n\nFilter all messages to search your Email Activity. All queries need to be [URL encoded](https://meyerweb.com/eric/tools/dencoder/), and have this format:\n\n`query={query_type}="{query_content}"`\n\nencoded, this would look like this:\n\n`query=type%3D%22query_content%22`\n\nfor example:\n\nFilter by a specific email - `query=to_email%3D%22example%40example.com%22`\n\nFilter by subject line - `query=subject%3d%22A%20Great%20Subject%22`\n\n**Full list of basic query types and examples:**\n\n\n| **Filter query**    | **Unencoded Example** (put this one into the try it out query - it\'ll automatically encode it for you) | **Encoded Example** (use this one in your code)                        |\n|-----------------|----------------------------------------------------------------------------------------------------------------------------|--------------------------------------------------------------------|\n| msg_id          | msg_id=“filter0307p1las1-16816-5A023E36-1.0”                                                                               | msg_id%3D%22filter0307p1las1-16816-5A023E36-1.0%22           |\n| from_email      | from_email=“testing@sendgrid.net”                                                                                          | from_email%3D%22testing%40sendgrid.net%22                    |\n| subject         | subject="This is a subject test"                                                                                      | subject%22This%20is%20a%20subject%20test%22                  |\n| to_email        | to_email="example@example.com"                                                                                       | to_email%3D%22example%40example.com%22                       |\n| status          |                                                                                                                            | status%22processed%22                                        |\n| template_id     |                                                                                                                            |                                                                    |\n| asm_group_id    |                                                                                                                            |                                                                    |\n| api_key_id      |                                                                                                                            |                                                                    |\n| events          | status="processed"                                                                                                   | status%3D%22processed%22                                     |\n| originating_ip  |                                                                                                                            |                                                                    |\n| categories      |                                                                                                                            |                                                                    |\n| unique_args     |                                                                                                                            |                                                                    |\n| outbound_ip     |                                                                                                                            |                                                                    |\n| last_event_time | last_event_time=“2017-11-07T23:13:58Z”                                                                               | last_event_time%3D%E2%80%9C2017-11-07T23%3A13%3A58Z%E2%80%9D |\n| clicks          | clicks="0"                                                                                                           | clicks%3D%220%22                                             |\n\nFor information about building compound queries, and for the full query language functionality, see the [query language reference](https://docs.google.com/a/sendgrid.com/document/d/1fWoKTFNfg5UUsB6t9KuIcSo9CetKF_T0bGfWJ_gdPCs/edit?usp=sharing).\n\nComing soon, example compound queries: limit + to email + date',
  })
  .input(
    type({
      query: type('string'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .to('number >= 1 & number <= 1000'),
    }),
  )
  .output(
    type({
      'messages?': type(
        type(EmailActivityResponseCommonFieldsSchema).and(
          type({
            'clicks_count?': type('number.integer').describe(
              'The number of times links in the message were clicked.',
            ),
            'last_event_time?': type('number.integer').describe(
              'A timestamp of the last event received for the specific message.',
            ),
            'opens_count?': type('number.integer').describe(
              'The number of times the message was opened.',
            ),
          }),
        ),
      ).array(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMessagesDownload = os
  .route({
    method: 'POST',
    path: '/messages/download',
    tags: ['CSV (UI only)', 'V3'],
    summary: 'Request CSV',
    description:
      'This is BETA functionality. You may not have access, and we reserve the right to change functionality without notice.\n\nThis request will kick off a backend process to generate a CSV file. Once generated, the worker will then send an email for the user download the file. The link will expire in 3 days.\n\nThe CSV fill contain the last 1 million messages. This endpoint will be rate limited to 1 request every 12 hours (rate limit may change).\n\nThis endpoint is similar to the GET Single Message endpoint - the only difference is that /download is added to indicate that this is a CSV download requests but the same query is used to determine what the CSV should contain.',
    successStatus: 202,
  })
  .input(type({ 'query?': type('string') }))
  .output(type({ 'message?': 'string', 'status?': "'pending'" }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMessagesDownloadDownloadUuid = os
  .route({
    method: 'GET',
    path: '/messages/download/{download_uuid}',
    tags: ['CSV (UI only)', 'V3'],
    summary: 'Download CSV',
    description:
      '**This endpoint will return a presigned URL that can be used to download the CSV that was requested from the "Request a CSV" endpoint.**',
  })
  .input(type({ download_uuid: type('string.uuid') }))
  .output(
    type({
      csv: type('string')
        .and(/^((http[s]?|ftp):\/)?\/?([^:\/\s]+)((\/\w+)*\/)([\w\-\.]+[^#?\s]+)(.*)?(#[\w\-]+)?$/)
        .narrow((data, ctx) => [...data].length >= 5 || ctx.mustBe('at least 5 characters'))
        .describe(
          'Returns the aws signed link to the csv file which mako UI should perform a get on to trigger the csv download for the user',
        ),
      'presigned_url?': type('string.url').describe(
        'A signed link that will allow you to download the CSV file requested by the Request a CSV endpoint.',
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMessagesMsgId = os
  .route({
    method: 'GET',
    path: '/messages/{msg_id}',
    tags: ['Query', 'Messages'],
    summary: 'Filter messages by message ID',
    description:
      'This is BETA functionality. You may not have access, and we reserve the right to change functionality without notice.\n\nGet all of the details about the specified message.',
  })
  .input(type({ msg_id: type('string') }))
  .output(
    type(EmailActivityResponseCommonFieldsSchema).and(
      type({
        api_key_id: type('string')
          .and(/^[A-Za-z0-9]+/)
          .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
          .describe(
            'The ID of the API Key used to authenticate the sending request for the message.',
          ),
        asm_group_id: type('number.integer >= 1').describe(
          'The unsubscribe group associated with this email.',
        ),
        categories: type('string[]').describe('Categories users associated to the message'),
        events: type(
          type({
            'attempt_num?': type('number.integer >= 1 & number.integer <= 10').describe(
              'Used with "deferred" events to indicate the attempt number out of 10. One "deferred" entry will exists under events array for each time a message was deferred with error message from the server. ',
            ),
            bounce_type: type("'soft' | 'hard'").describe(
              'Use to distinguish between types of bounces',
            ),
            event_name: type(
              "'bounced' | 'opened' | 'clicked' | 'processed' | 'dropped' | 'delivered' | 'deferred' | 'spam_report' | 'unsubscribe' | 'group_unsubscribe' | 'group_resubscribe'",
            ).describe('Name of event'),
            http_user_agent: type('string').describe(
              'Client recipient used to click or open message',
            ),
            mx_server: type('string').describe(
              'The MX server that received the email. For example, mx.gmail.com',
            ),
            processed: type('string').describe('The date when the event was processed'),
            'reason?': type('string')
              .narrow(
                (data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
              )
              .describe(
                'Explanation of what caused the message to be "bounced", "deferred", or "blocked". Usually contains error message from the server - e.g. message from gmail why mail was deferred.',
              ),
            'url?': type('string')
              .and(
                /^((http[s]?|ftp):\/)?\/?([^:\/\s]+)((\/\w+)*\/)([\w\-\.]+[^#?\s]+)(.*)?(#[\w\-]+)?$/,
              )
              .describe('Used with "clicked" event to indicate which url the user clicked.'),
          }),
        )
          .array()
          .describe('List of events related to email message'),
        originating_ip: type('string.ip.v4').describe(
          'This is the IP of the user who sent the message.',
        ),
        outbound_ip: type('string.ip.v4').describe(
          'IP used to send to the remote Mail Transfer Agent.',
        ),
        outbound_ip_type: type("'dedicated' | 'shared'").describe(
          'Whether or not the outbound IP is dedicated vs shared',
        ),
        teammate: type('string')
          .and(/^$|^[A-Za-z0-9]+/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe("Teammate's username"),
        template_id: type('string').describe(
          'The ID associated with a Twilio SendGrid email template used to format the message.',
        ),
        unique_args: type('string').describe(
          'JSON hash of key-value pairs associated with the message.',
        ),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
