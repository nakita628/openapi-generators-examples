import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema, SchemaGetter, SchemaIssue } from 'effect'
import { EmailActivityResponseCommonFieldsSchema } from '../components'

const t = initTRPC.create()

export const messagesRouter = t.router({
  getMessages: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          query: Schema.String,
          limit: Schema.Number.check(
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(1000),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(10))),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          messages: Schema.optionalKey(
            Schema.Array(
              (() => {
                const M0 = EmailActivityResponseCommonFieldsSchema
                const M1 = Schema.Struct({
                  clicks_count: Schema.optionalKey(
                    Schema.Number.check(Schema.isInt()).annotate({
                      description: 'The number of times links in the message were clicked.',
                    }),
                  ),
                  last_event_time: Schema.optionalKey(
                    Schema.Number.check(Schema.isInt()).annotate({
                      description:
                        'A timestamp of the last event received for the specific message.',
                    }),
                  ),
                  opens_count: Schema.optionalKey(
                    Schema.Number.check(Schema.isInt()).annotate({
                      description: 'The number of times the message was opened.',
                    }),
                  ),
                })
                const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                  Schema.is(M0)(input) && Schema.is(M1)(input)
                return Schema.Unknown.pipe(
                  Schema.decodeTo(Schema.declare(isAll), {
                    decode: SchemaGetter.transformEffect((input) =>
                      Effect.all([
                        Schema.decodeUnknownEffect(M0)(input),
                        Schema.decodeUnknownEffect(M1)(input),
                      ]).pipe(
                        Effect.mapError((error) => error.issue),
                        Effect.flatMap((values) => {
                          const merged = values.every(
                            (value) =>
                              typeof value === 'object' && value !== null && !Array.isArray(value),
                          )
                            ? Object.assign({}, ...values)
                            : values[0]
                          return isAll(merged)
                            ? Effect.succeed(merged)
                            : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                        }),
                      ),
                    ),
                    encode: SchemaGetter.passthrough({ strict: false }),
                  }),
                )
              })().annotate({
                jsonSchemaExamples: [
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
            ),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMessagesDownload: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ query: Schema.optionalKey(Schema.String) })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          message: Schema.optionalKey(Schema.String),
          status: Schema.optionalKey(Schema.Literal('pending')),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMessagesDownloadDownloadUuid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ download_uuid: Schema.String.check(Schema.isUUID()) }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          csv: Schema.String.check(
            Schema.isPattern(
              /^((http[s]?|ftp):\/)?\/?([^:\/\s]+)((\/\w+)*\/)([\w\-\.]+[^#?\s]+)(.*)?(#[\w\-]+)?$/,
            ),
            Schema.makeFilter((input) => [...input].length >= 5, {
              expected: 'a string of at least 5 characters',
            }),
          ).annotate({
            description:
              'Returns the aws signed link to the csv file which mako UI should perform a get on to trigger the csv download for the user',
          }),
          presigned_url: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
              description:
                'A signed link that will allow you to download the CSV file requested by the Request a CSV endpoint.',
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMessagesMsgId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ msg_id: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        (() => {
          const M0 = EmailActivityResponseCommonFieldsSchema
          const M1 = Schema.Struct({
            api_key_id: Schema.String.check(
              Schema.isPattern(/^[A-Za-z0-9]+/),
              Schema.makeFilter((input) => [...input].length >= 3, {
                expected: 'a string of at least 3 characters',
              }),
              Schema.makeFilter((input) => [...input].length <= 50, {
                expected: 'a string of at most 50 characters',
              }),
            ).annotate({
              description:
                'The ID of the API Key used to authenticate the sending request for the message.',
            }),
            asm_group_id: Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
            ).annotate({ description: 'The unsubscribe group associated with this email.' }),
            categories: Schema.Array(Schema.String).annotate({
              description: 'Categories users associated to the message',
            }),
            events: Schema.Array(
              Schema.Struct({
                attempt_num: Schema.optionalKey(
                  Schema.Number.check(
                    Schema.isInt(),
                    Schema.isGreaterThanOrEqualTo(1),
                    Schema.isLessThanOrEqualTo(10),
                  ).annotate({
                    description:
                      'Used with "deferred" events to indicate the attempt number out of 10. One "deferred" entry will exists under events array for each time a message was deferred with error message from the server. ',
                  }),
                ),
                bounce_type: Schema.Literals(['soft', 'hard']).annotate({
                  description: 'Use to distinguish between types of bounces',
                }),
                event_name: Schema.Literals([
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
                ]).annotate({ description: 'Name of event' }),
                http_user_agent: Schema.String.annotate({
                  description: 'Client recipient used to click or open message',
                }),
                mx_server: Schema.String.annotate({
                  description: 'The MX server that received the email. For example, mx.gmail.com',
                }),
                processed: Schema.String.annotate({
                  description: 'The date when the event was processed',
                }),
                reason: Schema.optionalKey(
                  Schema.String.check(
                    Schema.makeFilter((input) => [...input].length <= 1024, {
                      expected: 'a string of at most 1024 characters',
                    }),
                  ).annotate({
                    description:
                      'Explanation of what caused the message to be "bounced", "deferred", or "blocked". Usually contains error message from the server - e.g. message from gmail why mail was deferred.',
                  }),
                ),
                url: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(
                      /^((http[s]?|ftp):\/)?\/?([^:\/\s]+)((\/\w+)*\/)([\w\-\.]+[^#?\s]+)(.*)?(#[\w\-]+)?$/,
                    ),
                  ).annotate({
                    description:
                      'Used with "clicked" event to indicate which url the user clicked.',
                  }),
                ),
              }).annotate({
                jsonSchemaExamples: [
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
            ).annotate({ description: 'List of events related to email message' }),
            originating_ip: Schema.String.check(
              Schema.isPattern(
                /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/,
              ),
            ).annotate({ description: 'This is the IP of the user who sent the message.' }),
            outbound_ip: Schema.String.check(
              Schema.isPattern(
                /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/,
              ),
            ).annotate({ description: 'IP used to send to the remote Mail Transfer Agent.' }),
            outbound_ip_type: Schema.Literals(['dedicated', 'shared']).annotate({
              description: 'Whether or not the outbound IP is dedicated vs shared',
            }),
            teammate: Schema.String.check(
              Schema.isPattern(/^$|^[A-Za-z0-9]+/),
              Schema.makeFilter((input) => [...input].length >= 0, {
                expected: 'a string of at least 0 characters',
              }),
              Schema.makeFilter((input) => [...input].length <= 64, {
                expected: 'a string of at most 64 characters',
              }),
            ).annotate({ description: "Teammate's username" }),
            template_id: Schema.String.annotate({
              description:
                'The ID associated with a Twilio SendGrid email template used to format the message.',
            }),
            unique_args: Schema.String.pipe(
              Schema.withDecodingDefault(Effect.succeed('Null')),
            ).annotate({
              description: 'JSON hash of key-value pairs associated with the message.',
            }),
          }).annotate({
            jsonSchemaExamples: [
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
          })
          const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
            Schema.is(M0)(input) && Schema.is(M1)(input)
          return Schema.Unknown.pipe(
            Schema.decodeTo(Schema.declare(isAll), {
              decode: SchemaGetter.transformEffect((input) =>
                Effect.all([
                  Schema.decodeUnknownEffect(M0)(input),
                  Schema.decodeUnknownEffect(M1)(input),
                ]).pipe(
                  Effect.mapError((error) => error.issue),
                  Effect.flatMap((values) => {
                    const merged = values.every(
                      (value) =>
                        typeof value === 'object' && value !== null && !Array.isArray(value),
                    )
                      ? Object.assign({}, ...values)
                      : values[0]
                    return isAll(merged)
                      ? Effect.succeed(merged)
                      : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                  }),
                ),
              ),
              encode: SchemaGetter.passthrough({ strict: false }),
            }),
          )
        })().annotate({
          jsonSchemaExamples: [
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
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
