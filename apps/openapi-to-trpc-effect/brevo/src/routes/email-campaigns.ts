import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema, SchemaGetter, SchemaIssue, SchemaTransformation } from 'effect'
import {
  AbTestVersionClicksSchema,
  AbTestVersionStatsSchema,
  GetCampaignRecipientsSchema,
  GetExtendedCampaignOverviewSchema,
  GetExtendedCampaignStatsSchema,
} from '../components'

const t = initTRPC.create()

export const emailCampaignsRouter = t.router({
  getEmailCampaigns: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          type: Schema.optionalKey(Schema.Literals(['classic', 'trigger'])),
          status: Schema.optionalKey(
            Schema.Literals([
              'suspended',
              'archive',
              'sent',
              'queued',
              'draft',
              'inProcess',
              'inReview',
              'cancelling',
              'cancelled',
            ]),
          ),
          statistics: Schema.optionalKey(
            Schema.Literals(['globalStats', 'linksStats', 'statsByDomain']),
          ),
          startDate: Schema.optionalKey(Schema.String),
          endDate: Schema.optionalKey(Schema.String),
          limit: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
              Schema.isGreaterThanOrEqualToBigInt(1n),
              Schema.isLessThanOrEqualToBigInt(100n),
            )
            .pipe(Schema.withDecodingDefault(Effect.succeed(50n))),
          offset: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            )
            .pipe(Schema.withDecodingDefault(Effect.succeed(0n))),
          sort: Schema.Literals(['asc', 'desc']).pipe(
            Schema.withDecodingDefault(Effect.succeed('desc')),
          ),
          excludeHtmlContent: Schema.optionalKey(Schema.Literals([true, false])),
          excludePdfAttachment: Schema.optionalKey(Schema.Literals([true, false])),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          campaigns: Schema.optionalKey(
            Schema.Array(
              (() => {
                const M0 = GetExtendedCampaignOverviewSchema
                const M1 = Schema.Struct({
                  recipients: GetCampaignRecipientsSchema,
                  shareLink: Schema.optionalKey(
                    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate(
                      {
                        description: 'Link to share the campaign on social medias',
                        jsonSchemaExamples: ['http://dhh.brevo.com/fhsgccc.html?t=9865448900'],
                      },
                    ),
                  ),
                  statistics: GetExtendedCampaignStatsSchema,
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
              })(),
            ),
          ),
          count: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({
                description: 'Number of Email campaigns retrieved',
                jsonSchemaExamples: [24],
              }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEmailCampaigns: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          abTesting: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({
            description:
              'Status of A/B Test. abTesting = false means it is disabled & abTesting = true means it is enabled. **subjectA, subjectB, splitRule, winnerCriteria & winnerDelay** will be considered when abTesting is set to true. subjectA & subjectB are mandatory together & subject if passed is ignored. **Can be set to true only if sendAtBestTime is false**. You will be able to set up two subject lines for your campaign and send them to a random sample of your total recipients. Half of the test group will receive version A, and the other half will receive version B\n',
            jsonSchemaExamples: [true],
          }),
          attachmentUrl: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
              description:
                'Absolute url of the attachment (no local file). Extension allowed: #### xlsx, xls, ods, docx, docm, doc, csv, pdf, txt, gif, jpg, jpeg, png, tif, tiff, rtf, bmp, cgm, css, shtml, html, htm, zip, xml, ppt, pptx, tar, ez, ics, mobi, msg, pub and eps\n',
              jsonSchemaExamples: ['https://attachment.domain.com'],
            }),
          ),
          emailExpirationDate: Schema.optionalKey(
            Schema.Struct({
              duration: Schema.optionalKey(
                Schema.Union([
                  Schema.BigInt,
                  Schema.Number.check(Schema.isInt()),
                  Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                ])
                  .pipe(
                    Schema.decodeTo(
                      Schema.BigInt,
                      SchemaTransformation.transform({
                        decode: (input) => BigInt(input),
                        encode: (output) => output,
                      }),
                    ),
                  )
                  .check(
                    Schema.isBetweenBigInt({
                      minimum: -9223372036854775808n,
                      maximum: 9223372036854775807n,
                    }),
                    Schema.isGreaterThanOrEqualToBigInt(1n),
                    Schema.isLessThanOrEqualToBigInt(3600n),
                  )
                  .annotate({
                    description:
                      'Duration of the email expiry. maximum duration can be 3600 days or 480 weeks or 120 months.',
                    jsonSchemaExamples: [30],
                  }),
              ),
              unit: Schema.optionalKey(
                Schema.Literals(['days', 'weeks', 'months']).annotate({
                  description: 'unit of the duration',
                  jsonSchemaExamples: ['weeks'],
                }),
              ),
            }).annotate({
              description:
                'To reduce your carbon footprint, set an expiration date for your email. If supported, it will be automatically deleted from the recipient’s inbox, saving storage space and energy. Learn more about setting an email expiration date. For reference , ``https://help.brevo.com/hc/en-us/articles/4413566705298-Create-an-email-campaign``',
            }),
          ),
          footer: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Footer of the email campaign',
              jsonSchemaExamples: ['[DEFAULT_FOOTER]'],
            }),
          ),
          header: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Header of the email campaign',
              jsonSchemaExamples: ['[DEFAULT_HEADER]'],
            }),
          ),
          htmlContent: Schema.optionalKey(
            Schema.String.annotate({
              description:
                '**Mandatory if htmlUrl and templateId are empty.** Body of the message (HTML). Must have more than 10 characters and be less than 1MB in size. Cannot be used together with `htmlUrl` or `templateId`.\n',
              jsonSchemaExamples: [
                '<!DOCTYPE html> <html> <body> <h1>Confirm you email</h1> <p>Please confirm your email address by clicking on the link below</p> </body> </html>',
              ],
            }),
          ),
          htmlUrl: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
              description:
                '**Mandatory if htmlContent and templateId are empty.** URL to the message (HTML). Cannot be used together with `htmlContent` or `templateId`. For example: **https://html.domain.com**\n',
              jsonSchemaExamples: ['https://html.domain.com'],
            }),
          ),
          increaseRate: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
                Schema.isGreaterThanOrEqualToBigInt(0n),
                Schema.isLessThanOrEqualToBigInt(100n),
              )
              .annotate({
                description:
                  '**Mandatory if ipWarmupEnable is set to true**. Set a percentage increase rate for warming up your ip. We recommend you set the increase rate to 30% per day. If you want to send the same number of emails every day, set the daily increase value to 0%.\n',
                jsonSchemaExamples: [70],
              }),
          ),
          initialQuota: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({
                description:
                  '**Mandatory if ipWarmupEnable is set to true**. Set an initial quota greater than 1 for warming up your ip. We recommend you set a value of 3000.\n',
                jsonSchemaExamples: [3000],
              }),
          ),
          inlineImageActivation: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({
            description:
              'Use true to embedded the images in your email. Final size of the email should be less than **4MB**. Campaigns with embedded images can _not be sent to more than 5000 contacts_\n',
            jsonSchemaExamples: [true],
          }),
          ipWarmupEnable: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({
            description:
              '**Available for dedicated ip clients**. Set this to true if you wish to warm up your ip.\n',
            jsonSchemaExamples: [true],
          }),
          mirrorActive: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Use true to enable the mirror link',
              jsonSchemaExamples: [true],
            }),
          ),
          name: Schema.String.annotate({
            description: 'Name of the campaign',
            jsonSchemaExamples: ['Newsletter - May 2017'],
          }),
          params: Schema.optionalKey(
            Schema.Record(Schema.String, Schema.Unknown).annotate({
              description:
                'Pass the set of attributes to customize the type classic campaign. For example: **{"FNAME":"Joe", "LNAME":"Doe"}**. Only available if **type** is **classic**. It\'s considered only if campaign is in _New Template Language format_. The New Template Language is dependent on the values of **subject, htmlContent/htmlUrl, sender.name & toField**\n',
              jsonSchemaExamples: [{ FNAME: 'Joe', LNAME: 'Doe' }],
            }),
          ),
          previewText: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Preview text or preheader of the email campaign',
              jsonSchemaExamples: ['Thanks for your order!'],
            }),
          ),
          recipients: Schema.optionalKey(
            Schema.Struct({
              exclusionListIds: Schema.optionalKey(
                Schema.Array(
                  Schema.Union([
                    Schema.BigInt,
                    Schema.Number.check(Schema.isInt()),
                    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                  ])
                    .pipe(
                      Schema.decodeTo(
                        Schema.BigInt,
                        SchemaTransformation.transform({
                          decode: (input) => BigInt(input),
                          encode: (output) => output,
                        }),
                      ),
                    )
                    .check(
                      Schema.isBetweenBigInt({
                        minimum: -9223372036854775808n,
                        maximum: 9223372036854775807n,
                      }),
                    )
                    .annotate({ jsonSchemaExamples: [8] }),
                ).annotate({ description: 'List ids to exclude from the campaign' }),
              ),
              exclusionSegmentIds: Schema.optionalKey(
                Schema.Array(
                  Schema.Union([
                    Schema.BigInt,
                    Schema.Number.check(Schema.isInt()),
                    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                  ])
                    .pipe(
                      Schema.decodeTo(
                        Schema.BigInt,
                        SchemaTransformation.transform({
                          decode: (input) => BigInt(input),
                          encode: (output) => output,
                        }),
                      ),
                    )
                    .check(
                      Schema.isBetweenBigInt({
                        minimum: -9223372036854775808n,
                        maximum: 9223372036854775807n,
                      }),
                    )
                    .annotate({ jsonSchemaExamples: [13] }),
                ).annotate({
                  description: 'Segment ids which have to be excluded from a campaign.\n',
                }),
              ),
              listIds: Schema.optionalKey(
                Schema.Array(
                  Schema.Union([
                    Schema.BigInt,
                    Schema.Number.check(Schema.isInt()),
                    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                  ])
                    .pipe(
                      Schema.decodeTo(
                        Schema.BigInt,
                        SchemaTransformation.transform({
                          decode: (input) => BigInt(input),
                          encode: (output) => output,
                        }),
                      ),
                    )
                    .check(
                      Schema.isBetweenBigInt({
                        minimum: -9223372036854775808n,
                        maximum: 9223372036854775807n,
                      }),
                    )
                    .annotate({ jsonSchemaExamples: [32] }),
                ).annotate({
                  description:
                    '**Mandatory if scheduledAt is not empty**. List Ids to send the campaign to\n',
                }),
              ),
              segmentIds: Schema.optionalKey(
                Schema.Array(
                  Schema.Union([
                    Schema.BigInt,
                    Schema.Number.check(Schema.isInt()),
                    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                  ])
                    .pipe(
                      Schema.decodeTo(
                        Schema.BigInt,
                        SchemaTransformation.transform({
                          decode: (input) => BigInt(input),
                          encode: (output) => output,
                        }),
                      ),
                    )
                    .check(
                      Schema.isBetweenBigInt({
                        minimum: -9223372036854775808n,
                        maximum: 9223372036854775807n,
                      }),
                    )
                    .annotate({ jsonSchemaExamples: [23] }),
                ).annotate({
                  description:
                    '**Mandatory if listIds are not used**. Segment ids to send the campaign to.\n',
                }),
              ),
            }).annotate({
              description: 'Segment ids and List ids to include/exclude from campaign',
            }),
          ),
          replyTo: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
            ).annotate({
              description: 'Email on which the campaign recipients will be able to reply to',
              jsonSchemaExamples: ['support@myshop.com'],
            }),
          ),
          scheduledAt: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Sending UTC date-time (YYYY-MM-DDTHH:mm:ss.SSSZ). **Prefer to pass your timezone in date-time format for accurate result**. If sendAtBestTime is set to true, your campaign will be sent according to the date passed (ignoring the time part). For example: **2017-06-01T12:30:00+02:00**\n',
              jsonSchemaExamples: ['2017-06-01T12:30:00+02:00'],
            }),
          ),
          sendAtBestTime: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({
            description: 'Set this to true if you want to send your campaign at best time.',
            jsonSchemaExamples: [true],
          }),
          sender: Schema.Struct({
            email: Schema.optionalKey(
              Schema.String.check(
                Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
              ).annotate({
                description:
                  'Sender email. Must be a valid email address. Cannot be used together with `id` in the same request.\n',
                jsonSchemaExamples: ['newsletter@myshop.com'],
              }),
            ),
            id: Schema.optionalKey(
              Schema.Union([
                Schema.BigInt,
                Schema.Number.check(Schema.isInt()),
                Schema.String.check(Schema.isPattern(/^-?\d+$/)),
              ])
                .pipe(
                  Schema.decodeTo(
                    Schema.BigInt,
                    SchemaTransformation.transform({
                      decode: (input) => BigInt(input),
                      encode: (output) => output,
                    }),
                  ),
                )
                .check(
                  Schema.isBetweenBigInt({
                    minimum: -9223372036854775808n,
                    maximum: 9223372036854775807n,
                  }),
                )
                .annotate({
                  description:
                    'Select the sender for the campaign on the basis of sender id. Cannot be used together with `email` in the same request. _In order to select a sender with a specific pool of IPs, dedicated IP users shall pass id (instead of email)._\n',
                  jsonSchemaExamples: [3],
                }),
            ),
            name: Schema.optionalKey(
              Schema.String.annotate({
                description: 'Sender Name',
                jsonSchemaExamples: ['Mary from MyShop'],
              }),
            ),
          }).annotate({
            description:
              'Sender details including id or email and name (optional). Only one of either Sender’s email or Sender’s ID shall be passed in one request at a time. Passing both `email` and `id` will result in an error. For example: **{"name":"xyz", "email":"example@abc.com"}** or **{"name":"xyz", "id":123}**\n',
          }),
          splitRule: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
                Schema.isGreaterThanOrEqualToBigInt(1n),
                Schema.isLessThanOrEqualToBigInt(50n),
              )
              .annotate({
                description:
                  "Add the size of your test groups. **Mandatory if abTesting = true & 'recipients' is passed**. We'll send version A and B to a random sample of recipients, and then the winning version to everyone else\n",
                jsonSchemaExamples: [50],
              }),
          ),
          subject: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Subject of the campaign. **Mandatory if abTesting is false**. Ignored if abTesting is true.\n',
              jsonSchemaExamples: ['Discover the New Collection !'],
            }),
          ),
          subjectA: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Subject A of the campaign. **Mandatory if abTesting = true**. subjectA & subjectB should have unique value\n',
              jsonSchemaExamples: ['Discover the New Collection!'],
            }),
          ),
          subjectB: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Subject B of the campaign. **Mandatory if abTesting = true**. subjectA & subjectB should have unique value\n',
              jsonSchemaExamples: ['Want to discover the New Collection?'],
            }),
          ),
          tag: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Tag of the campaign',
              jsonSchemaExamples: ['Newsletter'],
            }),
          ),
          templateId: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({
                description:
                  '**Mandatory if htmlContent and htmlUrl are empty.** Id of the transactional email template with status _active_. Used to copy only its content fetched from htmlContent/htmlUrl to an email campaign for RSS feature. Cannot be used together with `htmlContent` or `htmlUrl`.\n',
              }),
          ),
          toField: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'To personalize the **To** Field. If you want to include the first name and last name of your recipient, add **{FNAME} {LNAME}**. These contact attributes must already exist in your Brevo account. If input parameter **params** used please use **{{contact.FNAME}} {{contact.LNAME}}** for personalization\n',
              jsonSchemaExamples: ['{FNAME} {LNAME}'],
            }),
          ),
          unsubscriptionPageId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Enter an unsubscription page id. The page id is a 24 digit alphanumeric id that can be found in the URL when editing the page. If not entered, then the default unsubscription page will be used.\n',
              jsonSchemaExamples: ['62cbb7fabbe85021021aac52'],
            }),
          ),
          updateFormId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                '**Mandatory if templateId is used containing the {{ update_profile }} tag**. Enter an update profile form id. The form id is a 24 digit alphanumeric id that can be found in the URL when editing the form. If not entered, then the default update profile form will be used.\n',
              jsonSchemaExamples: ['6313436b9ad40e23b371d095'],
            }),
          ),
          utmCampaign: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Customize the utm_campaign value. If this field is empty, the campaign name will be used. Only alphanumeric characters and spaces are allowed',
              jsonSchemaExamples: ['NL_05_2017'],
            }),
          ),
          utmContent: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Customize the utm_content value. Appears on outgoing tracking links alongside utm_campaign. Only alphanumeric characters and spaces are allowed',
              jsonSchemaExamples: ['hero_button'],
            }),
          ),
          utmId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "Customize the utm_id value. Appears on outgoing tracking links alongside utm_campaign. When omitted or empty, the utm_id entry from the account's global utm_settings is used if enabled; otherwise no utm_id parameter is emitted.",
              jsonSchemaExamples: ['promo_042'],
            }),
          ),
          utmMedium: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "Customize the utm_medium value. When omitted or empty, the utm_medium entry from the account's global utm_settings is used if set; otherwise the default `email` is used.",
              jsonSchemaExamples: ['email'],
            }),
          ),
          utmSource: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "Customize the utm_source value. When omitted or empty, the utm_source entry from the account's global utm_settings is used if set; otherwise the account default (`brevo` or `sendinblue`) is used.",
              jsonSchemaExamples: ['brevo'],
            }),
          ),
          utmTerm: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Customize the utm_term value. Appears on outgoing tracking links alongside utm_campaign. Only alphanumeric characters and spaces are allowed',
              jsonSchemaExamples: ['summer_sale'],
            }),
          ),
          winnerCriteria: Schema.optionalKey(
            Schema.Literals(['open', 'click']).annotate({
              description:
                'Choose the metrics that will determinate the winning version. **Mandatory if _splitRule_ >= 1 and < 50**. If splitRule = 50, `winnerCriteria` is ignored if passed\n',
              jsonSchemaExamples: ['open'],
            }),
          ),
          winnerDelay: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
                Schema.isGreaterThanOrEqualToBigInt(1n),
                Schema.isLessThanOrEqualToBigInt(168n),
              )
              .annotate({
                description:
                  'Choose the duration of the test in hours. Maximum is 7 days, pass 24*7 = 168 hours. The winning version will be sent at the end of the test. **Mandatory if _splitRule_ >= 1 and < 50**. If splitRule = 50, `winnerDelay` is ignored if passed\n',
                jsonSchemaExamples: [50],
              }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            )
            .annotate({ description: 'ID of the object created', jsonSchemaExamples: [5] }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEmailCampaignsImages: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          imageUrl: Schema.String.annotate({
            description:
              'The absolute url of the image (**no local file**). Maximum allowed size for image is **2MB**. Allowed extensions for images are: #### jpeg, jpg, png, bmp, gif.\n',
            jsonSchemaExamples: ['https://somedomain.com/image1.jpg'],
          }),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Name shown in your Brevo image gallery. Include the file extension, e.g. product-banner.png',
              jsonSchemaExamples: ['product-banner.png'],
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          url: Schema.optionalKey(
            Schema.String.annotate({
              description: 'URL of the image uploaded',
              jsonSchemaExamples: [
                'https://img.mailinblue.com/100000/images/rnb/original/62casdase8wewq9df1c2f27c.jpeg',
              ],
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmailCampaignsCampaignId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          campaignId: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          statistics: Schema.optionalKey(
            Schema.Literals([
              'globalStats',
              'linksStats',
              'statsByDomain',
              'statsByDevice',
              'statsByBrowser',
            ]),
          ),
          excludeHtmlContent: Schema.optionalKey(Schema.Literals([true, false])),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        (() => {
          const M0 = GetExtendedCampaignOverviewSchema
          const M1 = Schema.Struct({
            recipients: GetCampaignRecipientsSchema,
            statistics: GetExtendedCampaignStatsSchema,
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
        })(),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEmailCampaignsCampaignId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          campaignId: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          abTesting: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({
            description:
              'Status of A/B Test. abTesting = false means it is disabled & abTesting = true means it is enabled. **subjectA, subjectB, splitRule, winnerCriteria & winnerDelay** will be considered when abTesting is set to true. subjectA & subjectB are mandatory together & subject if passed is ignored. **Can be set to true only if sendAtBestTime is false**. You will be able to set up two subject lines for your campaign and send them to a random sample of your total recipients. Half of the test group will receive version A, and the other half will receive version B\n',
            jsonSchemaExamples: [true],
          }),
          attachmentUrl: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
              description:
                "Absolute url of the attachment (no local file). Extension allowed: #### xlsx, xls, ods, docx, docm, doc, csv, pdf, txt, gif, jpg, jpeg, png, tif, tiff, rtf, bmp, cgm, css, shtml, html, htm, zip, xml, ppt, pptx, tar, ez, ics, mobi, msg, pub and eps'\n",
              jsonSchemaExamples: ['https://attachment.domain.com'],
            }),
          ),
          emailExpirationDate: Schema.optionalKey(
            Schema.Struct({
              duration: Schema.optionalKey(
                Schema.Union([
                  Schema.BigInt,
                  Schema.Number.check(Schema.isInt()),
                  Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                ])
                  .pipe(
                    Schema.decodeTo(
                      Schema.BigInt,
                      SchemaTransformation.transform({
                        decode: (input) => BigInt(input),
                        encode: (output) => output,
                      }),
                    ),
                  )
                  .check(
                    Schema.isBetweenBigInt({
                      minimum: -9223372036854775808n,
                      maximum: 9223372036854775807n,
                    }),
                    Schema.isGreaterThanOrEqualToBigInt(1n),
                    Schema.isLessThanOrEqualToBigInt(3600n),
                  )
                  .annotate({
                    description:
                      'Duration of the email expiry. maximum duration can be 3600 days or 480 weeks or 120 months.',
                    jsonSchemaExamples: [30],
                  }),
              ),
              unit: Schema.optionalKey(
                Schema.Literals(['days', 'weeks', 'months']).annotate({
                  description: 'unit of the duration',
                  jsonSchemaExamples: ['weeks'],
                }),
              ),
            }).annotate({
              description:
                'To reduce your carbon footprint, set an expiration date for your email. If supported, it will be automatically deleted from the recipient’s inbox, saving storage space and energy.',
            }),
          ),
          footer: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Footer of the email campaign',
              jsonSchemaExamples: ['[DEFAULT_FOOTER]'],
            }),
          ),
          header: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Header of the email campaign',
              jsonSchemaExamples: ['[DEFAULT_HEADER]'],
            }),
          ),
          htmlContent: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Body of the message (HTML version). If the campaign is designed using Drag & Drop editor via HTML content, then the design page will not have Drag & Drop editor access for that campaign. **REQUIRED if htmlUrl is empty**\n',
              jsonSchemaExamples: [
                '<!DOCTYPE html> <html> <body> <h1>Confirm you email</h1> <p>Please confirm your email address by clicking on the link below</p> </body> </html>',
              ],
            }),
          ),
          htmlUrl: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
              description:
                'Url which contents the body of the email message. **REQUIRED if htmlContent is empty**\n',
              jsonSchemaExamples: ['https://html.domain.com'],
            }),
          ),
          increaseRate: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
                Schema.isGreaterThanOrEqualToBigInt(0n),
                Schema.isLessThanOrEqualToBigInt(100n),
              )
              .annotate({
                description:
                  'Set a percentage increase rate for warming up your ip. We recommend you set the increase rate to 30% per day. If you want to send the same number of emails every day, set the daily increase value to 0%.\n',
                jsonSchemaExamples: [70],
              }),
          ),
          initialQuota: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({
                description:
                  'Set an initial quota greater than 1 for warming up your ip. We recommend you set a value of 3000.\n',
                jsonSchemaExamples: [3000],
              }),
          ),
          inlineImageActivation: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({
            description:
              'Status of inline image. inlineImageActivation = false means image can’t be embedded, & inlineImageActivation = true means image can be embedded, in the email. You cannot send a campaign of more than **4MB** with images embedded in the email. Campaigns with the images embedded in the email _must be sent to less than 5000 contacts_.\n',
            jsonSchemaExamples: [true],
          }),
          ipWarmupEnable: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({
            description:
              '**Available for dedicated ip clients**. Set this to true if you wish to warm up your ip.\n',
            jsonSchemaExamples: [true],
          }),
          mirrorActive: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Status of mirror links in campaign. mirrorActive = false means mirror links are deactivated, & mirrorActive = true means mirror links are activated, in the campaign',
              jsonSchemaExamples: [true],
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Name of the campaign',
              jsonSchemaExamples: ['Newsletter - May 2017'],
            }),
          ),
          params: Schema.optionalKey(
            Schema.Record(Schema.String, Schema.Unknown).annotate({
              description:
                'Pass the set of attributes to customize the type classic campaign. For example: **{"FNAME":"Joe", "LNAME":"Doe"}**. Only available if **type** is **classic**. It\'s considered only if campaign is in _New Template Language format_. The New Template Language is dependent on the values of **subject, htmlContent/htmlUrl, sender.name & toField**\n',
              jsonSchemaExamples: [{ FNAME: 'Joe', LNAME: 'Doe' }],
            }),
          ),
          previewText: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Preview text or preheader of the email campaign',
              jsonSchemaExamples: ['Thanks for your order!'],
            }),
          ),
          recipients: Schema.optionalKey(
            Schema.Struct({
              exclusionListIds: Schema.optionalKey(
                Schema.Array(
                  Schema.Union([
                    Schema.BigInt,
                    Schema.Number.check(Schema.isInt()),
                    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                  ])
                    .pipe(
                      Schema.decodeTo(
                        Schema.BigInt,
                        SchemaTransformation.transform({
                          decode: (input) => BigInt(input),
                          encode: (output) => output,
                        }),
                      ),
                    )
                    .check(
                      Schema.isBetweenBigInt({
                        minimum: -9223372036854775808n,
                        maximum: 9223372036854775807n,
                      }),
                    )
                    .annotate({ jsonSchemaExamples: [8] }),
                ).annotate({ description: 'List ids which have to be excluded from a campaign' }),
              ),
              exclusionSegmentIds: Schema.optionalKey(
                Schema.Array(
                  Schema.Union([
                    Schema.BigInt,
                    Schema.Number.check(Schema.isInt()),
                    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                  ])
                    .pipe(
                      Schema.decodeTo(
                        Schema.BigInt,
                        SchemaTransformation.transform({
                          decode: (input) => BigInt(input),
                          encode: (output) => output,
                        }),
                      ),
                    )
                    .check(
                      Schema.isBetweenBigInt({
                        minimum: -9223372036854775808n,
                        maximum: 9223372036854775807n,
                      }),
                    )
                    .annotate({ jsonSchemaExamples: [13] }),
                ).annotate({
                  description: 'Segment ids which have to be excluded from a campaign.\n',
                }),
              ),
              listIds: Schema.optionalKey(
                Schema.Array(
                  Schema.Union([
                    Schema.BigInt,
                    Schema.Number.check(Schema.isInt()),
                    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                  ])
                    .pipe(
                      Schema.decodeTo(
                        Schema.BigInt,
                        SchemaTransformation.transform({
                          decode: (input) => BigInt(input),
                          encode: (output) => output,
                        }),
                      ),
                    )
                    .check(
                      Schema.isBetweenBigInt({
                        minimum: -9223372036854775808n,
                        maximum: 9223372036854775807n,
                      }),
                    )
                    .annotate({ jsonSchemaExamples: [32] }),
                ).annotate({
                  description:
                    'Lists Ids to send the campaign to. **Campaign should only be updated with listIds if listIds were used to create it. REQUIRED if already not present in campaign and scheduledAt is not empty**\n',
                }),
              ),
              segmentIds: Schema.optionalKey(
                Schema.Array(
                  Schema.Union([
                    Schema.BigInt,
                    Schema.Number.check(Schema.isInt()),
                    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                  ])
                    .pipe(
                      Schema.decodeTo(
                        Schema.BigInt,
                        SchemaTransformation.transform({
                          decode: (input) => BigInt(input),
                          encode: (output) => output,
                        }),
                      ),
                    )
                    .check(
                      Schema.isBetweenBigInt({
                        minimum: -9223372036854775808n,
                        maximum: 9223372036854775807n,
                      }),
                    )
                    .annotate({ jsonSchemaExamples: [23] }),
                ).annotate({
                  description:
                    '**Mandatory if listIds are not used. Campaign should only be updated with segmentIds if segmentIds were used to create it.** Segment ids to send the campaign to.\n',
                }),
              ),
            }).annotate({
              description: 'Segment ids and List ids to include/exclude from campaign',
            }),
          ),
          recurring: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({
            description:
              '**FOR TRIGGER ONLY !** Type of trigger campaign.recurring = false means contact can receive the same Trigger campaign only once, & recurring = true means contact can receive the same Trigger campaign several times\n',
            jsonSchemaExamples: [false],
          }),
          replyTo: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
            ).annotate({
              description: 'Email on which campaign recipients will be able to reply to',
              jsonSchemaExamples: ['support@myshop.com'],
            }),
          ),
          scheduledAt: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'UTC date-time on which the campaign has to run (YYYY-MM-DDTHH:mm:ss.SSSZ). **Prefer to pass your timezone in date-time format for accurate result.** If sendAtBestTime is set to true, your campaign will be sent according to the date passed (ignoring the time part).\n',
              jsonSchemaExamples: ['2017-06-01T12:30:00+02:00'],
            }),
          ),
          sendAtBestTime: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Set this to true if you want to send your campaign at best time. Note:- **if true, warmup ip will be disabled.**\n',
              jsonSchemaExamples: [true],
            }),
          ),
          sender: Schema.optionalKey(
            Schema.Struct({
              email: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
                ).annotate({
                  description: 'Sender email from which the campaign emails are sent',
                  jsonSchemaExamples: ['newsletter@myshop.com'],
                }),
              ),
              id: Schema.optionalKey(
                Schema.Union([
                  Schema.BigInt,
                  Schema.Number.check(Schema.isInt()),
                  Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                ])
                  .pipe(
                    Schema.decodeTo(
                      Schema.BigInt,
                      SchemaTransformation.transform({
                        decode: (input) => BigInt(input),
                        encode: (output) => output,
                      }),
                    ),
                  )
                  .check(
                    Schema.isBetweenBigInt({
                      minimum: -9223372036854775808n,
                      maximum: 9223372036854775807n,
                    }),
                  )
                  .annotate({
                    description:
                      'Select the sender for the campaign on the basis of sender id. **In order to select a sender with specific pool of IP’s, dedicated ip users shall pass id (instead of email)**.\n',
                    jsonSchemaExamples: [3],
                  }),
              ),
              name: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Sender Name from which the campaign emails are sent',
                  jsonSchemaExamples: ['Mary from MyShop'],
                }),
              ),
            }).annotate({
              description:
                'Sender details including id or email and name (optional). Only one of either Sender\'s email or Sender\'s ID shall be passed in one request at a time. For example: **{"name":"xyz", "email":"example@abc.com"}** **{"name":"xyz", "id":123}**\n',
            }),
          ),
          splitRule: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
                Schema.isGreaterThanOrEqualToBigInt(1n),
                Schema.isLessThanOrEqualToBigInt(50n),
              )
              .annotate({
                description:
                  "Add the size of your test groups. **Mandatory if abTesting = true & 'recipients' is passed**. We'll send version A and B to a random sample of recipients, and then the winning version to everyone else\n",
                jsonSchemaExamples: [50],
              }),
          ),
          subject: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Subject of the campaign',
              jsonSchemaExamples: ['Discover the New Collection !'],
            }),
          ),
          subjectA: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Subject A of the campaign. **Mandatory if abTesting = true**. subjectA & subjectB should have unique value\n',
              jsonSchemaExamples: ['Discover the New Collection!'],
            }),
          ),
          subjectB: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Subject B of the campaign. **Mandatory if abTesting = true**. subjectA & subjectB should have unique value\n',
              jsonSchemaExamples: ['Want to discover the New Collection?'],
            }),
          ),
          tag: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Tag of the campaign',
              jsonSchemaExamples: ['Newsletter'],
            }),
          ),
          toField: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'To personalize the **To** Field. If you want to include the first name and last name of your recipient, add **{FNAME} {LNAME}**. These contact attributes must already exist in your Brevo account. If input parameter **params** used please use **{{contact.FNAME}} {{contact.LNAME}}** for personalization\n',
              jsonSchemaExamples: ['{FNAME} {LNAME}'],
            }),
          ),
          unsubscriptionPageId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Enter an unsubscription page id. The page id is a 24 digit alphanumeric id that can be found in the URL when editing the page.\n',
              jsonSchemaExamples: ['62cbb7fabbe85021021aac52'],
            }),
          ),
          updateFormId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                '**Mandatory if templateId is used containing the {{ update_profile }} tag**. Enter an update profile form id. The form id is a 24 digit alphanumeric id that can be found in the URL when editing the form.\n',
              jsonSchemaExamples: ['6313436b9ad40e23b371d095'],
            }),
          ),
          utmCampaign: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Customize the utm_campaign value. If this field is empty, the campaign name will be used. Only alphanumeric characters and spaces are allowed',
              jsonSchemaExamples: ['NL_05_2017'],
            }),
          ),
          utmContent: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Customize the utm_content value. Appears on outgoing tracking links alongside utm_campaign. Only alphanumeric characters and spaces are allowed',
              jsonSchemaExamples: ['hero_button'],
            }),
          ),
          utmId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "Customize the utm_id value. Appears on outgoing tracking links alongside utm_campaign. When omitted or empty, the utm_id entry from the account's global utm_settings is used if enabled; otherwise no utm_id parameter is emitted.",
              jsonSchemaExamples: ['promo_042'],
            }),
          ),
          utmMedium: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "Customize the utm_medium value. When omitted or empty, the utm_medium entry from the account's global utm_settings is used if set; otherwise the default `email` is used.",
              jsonSchemaExamples: ['email'],
            }),
          ),
          utmSource: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "Customize the utm_source value. When omitted or empty, the utm_source entry from the account's global utm_settings is used if set; otherwise the account default (`brevo` or `sendinblue`) is used.",
              jsonSchemaExamples: ['brevo'],
            }),
          ),
          utmTerm: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Customize the utm_term value. Appears on outgoing tracking links alongside utm_campaign. Only alphanumeric characters and spaces are allowed',
              jsonSchemaExamples: ['summer_sale'],
            }),
          ),
          winnerCriteria: Schema.optionalKey(
            Schema.Literals(['open', 'click']).annotate({
              description:
                'Choose the metrics that will determinate the winning version. **Mandatory if _splitRule_ >= 1 and < 50**. If splitRule = 50, `winnerCriteria` is ignored if passed\n',
              jsonSchemaExamples: ['open'],
            }),
          ),
          winnerDelay: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
                Schema.isGreaterThanOrEqualToBigInt(1n),
                Schema.isLessThanOrEqualToBigInt(168n),
              )
              .annotate({
                description:
                  'Choose the duration of the test in hours. Maximum is 7 days, pass 24*7 = 168 hours. The winning version will be sent at the end of the test. **Mandatory if _splitRule_ >= 1 and < 50**. If splitRule = 50, `winnerDelay` is ignored if passed\n',
                jsonSchemaExamples: [50],
              }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEmailCampaignsCampaignId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          campaignId: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmailCampaignsCampaignIdAbTestCampaignResult: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          campaignId: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          clickRate: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Click rate for current winning version',
              jsonSchemaExamples: ['70%'],
            }),
          ),
          clickedLinks: Schema.optionalKey(
            Schema.Struct({
              'Version A': AbTestVersionClicksSchema,
              'Version B': AbTestVersionClicksSchema,
            }),
          ),
          openRate: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Open rate for current winning version',
              jsonSchemaExamples: ['70%'],
            }),
          ),
          statistics: Schema.optionalKey(
            Schema.Struct({
              clicks: AbTestVersionStatsSchema,
              complaints: AbTestVersionStatsSchema,
              hardBounces: AbTestVersionStatsSchema,
              openers: AbTestVersionStatsSchema,
              softBounces: AbTestVersionStatsSchema,
              unsubscribed: AbTestVersionStatsSchema,
            }),
          ),
          winningCriteria: Schema.optionalKey(
            Schema.Literals(['Open', 'Click']).annotate({
              description: 'Criteria chosen for winning version (Open/Click)',
              jsonSchemaExamples: ['Open'],
            }),
          ),
          winningSubjectLine: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Subject Line of current winning version',
              jsonSchemaExamples: ['Subject Line A'],
            }),
          ),
          winningVersion: Schema.optionalKey(
            Schema.Literals(['notAvailable', 'pending', 'tie', 'A', 'B']).annotate({
              description:
                'Winning Campaign Info. pending = Campaign has been picked for sending and winning version is yet to be decided, tie = A tie happened between both the versions, notAvailable = Campaign has not yet been picked for sending.',
              jsonSchemaExamples: ['A'],
            }),
          ),
          winningVersionRate: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Open/Click rate for the winner version',
              jsonSchemaExamples: ['70%'],
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEmailCampaignsCampaignIdExportRecipients: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          campaignId: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          notifyURL: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
              description:
                'Webhook called once the export process is finished. For reference, https://help.brevo.com/hc/en-us/articles/360007666479',
              jsonSchemaExamples: ['http://requestb.in/173lyyx1'],
            }),
          ),
          recipientsType: Schema.Literals([
            'all',
            'nonClickers',
            'nonOpeners',
            'clickers',
            'openers',
            'softBounces',
            'hardBounces',
            'unsubscribed',
          ]).annotate({
            description: 'Type of recipients to export for a campaign',
            jsonSchemaExamples: ['openers'],
          }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          processId: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            )
            .annotate({ description: 'Id of the process created', jsonSchemaExamples: [78] }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEmailCampaignsCampaignIdSendNow: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          campaignId: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEmailCampaignsCampaignIdSendReport: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          campaignId: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          email: Schema.Struct({
            body: Schema.String.annotate({
              description: 'Custom text message to be presented in the report email.',
              jsonSchemaExamples: ['Please find attached the report of our last email campaign.'],
            }),
            to: Schema.Array(
              Schema.String.check(
                Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
              ).annotate({
                description: 'Email address of the recipient',
                jsonSchemaExamples: ['jim.suehan@example.com'],
              }),
            ).annotate({ description: 'Email addresses of the recipients' }),
          }).annotate({ description: 'Custom attributes for the report email.' }),
          language: Schema.Literals(['fr', 'es', 'pt', 'it', 'de', 'en'])
            .pipe(Schema.withDecodingDefault(Effect.succeed('fr')))
            .annotate({
              description: 'Language of email content for campaign report sending.',
              jsonSchemaExamples: ['en'],
            }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEmailCampaignsCampaignIdSendTest: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          campaignId: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          emailTo: Schema.optionalKey(
            Schema.Array(
              Schema.String.check(
                Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
              ).annotate({
                description: 'Email addres of the recipient',
                jsonSchemaExamples: ['helen.jurger@example.com'],
              }),
            ).annotate({
              description:
                'List of the email addresses of the recipients whom you wish to send the test mail. _If left empty, the test mail will be sent to your entire test list. You can not send more than 50 test emails per day_.\n',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmailCampaignsCampaignIdSharedUrl: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          campaignId: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sharedUrl: Schema.String.check(
            Schema.makeFilter((input) => URL.canParse(input)),
          ).annotate({
            description:
              'A unique URL for the email campaign or transactional template. This URL can be shared with other Brevo users.',
            jsonSchemaExamples: [
              'https://my.brevo.com/pt2YU7R5W_guXlowgumy_VX4pFsKu._zd0Gjj96x1_GMmzc1Qps5ZIpj6nx-',
            ],
          }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEmailCampaignsCampaignIdStatus: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          campaignId: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          status: Schema.optionalKey(
            Schema.Literals([
              'suspended',
              'archive',
              'darchive',
              'sent',
              'queued',
              'replicate',
              'replicateTemplate',
              'cancel',
              'draft',
            ]).annotate({
              description:
                'Note:- **replicateTemplate** status will be available **only for template type campaigns.**\n',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
