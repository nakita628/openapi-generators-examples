import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      query: z.string(),
      limit: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number().min(1).max(1000),
        )
        .default(10)
        .exactOptional(),
    }),
  )
  .output(
    z.object({
      messages: z
        .array(
          z
            .intersection(
              EmailActivityResponseCommonFieldsSchema,
              z.object({
                clicks_count: z
                  .int()
                  .meta({ description: 'The number of times links in the message were clicked.' })
                  .exactOptional(),
                last_event_time: z
                  .int()
                  .meta({
                    description: 'A timestamp of the last event received for the specific message.',
                  })
                  .exactOptional(),
                opens_count: z
                  .int()
                  .meta({ description: 'The number of times the message was opened.' })
                  .exactOptional(),
              }),
            )
            .meta({
              examples: [
                {
                  clicks_count: 2,
                  from_email: 'from@test.com',
                  last_event_time: '2017-10-13T18:56:21Z',
                  msg_id: 'abc123',
                  opens_count: 1,
                  status: 'processed',
                  subject: 'anim Duis sint veniam',
                  to_email: 'test@test.com',
                },
              ],
            }),
        )
        .exactOptional(),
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
  .input(z.object({ query: z.string().exactOptional() }))
  .output(
    z.object({ message: z.string().exactOptional(), status: z.literal('pending').exactOptional() }),
  )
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
  .input(z.object({ download_uuid: z.uuid() }))
  .output(
    z.object({
      csv: z
        .string()
        .regex(
          /^((http[s]?|ftp):\/)?\/?([^:\/\s]+)((\/\w+)*\/)([\w\-\.]+[^#?\s]+)(.*)?(#[\w\-]+)?$/,
        )
        .min(5)
        .meta({
          description:
            'Returns the aws signed link to the csv file which mako UI should perform a get on to trigger the csv download for the user',
        }),
      presigned_url: z
        .url()
        .meta({
          description:
            'A signed link that will allow you to download the CSV file requested by the Request a CSV endpoint.',
        })
        .exactOptional(),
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
  .input(z.object({ msg_id: z.string() }))
  .output(
    z
      .intersection(
        EmailActivityResponseCommonFieldsSchema,
        z
          .object({
            api_key_id: z
              .string()
              .regex(/^[A-Za-z0-9]+/)
              .min(3)
              .max(50)
              .meta({
                description:
                  'The ID of the API Key used to authenticate the sending request for the message.',
              }),
            asm_group_id: z
              .int()
              .min(1)
              .meta({ description: 'The unsubscribe group associated with this email.' }),
            categories: z
              .array(z.string())
              .meta({ description: 'Categories users associated to the message' }),
            events: z
              .array(
                z
                  .object({
                    attempt_num: z
                      .int()
                      .min(1)
                      .max(10)
                      .meta({
                        description:
                          'Used with "deferred" events to indicate the attempt number out of 10. One "deferred" entry will exists under events array for each time a message was deferred with error message from the server. ',
                      })
                      .exactOptional(),
                    bounce_type: z
                      .enum(['soft', 'hard'])
                      .meta({ description: 'Use to distinguish between types of bounces' }),
                    event_name: z
                      .enum([
                        'bounced',
                        'opened',
                        'clicked',
                        'processed',
                        'dropped',
                        'delivered',
                        'deferred',
                        'spam_report',
                        'unsubscribe',
                        'group_unsubscribe',
                        'group_resubscribe',
                      ])
                      .meta({ description: 'Name of event' }),
                    http_user_agent: z
                      .string()
                      .meta({ description: 'Client recipient used to click or open message' }),
                    mx_server: z
                      .string()
                      .meta({
                        description:
                          'The MX server that received the email. For example, mx.gmail.com',
                      }),
                    processed: z
                      .string()
                      .meta({ description: 'The date when the event was processed' }),
                    reason: z
                      .string()
                      .max(1024)
                      .meta({
                        description:
                          'Explanation of what caused the message to be "bounced", "deferred", or "blocked". Usually contains error message from the server - e.g. message from gmail why mail was deferred.',
                      })
                      .exactOptional(),
                    url: z
                      .string()
                      .regex(
                        /^((http[s]?|ftp):\/)?\/?([^:\/\s]+)((\/\w+)*\/)([\w\-\.]+[^#?\s]+)(.*)?(#[\w\-]+)?$/,
                      )
                      .meta({
                        description:
                          'Used with "clicked" event to indicate which url the user clicked.',
                      })
                      .exactOptional(),
                  })
                  .meta({
                    examples: [
                      {
                        bounce_type: 'blocked',
                        event_name: 'bounced',
                        http_user_agent: 'in tempor ex dolore est',
                        mx_server: 'quis proident',
                        processed: '2017-10-13T18:56:21Z',
                        reason: 'some reason',
                        url: 'http://3LX,MU}N=B8\'d,K}>bEma{l~!ad%peIF}y>qHfLPWQ$l9b\\!6.1H?$Z9H"il-_gZD>/JPYsGqH4x4_3v090TCtnFalXGFiAdooDxgrDAYNXShUywSxwYr8gKeyc/4sal4VJ3IxEWsG74V5MYQ0mz27jhy7n5DHsUtApQ6zXHS13uO5vYBlJHpJRfuT6/F5nIpkHre2w3eTtN7M6pg9V5stjnnsavKkzQxyTv15CMSDLFwR_BTZwofhWpyBU7B9ypYL79vT97N3LDZyoaM/fNsOLPIqfGBer_Mx9_StergbQYANyOmOSjR6pZof01ky/ZcNDhpu3CkSl4MTtQ3NMCX780pOKQ5SYIPigyvz9IC9WtrCNcOkTxdOPdY0_4MJU4EuTTPmGvO/14KaJCDjIjgrbIqpzuUEL5mET0t2VeVlwvtnOnlHaBE8sic20ze2E0Xt3ETqXyzVJRjLDKh/LWkW8OVp_xkLBCCW7LQngRukKcOiWjMXeCEhYI9HoZ0RsMEWZC8KzRaHc4OI0uXPD4M9pav1LGrI/_0t_RnBnfnqGKsBJr0kdQi/Y6QN_aeawIqX5hDNIU3MF/wWKVWLS0ZFbDfK6KVv5oAid83EpwKoazAMA8MTfEXvHQLO7k7XYWX1Il3eGXL6/wCA96I1SOabzJkZHo2HsFpIC/VBk52Lnpp0xtDH/OCdlQ5e4PpxXQeklp70LPOndr7QKSYEQNUc48n36ixvTjhgpgO8wHsFFYqGcuBMHg9oaCARppQomiQDWYuVPVDynJHdsM1_gWl4/NSs8Y9PL7DrQXOu0UiFRRE0TUsvgqyUgJzlGjUnRziyYeROO75D0K_3aTtbGbCmhaxecos40a1w0PDCNkFp1W/iHwY7922drhsoM6ShwqqwGpAh5HLuU6Q5gqyckeai6YN7HCh9DdHPhhJcatgtMHZDKfQUBVt9ecUlDgiCFF_OnRX/GpzttcsL8E2FoXL9_eAWvSqjodROqx7MZCA/ORdnR/IssPCYP1kTHTIL5mZxv4UGEpyNjUzt4GdSJJTm0nztltWDYX8_Ezl2JvpLVnGVTJxobb4yQIJhe3n64khbOFyFLKHWEniIolm/AxpZQYmseWlVqrIz3YXU59XaSbTTrdCHNhvwF1ogXiiggN6TZ2B3QY_mBEtAp/SD0ONPVqEUkTNAFWTgnnlv6ZIMdMbTw5uZwtFRlB7qDvQouml9kujGmRu6k7zZMTOwWowRNtpboLUcL2NzkVgK6N1Zi2vq/Nt4NJvM5_l1dpIIbwJv_CIcZQZOqPtRWULa2iVxfmJJQaqgLQPwSHQH1zuRJMhraEsPjqVQRC0pZpSt/24VBDN8y31Ye/y_ekWxMdZCvr978C/WrdcTi29kxjJLyT9BII7BsgT5vLuI2l7ntqRAhAUWMs/h9JR0i8RbX5OfB46q41/TfmSdgi97bCR2HfgflyypXwKhRfKYU2MVpu2Dd90WQUlm7hZV8dSfGusuMj/nPMpRVWcbnvlAdsehJCPbLv6n4qdLSPeoMBo32acAGgu1BwBG8JsBgbH43yYi5X7UdGRWKqm_ZbqaDEKH3ncU/uA8EOJb41VfGho4LUeOi1IeYwVAhFEyO6YbteYZecEubrNFZrWWjZUqhzouzY95TeWU8E4StCXVPKlYPiFiwUSX20kG0lVtDbAy/7u4f4x0cYlFOvI1UN1qoOExmNxnxzQQFeM5exWfW2JrRXq5e0UdAJr4q2o9Y_0WaGfhL/nP6Ei06YajDKr11dK5H0LX/9CGTC37HFZeopyopzP_7fvGFkqIRoGTS48pLaIFz3gwpQNlWXUFCsd/PnRlsqJ3SBQSgp_AQe2cP6iBNy2bJI8lkxwY5YVDDdjxusuCcafdjfs2aUa/4tr_iMnNBnd27GxjQI28_JGJlfbOaajVJOxuPMT4ELpYCfPiFjdSbJyE0/gCwtj0rgDKSLWJnOPJ5TAJ935gCqeIsBhOhfcZX413GdilBZRRYEjCVKfOuWzHZ3GW/8yjyk5e_WMNv5F6xggl07w90DBwpx/Q/iWfncqMuSfoeFeqHQkDL9F5W19j1cGuAcyfIYMAXztHXpgTKh9vZcsLYC7LcgKr4FQj3JjEvtnDG2PjcMjGF/MnbCRCz22Ho410_vE9M1Hpq0wdk_i5DbZKNoSwlPgey9URkpuX146TcDdsx_VWDenCepY5HwMr9CPOY9hzUs/c5AWeUMXk/gvsI81Jkv5rHpEnNBUZXYzfqkwQfffhmrc/StLCtzRRlja8dpsEWdkzoKR9Kdxq1qAs5f0sdrGjVRLTT_s1Q2P59zhA/QmS4bubi64cYot3gSIgdNnkjA2GjCp1ETVa548_U9B6boTKDVmaKJlVIDvqL84RC3WI7Er/8opi2lZ48W83Ur47BRh38oOnI0agrCyZz8bp1w_gfVRlSO8PS0i/l_/qxq5xpLbhPkdxVoyZVsNAZchfnmkIHyIk5IK6EUDXdMR21y6OvKW50ZbooAtk9ymynBj4dAYMsd25RV7FE1I1vRTsiDw52/.E5WC0Ymo2zn.qelSbhzr-4laArYiWP.dwJB6qm_6rs0Rm5UXYaYtUNbh76_jJp_X1xQUCDSgbr2KOkDU0"Q/-4dV"Yk3QGg[(O86=Pf"e17K4\'r{)kicofHSXcMmP@>VF^`~4j4F*L/1]tD+Lw!WI!@]*OZm6C`M$u96}*O<U;_cZ84k.|nIqpAaeiroItOenDBL',
                      },
                    ],
                  }),
              )
              .meta({ description: 'List of events related to email message' }),
            originating_ip: z
              .ipv4()
              .meta({ description: 'This is the IP of the user who sent the message.' }),
            outbound_ip: z
              .ipv4()
              .meta({ description: 'IP used to send to the remote Mail Transfer Agent.' }),
            outbound_ip_type: z
              .enum(['dedicated', 'shared'])
              .meta({ description: 'Whether or not the outbound IP is dedicated vs shared' }),
            teammate: z
              .string()
              .regex(/^$|^[A-Za-z0-9]+/)
              .min(0)
              .max(64)
              .meta({ description: "Teammate's username" }),
            template_id: z
              .string()
              .meta({
                description:
                  'The ID associated with a Twilio SendGrid email template used to format the message.',
              }),
            unique_args: z
              .string()
              .default('Null')
              .meta({ description: 'JSON hash of key-value pairs associated with the message.' }),
          })
          .meta({
            examples: [
              {
                api_key_id: 'sdfsdfsdf123',
                asm_group_id: 11376349,
                categories: ['hi', 'bye'],
                events: [
                  {
                    event_name: 'bounced',
                    processed: 1492453589,
                    server_response: 'some error message',
                  },
                ],
                from_email: 'jane_doe@example.com',
                msg_id: 'in aliquip id aliqua',
                originating_ip: '2.3.4.5',
                outbound_ip: '1.2.3.4',
                outbound_ip_type: 'dedicated',
                status: 'not delivered',
                subject: 'est incididunt adipisicing pariatur',
                teammate: '',
                template_id: '123e4567-e89b-12d3-a456-426655440000',
                to_email: 'send@test.com',
                unique_args: "{'key': 'value'}",
              },
            ],
          }),
      )
      .meta({
        examples: [
          {
            api_key_id: 'sdfsdfsdf123',
            asm_group_id: 11376349,
            categories: ['hi', 'bye'],
            events: [
              {
                event_name: 'bounced',
                processed: 1492453589,
                server_response: 'some error message',
              },
            ],
            from_email: 'test@test.com',
            msg_id: 'in aliquip id aliqua',
            originating_ip: '2.3.4.5',
            outbound_ip: '1.2.3.4',
            outbound_ip_type: 'dedicated',
            status: 'not delivered',
            subject: 'est incididunt adipisicing pariatur',
            teammate: '',
            template_id: '123e4567-e89b-12d3-a456-426655440000',
            to_email: 'send@test.com',
            unique_args: "{'key': 'value'}",
          },
        ],
      }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
