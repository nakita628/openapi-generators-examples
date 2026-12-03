import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema, SchemaTransformation } from 'effect'
import { GetSmtpTemplateOverviewSchema } from '../components'

const t = initTRPC.create()

export const smtpRouter = t.router({
  getSmtpBlockedContacts: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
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
              Schema.isGreaterThanOrEqualToBigInt(0n),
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
          senders: Schema.optionalKey(Schema.Array(Schema.String)),
          sort: Schema.Literals(['asc', 'desc']).pipe(
            Schema.withDecodingDefault(Effect.succeed('desc')),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          contacts: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                blockedAt: Schema.String.annotate({
                  description: 'Date when the contact was blocked or unsubscribed on',
                  jsonSchemaExamples: ['2017-05-01T12:30:00Z'],
                }),
                email: Schema.String.check(
                  Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
                ).annotate({
                  description: 'Email address of the blocked or unsubscribed contact',
                  jsonSchemaExamples: ['john.smith@example.com'],
                }),
                reason: Schema.Struct({
                  code: Schema.optionalKey(
                    Schema.Literals([
                      'unsubscribedViaMA',
                      'unsubscribedViaEmail',
                      'adminBlocked',
                      'unsubscribedViaApi',
                      'hardBounce',
                      'contactFlaggedAsSpam',
                    ]).annotate({
                      description:
                        'Reason code for blocking / unsubscribing (This code is safe for comparison)',
                      jsonSchemaExamples: ['AdminBlocked'],
                    }),
                  ),
                  message: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        'Reason for blocking / unsubscribing (This string is not safe for comparison)',
                      jsonSchemaExamples: ['Admin blocked'],
                    }),
                  ),
                }).annotate({
                  description: 'Reason for blocking / unsubscribing',
                  jsonSchemaExamples: ['Admin blocked'],
                }),
                senderEmail: Schema.String.check(
                  Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
                ).annotate({
                  description: 'Sender email address of the blocked or unsubscribed contact',
                  jsonSchemaExamples: ['john.smith@example.com'],
                }),
              }),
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
                description: 'Count of blocked or unsubscribed contact',
                jsonSchemaExamples: [1],
              }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSmtpBlockedContactsEmail: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ email: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSmtpBlockedDomains: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          domains: Schema.Array(
            Schema.String.annotate({
              description: 'name of blocked domain',
              jsonSchemaExamples: ['contact.com'],
            }),
          ).annotate({ description: 'List of all blocked domains' }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSmtpBlockedDomains: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          domain: Schema.String.annotate({
            description: 'name of the domain to be blocked',
            jsonSchemaExamples: ['example.com'],
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSmtpBlockedDomainsDomain: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ domain: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSmtpDeleteHardbounces: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          contactEmail: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
            ).annotate({
              description: 'Target a specific email address',
              jsonSchemaExamples: ['alex76@example.com'],
            }),
          ),
          endDate: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Ending date (YYYY-MM-DD) of the time period for deletion. The hardbounces until this date will be deleted. Must be greater than or equal to the startDate',
              jsonSchemaExamples: ['2017-01-31'],
            }),
          ),
          startDate: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Starting date (YYYY-MM-DD) of the time period for deletion. The hardbounces occurred after this date will be deleted. Must be less than or equal to the endDate',
              jsonSchemaExamples: ['2016-12-31'],
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSmtpEmail: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          attachment: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                content: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(
                      /^(?:[A-Za-z0-9+\/]{4})*(?:[A-Za-z0-9+\/]{2}==|[A-Za-z0-9+\/]{3}=)?$/,
                    ),
                  ).annotate({
                    description: 'Base64-encoded attachment data',
                    jsonSchemaExamples: ['b3JkZXIucGRm'],
                  }),
                ),
                name: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'Attachment filename. Required when `content` is provided.\n',
                    jsonSchemaExamples: ['myAttachment.png'],
                  }),
                ),
                url: Schema.optionalKey(
                  Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
                    description:
                      'Absolute URL of the attachment. Local file paths are not supported.\n',
                    jsonSchemaExamples: ['https://attachment.domain.com/myAttachmentFromUrl.jpg'],
                  }),
                ),
              }),
            ).annotate({
              description:
                'Array of attachment objects. Each attachment must include either an absolute URL (no local file paths) or base64-encoded content, along with the attachment filename. The `name` field is required when `content` is provided. Supported file extensions: xlsx, xls, ods, docx, docm, doc, csv, pdf, txt, gif, jpg, jpeg, png, tif, tiff, rtf, bmp, cgm, css, shtml, html, htm, zip, xml, ppt, pptx, tar, ez, ics, mobi, msg, pub, eps, odt, mp3, m4a, m4v, wma, ogg, flac, wav, aif, aifc, aiff, mp4, mov, avi, mkv, mpeg, mpg, wmv, pkpass, xlsm. When `templateId` is specified: if the template uses the New Template Language format, both `url` and `content` attachment types are supported; if the template uses the Old Template Language format, the `attachment` parameter is ignored.\n',
            }),
          ),
          batchId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'UUIDv4 identifier for the scheduled batch of transactional emails. If omitted, a valid UUIDv4 batch identifier is automatically generated.',
              jsonSchemaExamples: ['5c6cfa04-eed9-42c2-8b5c-6d470d978e9d'],
            }),
          ),
          bcc: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                contactPixelTrackingConsent: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description:
                      'Consent of the recipient in bcc for open (pixel) and click tracking, resolved by the sender at send time. Considered only if the per-contact pixel tracking consent feature is enabled for your account. Pass `true` if this recipient has consented to open and click tracking, in which case the open pixel and tracked links identify the recipient. Pass `false` to anonymise the open and click events (counted in aggregate statistics only). If it is not passed, the recipient is treated as unknown consent status and the email is still sent (the open and click are anonymised unless your account tracks unknown-consent contacts). A value other than `true`/`false` is rejected. Ignored when the feature is not enabled for your account.\n',
                    jsonSchemaExamples: [true],
                  }),
                ),
                email: Schema.String.check(
                  Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
                ).annotate({
                  description: 'BCC recipient email address',
                  jsonSchemaExamples: ['helen9766@example.com'],
                }),
                name: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      'Display name of the BCC recipient. Maximum length is 70 characters.\n',
                    jsonSchemaExamples: ['Helen'],
                  }),
                ),
                removeTrackingPixel: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description:
                      'Pass `true` to send the recipient in bcc no open pixel, so no open is recorded for them, not even in aggregate statistics. Only available to Enterprise plans: for other accounts the field is accepted but ignored. Considered only if the recipient is not tracked: `contactPixelTrackingConsent` is `false`, or not passed and your account does not track unknown-consent contacts. Click tracking is unchanged. If `false` or not passed, the open pixel is added as usual. A value other than `true`/`false` is rejected.\n',
                    jsonSchemaExamples: [false],
                  }),
                ),
              }),
            ).annotate({
              description:
                'Array of BCC recipient objects. Each object contains an email address and an optional name.\n',
            }),
          ),
          cc: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                contactPixelTrackingConsent: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description:
                      'Consent of the recipient in cc for open (pixel) and click tracking, resolved by the sender at send time. Considered only if the per-contact pixel tracking consent feature is enabled for your account. Pass `true` if this recipient has consented to open and click tracking, in which case the open pixel and tracked links identify the recipient. Pass `false` to anonymise the open and click events (counted in aggregate statistics only). If it is not passed, the recipient is treated as unknown consent status and the email is still sent (the open and click are anonymised unless your account tracks unknown-consent contacts). A value other than `true`/`false` is rejected. Ignored when the feature is not enabled for your account.\n',
                    jsonSchemaExamples: [true],
                  }),
                ),
                email: Schema.String.check(
                  Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
                ).annotate({
                  description: 'CC recipient email address',
                  jsonSchemaExamples: ['ann6533@example.com'],
                }),
                name: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      'Display name of the CC recipient. Maximum length is 70 characters.\n',
                    jsonSchemaExamples: ['Ann'],
                  }),
                ),
                removeTrackingPixel: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description:
                      'Pass `true` to send the recipient in cc no open pixel, so no open is recorded for them, not even in aggregate statistics. Only available to Enterprise plans: for other accounts the field is accepted but ignored. Considered only if the recipient is not tracked: `contactPixelTrackingConsent` is `false`, or not passed and your account does not track unknown-consent contacts. Click tracking is unchanged. If `false` or not passed, the open pixel is added as usual. A value other than `true`/`false` is rejected.\n',
                    jsonSchemaExamples: [false],
                  }),
                ),
              }),
            ).annotate({
              description:
                'Array of CC recipient objects. Each object contains an email address and an optional name.\n',
            }),
          ),
          headers: Schema.optionalKey(
            Schema.Record(Schema.String, Schema.Unknown).annotate({
              description:
                'Custom email headers (non-standard headers) to include in the email. The `sender.ip` header can be set to specify the IP address used for sending transactional emails (dedicated IP users only). Header names must use Title-Case-Format (words separated by hyphens with the first letter of each word capitalized). Headers not in this format are automatically converted. Standard email headers are not supported. Example: `{"sender.ip":"1.2.3.4", "X-Mailin-custom":"some_custom_value", "IdempotencyKey":"abc-123"}`\n',
              jsonSchemaExamples: [
                {
                  'X-Mailin-custom': 'some_custom_header',
                  idempotencyKey: 'abc-123',
                  'sender.ip': '1.2.3.4',
                },
              ],
            }),
          ),
          htmlContent: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'HTML body content of the email. Required when `templateId` is not provided. Ignored when `templateId` is provided.\n',
              jsonSchemaExamples: [
                '<!DOCTYPE html> <html> <body> <h1>Confirm you email</h1> <p>Please confirm your email address by clicking on the link below</p> </body> </html>',
              ],
            }),
          ),
          messageVersions: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                bcc: Schema.optionalKey(
                  Schema.Array(
                    Schema.Struct({
                      contactPixelTrackingConsent: Schema.optionalKey(
                        Schema.Boolean.annotate({
                          description:
                            'Consent of the recipient in bcc for open (pixel) and click tracking, resolved by the sender at send time. Considered only if the per-contact pixel tracking consent feature is enabled for your account. Pass `true` if this recipient has consented to open and click tracking, in which case the open pixel and tracked links identify the recipient. Pass `false` to anonymise the open and click events (counted in aggregate statistics only). If it is not passed, the recipient is treated as unknown consent status and the email is still sent (the open and click are anonymised unless your account tracks unknown-consent contacts). A value other than `true`/`false` is rejected. Ignored when the feature is not enabled for your account.\n',
                          jsonSchemaExamples: [true],
                        }),
                      ),
                      email: Schema.String.check(
                        Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
                      ).annotate({
                        description: 'BCC recipient email address',
                        jsonSchemaExamples: ['helen9766@example.com'],
                      }),
                      name: Schema.optionalKey(
                        Schema.String.annotate({
                          description:
                            'Display name of the BCC recipient. Maximum length is 70 characters.\n',
                          jsonSchemaExamples: ['Helen'],
                        }),
                      ),
                      removeTrackingPixel: Schema.optionalKey(
                        Schema.Boolean.annotate({
                          description:
                            'Pass `true` to send the recipient in bcc no open pixel, so no open is recorded for them, not even in aggregate statistics. Only available to Enterprise plans: for other accounts the field is accepted but ignored. Considered only if the recipient is not tracked: `contactPixelTrackingConsent` is `false`, or not passed and your account does not track unknown-consent contacts. Click tracking is unchanged. If `false` or not passed, the open pixel is added as usual. A value other than `true`/`false` is rejected.\n',
                          jsonSchemaExamples: [false],
                        }),
                      ),
                    }),
                  ).annotate({
                    description:
                      'Array of BCC recipient objects. Each object contains an email address and an optional name.\n',
                  }),
                ),
                cc: Schema.optionalKey(
                  Schema.Array(
                    Schema.Struct({
                      contactPixelTrackingConsent: Schema.optionalKey(
                        Schema.Boolean.annotate({
                          description:
                            'Consent of the recipient in cc for open (pixel) and click tracking, resolved by the sender at send time. Considered only if the per-contact pixel tracking consent feature is enabled for your account. Pass `true` if this recipient has consented to open and click tracking, in which case the open pixel and tracked links identify the recipient. Pass `false` to anonymise the open and click events (counted in aggregate statistics only). If it is not passed, the recipient is treated as unknown consent status and the email is still sent (the open and click are anonymised unless your account tracks unknown-consent contacts). A value other than `true`/`false` is rejected. Ignored when the feature is not enabled for your account.\n',
                          jsonSchemaExamples: [true],
                        }),
                      ),
                      email: Schema.String.check(
                        Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
                      ).annotate({
                        description: 'CC recipient email address',
                        jsonSchemaExamples: ['ann6533@example.com'],
                      }),
                      name: Schema.optionalKey(
                        Schema.String.annotate({
                          description:
                            'Display name of the CC recipient. Maximum length is 70 characters.\n',
                          jsonSchemaExamples: ['Ann'],
                        }),
                      ),
                      removeTrackingPixel: Schema.optionalKey(
                        Schema.Boolean.annotate({
                          description:
                            'Pass `true` to send the recipient in cc no open pixel, so no open is recorded for them, not even in aggregate statistics. Only available to Enterprise plans: for other accounts the field is accepted but ignored. Considered only if the recipient is not tracked: `contactPixelTrackingConsent` is `false`, or not passed and your account does not track unknown-consent contacts. Click tracking is unchanged. If `false` or not passed, the open pixel is added as usual. A value other than `true`/`false` is rejected.\n',
                          jsonSchemaExamples: [false],
                        }),
                      ),
                    }),
                  ).annotate({
                    description:
                      'Array of CC recipient objects. Each object contains an email address and an optional name.\n',
                  }),
                ),
                htmlContent: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      'HTML body content of the email. Required when `templateId` is not provided. Ignored when `templateId` is provided.\n',
                    jsonSchemaExamples: [
                      '<!DOCTYPE html> <html> <body> <h1>Confirm you email</h1> <p>Please confirm your email address by clicking on the link below</p> </body> </html>',
                    ],
                  }),
                ),
                params: Schema.optionalKey(
                  Schema.Record(Schema.String, Schema.Unknown).annotate({
                    description:
                      'Key-value pairs for template variable substitution. Only applicable when the template uses the New Template Language format.\n',
                    jsonSchemaExamples: [{ FNAME: 'Joe', LNAME: 'Doe' }],
                  }),
                ),
                replyTo: Schema.optionalKey(
                  Schema.Struct({
                    email: Schema.String.check(
                      Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
                    ).annotate({
                      description: 'Email address in reply to',
                      jsonSchemaExamples: ['ann6533@example.com'],
                    }),
                    name: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'Display name for the reply-to address. Maximum length is 70 characters.\n',
                        jsonSchemaExamples: ['Ann'],
                      }),
                    ),
                  }).annotate({
                    description:
                      'Reply-to email address (required) and optional display name. Recipients will use this address when replying to the email.\n',
                  }),
                ),
                subject: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'Email subject line for this message version\n',
                    jsonSchemaExamples: ['Login Email confirmation'],
                  }),
                ),
                textContent: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      'Plain text body content of the email. Ignored when `templateId` is provided.\n',
                    jsonSchemaExamples: [
                      'Please confirm your email address by clicking on the link https://text.domain.com',
                    ],
                  }),
                ),
                to: Schema.Array(
                  Schema.Struct({
                    contactPixelTrackingConsent: Schema.optionalKey(
                      Schema.Boolean.annotate({
                        description:
                          'Consent of the recipient for open (pixel) and click tracking, resolved by the sender at send time. Considered only if the per-contact pixel tracking consent feature is enabled for your account. Pass `true` if this recipient has consented to open and click tracking, in which case the open pixel and tracked links identify the recipient. Pass `false` to anonymise the open and click events (counted in aggregate statistics only). If it is not passed, the recipient is treated as unknown consent status and the email is still sent (the open and click are anonymised unless your account tracks unknown-consent contacts). A value other than `true`/`false` is rejected. Ignored when the feature is not enabled for your account.\n',
                        jsonSchemaExamples: [true],
                      }),
                    ),
                    email: Schema.String.check(
                      Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
                    ).annotate({
                      description: 'Email address of the recipient',
                      jsonSchemaExamples: ['jimmy98@example.com'],
                    }),
                    name: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'Display name of the recipient. Maximum length is 70 characters.\n',
                        jsonSchemaExamples: ['Jimmy'],
                      }),
                    ),
                    removeTrackingPixel: Schema.optionalKey(
                      Schema.Boolean.annotate({
                        description:
                          'Pass `true` to send the recipient no open pixel, so no open is recorded for them, not even in aggregate statistics. Only available to Enterprise plans: for other accounts the field is accepted but ignored. Considered only if the recipient is not tracked: `contactPixelTrackingConsent` is `false`, or not passed and your account does not track unknown-consent contacts. Click tracking is unchanged. If `false` or not passed, the open pixel is added as usual. A value other than `true`/`false` is rejected.\n',
                        jsonSchemaExamples: [false],
                      }),
                    ),
                  }),
                ).annotate({
                  description:
                    'Array of recipient objects. Each object contains an email address and an optional display name.\n',
                }),
              }),
            ).annotate({
              description:
                'Array of message version objects for sending customized email variants. The `templateId` can be customized per version only if a global `templateId` is provided. The `htmlContent` and `textContent` can be customized per version only if at least one of these is present in the global parameters. Global parameters such as `to` (required), `bcc`, `cc`, `replyTo`, and `subject` can be customized per version. Maximum total recipients per API request is 2000. Maximum recipients per message version is 99. Individual `params` objects must not exceed 100 KB. Cumulative `params` across all versions must not exceed 1000 KB. See https://developers.brevo.com/docs/batch-send-transactional-emails for detailed usage instructions.\n',
            }),
          ),
          params: Schema.optionalKey(
            Schema.Record(Schema.String, Schema.Unknown).annotate({
              description:
                'Key-value pairs for template variable substitution. Only applicable when the template uses the New Template Language format.\n',
              jsonSchemaExamples: [{ FNAME: 'Joe', LNAME: 'Doe' }],
            }),
          ),
          replyTo: Schema.optionalKey(
            Schema.Struct({
              email: Schema.String.check(
                Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
              ).annotate({
                description: 'Email address in reply to',
                jsonSchemaExamples: ['ann6533@example.com'],
              }),
              name: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Display name for the reply-to address. Maximum length is 70 characters.\n',
                  jsonSchemaExamples: ['Ann'],
                }),
              ),
            }).annotate({
              description:
                'Reply-to email address (required) and optional display name. Recipients will use this address when replying to the email.\n',
            }),
          ),
          scheduledAt: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description:
                'UTC date-time when the email should be sent (format: YYYY-MM-DDTHH:mm:ss.SSSZ). Include timezone information in the date-time value. Scheduled emails may be delayed by up to 5 minutes.',
              jsonSchemaExamples: ['2022-04-05T12:30:00+02:00'],
            }),
          ),
          sender: Schema.optionalKey(
            Schema.Struct({
              email: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
                ).annotate({
                  description: 'Sender email address. Required when `id` is not provided.',
                  jsonSchemaExamples: ['no-reply@myshop.com'],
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
                      'Sender identifier. Required when `email` is not provided. Use this field to select a sender with a specific IP pool (dedicated IP users only).',
                    jsonSchemaExamples: [2],
                  }),
              ),
              name: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Display name of the sender. Maximum length is 70 characters. Only applicable when `email` is provided.\n',
                  jsonSchemaExamples: ['Mary from MyShop'],
                }),
              ),
            }).annotate({
              description:
                'Sender information. Required when `templateId` is not provided. Specify either an email address (with optional name) or a sender ID. The `name` field is ignored when `id` is provided.\n',
            }),
          ),
          subject: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Email subject line. Required when `templateId` is not provided.\n',
              jsonSchemaExamples: ['Login Email confirmation'],
            }),
          ),
          tags: Schema.optionalKey(
            Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['tag1'] })).annotate({
              description: 'Array of tags for categorizing and filtering emails',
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
              .annotate({ description: 'Template identifier', jsonSchemaExamples: [2] }),
          ),
          textContent: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Plain text body content of the email. Ignored when `templateId` is provided.\n',
              jsonSchemaExamples: [
                'Please confirm your email address by clicking on the link https://text.domain.com',
              ],
            }),
          ),
          to: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                contactPixelTrackingConsent: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description:
                      'Consent of the recipient for open (pixel) and click tracking, resolved by the sender at send time. Considered only if the per-contact pixel tracking consent feature is enabled for your account. Pass `true` if this recipient has consented to open and click tracking, in which case the open pixel and tracked links identify the recipient. Pass `false` to anonymise the open and click events (counted in aggregate statistics only). If it is not passed, the recipient is treated as unknown consent status and the email is still sent (the open and click are anonymised unless your account tracks unknown-consent contacts). A value other than `true`/`false` is rejected. Ignored when the feature is not enabled for your account.\n',
                    jsonSchemaExamples: [true],
                  }),
                ),
                email: Schema.String.check(
                  Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
                ).annotate({
                  description: 'Email address of the recipient',
                  jsonSchemaExamples: ['jimmy98@example.com'],
                }),
                name: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      'Display name of the recipient. Maximum length is 70 characters.\n',
                    jsonSchemaExamples: ['Jimmy'],
                  }),
                ),
                removeTrackingPixel: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description:
                      'Pass `true` to send the recipient no open pixel, so no open is recorded for them, not even in aggregate statistics. Only available to Enterprise plans: for other accounts the field is accepted but ignored. Considered only if the recipient is not tracked: `contactPixelTrackingConsent` is `false`, or not passed and your account does not track unknown-consent contacts. Click tracking is unchanged. If `false` or not passed, the open pixel is added as usual. A value other than `true`/`false` is rejected.\n',
                    jsonSchemaExamples: [false],
                  }),
                ),
              }),
            ).annotate({
              description:
                'Array of recipient objects. Each object contains an email address and an optional display name. Required when `messageVersions` is not provided. Ignored when `messageVersions` is provided. Example: `[{"name":"Jimmy", "email":"jimmy@example.com"}, {"name":"Joe", "email":"joe@example.com"}]`\n',
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          messageId: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Message ID of the transactional email sent',
              jsonSchemaExamples: ['<201798300811.5787683@relay.domain.com>'],
            }),
          ),
          messageIds: Schema.optionalKey(
            Schema.Array(
              Schema.String.annotate({
                description: 'Message ID for each version of the transactional email sent',
                jsonSchemaExamples: [
                  [
                    '<201798300811.5787683@relay.domain.com>',
                    '<201798300811.5787683@relay.domain.com>',
                  ],
                ],
              }),
            ),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSmtpEmailIdentifier: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ identifier: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSmtpEmailStatusIdentifier: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          identifier: Schema.String,
          startDate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          endDate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          sort: Schema.Literals(['asc', 'desc']).pipe(
            Schema.withDecodingDefault(Effect.succeed('desc')),
          ),
          status: Schema.optionalKey(Schema.Literals(['processed', 'inProgress', 'queued'])),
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
              Schema.isGreaterThanOrEqualToBigInt(0n),
              Schema.isLessThanOrEqualToBigInt(500n),
            )
            .pipe(Schema.withDecodingDefault(Effect.succeed(100n))),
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
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          Schema.Struct({
            batches: Schema.optionalKey(
              Schema.Array(
                Schema.Struct({
                  createdAt: Schema.String.check(
                    Schema.isPattern(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ).annotate({ description: 'Datetime on which the batch was scheduled' }),
                  scheduledAt: Schema.String.check(
                    Schema.isPattern(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ).annotate({ description: 'Datetime for which the batch was scheduled' }),
                  status: Schema.Literals(['inProgress', 'queued', 'processed', 'error']).annotate({
                    description: 'Current status of the scheduled batch',
                  }),
                }),
              ),
            ),
            count: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({
                description: 'Total number of batches',
              }),
            ),
          }),
          Schema.Struct({
            createdAt: Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ description: 'Datetime on which the email was scheduled' }),
            scheduledAt: Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ description: 'Datetime for which the email was scheduled' }),
            status: Schema.Literals(['inProgress', 'queued', 'processed', 'error']).annotate({
              description: 'Current status of the scheduled email',
            }),
          }),
        ]),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSmtpEmails: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          email: Schema.optionalKey(Schema.String),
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
              ),
          ),
          messageId: Schema.optionalKey(Schema.String),
          startDate: Schema.optionalKey(Schema.String),
          endDate: Schema.optionalKey(Schema.String),
          sort: Schema.Literals(['asc', 'desc']).pipe(
            Schema.withDecodingDefault(Effect.succeed('desc')),
          ),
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
              Schema.isGreaterThanOrEqualToBigInt(0n),
              Schema.isLessThanOrEqualToBigInt(1000n),
            )
            .pipe(Schema.withDecodingDefault(Effect.succeed(500n))),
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
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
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
                description:
                  'Total number of transactional emails available on your account according to the passed filter',
                jsonSchemaExamples: [5],
              }),
          ),
          transactionalEmails: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                date: Schema.String.annotate({
                  description: 'Date on which transactional email was sent',
                  jsonSchemaExamples: ['2017-03-12T12:30:00Z'],
                }),
                email: Schema.String.check(
                  Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
                ).annotate({
                  description: 'Email address to which transactional email has been sent',
                  jsonSchemaExamples: ['john.smith@example.com'],
                }),
                from: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
                  ).annotate({
                    description: 'Email address of the sender from which the email was sent',
                    jsonSchemaExamples: ['diana.doe@example.com'],
                  }),
                ),
                messageId: Schema.String.annotate({
                  description: 'Message Id of the sent email',
                  jsonSchemaExamples: ['<201798300811.5700093@relay.domain.com>'],
                }),
                subject: Schema.String.annotate({
                  description: 'Subject of the sent email',
                  jsonSchemaExamples: ['Summer Camp'],
                }),
                tags: Schema.optionalKey(
                  Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['tag1'] })).annotate({
                    description: 'Tags used for your email',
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
                    .annotate({ description: 'Id of the template', jsonSchemaExamples: [2] }),
                ),
                uuid: Schema.String.annotate({
                  description: 'Unique id of the email sent to a particular contact',
                  jsonSchemaExamples: ['5a78c-209ok98262910-s99a341'],
                }),
              }),
            ),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSmtpEmailsUuid: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ uuid: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          attachmentCount: Schema.optionalKey(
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
                description: 'Count of the attachments that were sent in the email',
                jsonSchemaExamples: [2],
              }),
          ),
          body: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Actual content of the transactional email that has been sent',
              jsonSchemaExamples: [
                '<!DOCTYPE html> <html> <body> <h1>Greetings from the team</h1> <p>This is the actual html content sent</p> </body> </html>',
              ],
            }),
          ),
          date: Schema.String.annotate({
            description: 'Date on which transactional email was sent',
            jsonSchemaExamples: ['2017-03-12T12:30:00Z'],
          }),
          email: Schema.String.check(
            Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
          ).annotate({
            description: 'Email address to which transactional email has been sent',
            jsonSchemaExamples: ['abc@example.com'],
          }),
          events: Schema.Array(
            Schema.Struct({
              name: Schema.String.annotate({
                description: 'Name of the event that occurred on the sent email',
                jsonSchemaExamples: ['delivered'],
              }),
              time: Schema.String.annotate({
                description: 'Time at which the event occurred',
                jsonSchemaExamples: ['2017-03-12T12:30:00Z'],
              }),
            }),
          ).annotate({ description: 'Series of events which occurred on the transactional email' }),
          subject: Schema.String.annotate({
            description: 'Subject of the sent email',
            jsonSchemaExamples: ['Summer Camp'],
          }),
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
              .annotate({ description: 'Id of the template', jsonSchemaExamples: [2] }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSmtpLogIdentifier: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          identifier: Schema.String,
          from_date: Schema.optionalKey(Schema.String),
          to_date: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSmtpStatisticsAggregatedReport: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          startDate: Schema.optionalKey(Schema.String),
          endDate: Schema.optionalKey(Schema.String),
          days: Schema.optionalKey(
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
                Schema.isLessThanOrEqualToBigInt(90n),
              ),
          ),
          tag: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          blocked: Schema.optionalKey(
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
                description: 'Number of blocked contact emails for the timeframe',
                jsonSchemaExamples: [2],
              }),
          ),
          clicks: Schema.optionalKey(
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
                description: 'Number of clicks for the timeframe',
                jsonSchemaExamples: [12],
              }),
          ),
          delivered: Schema.optionalKey(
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
                description: 'Number of delivered emails for the timeframe',
                jsonSchemaExamples: [249],
              }),
          ),
          hardBounces: Schema.optionalKey(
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
                description: 'Number of hardbounces for the timeframe',
                jsonSchemaExamples: [1],
              }),
          ),
          invalid: Schema.optionalKey(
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
                description: 'Number of invalid emails for the timeframe',
                jsonSchemaExamples: [0],
              }),
          ),
          opens: Schema.optionalKey(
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
                description: 'Number of openings for the timeframe',
                jsonSchemaExamples: [47],
              }),
          ),
          range: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Time frame of the report',
              jsonSchemaExamples: ['2016-09-08|2017-04-06'],
            }),
          ),
          requests: Schema.optionalKey(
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
                description: 'Number of requests for the timeframe',
                jsonSchemaExamples: [263],
              }),
          ),
          softBounces: Schema.optionalKey(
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
                description: 'Number of softbounces for the timeframe',
                jsonSchemaExamples: [4],
              }),
          ),
          spamReports: Schema.optionalKey(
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
                description: 'Number of complaint (spam report) for the timeframe',
                jsonSchemaExamples: [0],
              }),
          ),
          uniqueClicks: Schema.optionalKey(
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
                description: 'Number of unique clicks for the timeframe',
                jsonSchemaExamples: [8],
              }),
          ),
          uniqueOpens: Schema.optionalKey(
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
                description: 'Number of unique openings for the timeframe',
                jsonSchemaExamples: [37],
              }),
          ),
          unsubscribed: Schema.optionalKey(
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
                description: 'Number of unsubscribed emails for the timeframe',
                jsonSchemaExamples: [0],
              }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSmtpStatisticsEvents: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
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
              Schema.isGreaterThanOrEqualToBigInt(0n),
              Schema.isLessThanOrEqualToBigInt(5000n),
            )
            .pipe(Schema.withDecodingDefault(Effect.succeed(2500n))),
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
          startDate: Schema.optionalKey(Schema.String),
          endDate: Schema.optionalKey(Schema.String),
          days: Schema.optionalKey(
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
                Schema.isLessThanOrEqualToBigInt(90n),
              ),
          ),
          email: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
            ),
          ),
          event: Schema.optionalKey(
            Schema.Literals([
              'bounces',
              'hardBounces',
              'softBounces',
              'delivered',
              'spam',
              'requests',
              'opened',
              'clicks',
              'invalid',
              'deferred',
              'blocked',
              'unsubscribed',
              'error',
              'loadedByProxy',
            ]),
          ),
          tags: Schema.optionalKey(Schema.String),
          messageId: Schema.optionalKey(Schema.String),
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
              ),
          ),
          sort: Schema.Literals(['asc', 'desc']).pipe(
            Schema.withDecodingDefault(Effect.succeed('desc')),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          events: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                date: Schema.String.annotate({
                  description: 'UTC date-time on which the event has been generated',
                  jsonSchemaExamples: ['2017-03-12T12:30:00Z'],
                }),
                email: Schema.String.check(
                  Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
                ).annotate({
                  description: 'Email address which generates the event',
                  jsonSchemaExamples: ['john.smith@example.com'],
                }),
                event: Schema.Literals([
                  'bounces',
                  'hardBounces',
                  'softBounces',
                  'delivered',
                  'spam',
                  'requests',
                  'opened',
                  'clicks',
                  'invalid',
                  'deferred',
                  'blocked',
                  'unsubscribed',
                  'error',
                  'loadedByProxy',
                ]).annotate({
                  description: 'Event which occurred',
                  jsonSchemaExamples: ['delivered'],
                }),
                from: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
                  ).annotate({
                    description: 'Sender email from which the emails are sent',
                    jsonSchemaExamples: ['john@example.com'],
                  }),
                ),
                ip: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      'IP from which the user has opened the email or clicked on the link (only available if the event is opened or clicks)',
                    jsonSchemaExamples: ['165.87.3.15'],
                  }),
                ),
                link: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      'The link which is sent to the user (only available if the event is requests or opened or clicks)',
                    jsonSchemaExamples: ['https://www.someexamplelink.com'],
                  }),
                ),
                messageId: Schema.String.annotate({
                  description: 'Message ID which generated the event',
                  jsonSchemaExamples: ['<201798300811.5787683@relay.domain.com>'],
                }),
                reason: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      'Reason of bounce (only available if the event is hardbounce or softbounce)',
                    jsonSchemaExamples: ['Error connection timeout'],
                  }),
                ),
                subject: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'Subject of the event',
                    jsonSchemaExamples: ['Sib client test'],
                  }),
                ),
                tag: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'Tag of the email which generated the event',
                    jsonSchemaExamples: ['OrderConfirmation'],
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
                        'ID of the template (only available if the email is template based)',
                      jsonSchemaExamples: [4],
                    }),
                ),
              }),
            ),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSmtpStatisticsReports: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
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
              Schema.isGreaterThanOrEqualToBigInt(0n),
              Schema.isLessThanOrEqualToBigInt(30n),
            )
            .pipe(Schema.withDecodingDefault(Effect.succeed(10n))),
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
          startDate: Schema.optionalKey(Schema.String),
          endDate: Schema.optionalKey(Schema.String),
          days: Schema.optionalKey(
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
                Schema.isLessThanOrEqualToBigInt(30n),
              ),
          ),
          tag: Schema.optionalKey(Schema.String),
          sort: Schema.Literals(['asc', 'desc']).pipe(
            Schema.withDecodingDefault(Effect.succeed('desc')),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          reports: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                blocked: Schema.Union([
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
                    description: 'Number of blocked emails for the date',
                    jsonSchemaExamples: [0],
                  }),
                clicks: Schema.Union([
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
                    description: 'Number of clicks for the date',
                    jsonSchemaExamples: [6],
                  }),
                date: Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                  ),
                ).annotate({
                  description: 'Date of the statistics',
                  jsonSchemaExamples: ['2017-04-06'],
                }),
                delivered: Schema.Union([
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
                    description: 'Number of delivered emails for the date',
                    jsonSchemaExamples: [63],
                  }),
                hardBounces: Schema.Union([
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
                    description: 'Number of hardbounces for the date',
                    jsonSchemaExamples: [1],
                  }),
                invalid: Schema.Union([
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
                    description: 'Number of invalid emails for the date',
                    jsonSchemaExamples: [0],
                  }),
                opens: Schema.Union([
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
                    description: 'Number of openings for the date',
                    jsonSchemaExamples: [58],
                  }),
                requests: Schema.Union([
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
                    description: 'Number of requests for the date',
                    jsonSchemaExamples: [65],
                  }),
                softBounces: Schema.Union([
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
                    description: 'Number of softbounces for the date',
                    jsonSchemaExamples: [1],
                  }),
                spamReports: Schema.Union([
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
                    description: 'Number of complaints (spam reports) for the date',
                    jsonSchemaExamples: [0],
                  }),
                uniqueClicks: Schema.Union([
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
                    description: 'Number of unique clicks for the date',
                    jsonSchemaExamples: [5],
                  }),
                uniqueOpens: Schema.Union([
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
                    description: 'Number of unique openings for the date',
                    jsonSchemaExamples: [52],
                  }),
                unsubscribed: Schema.Union([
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
                    description: 'Number of unsubscribed emails for the date',
                    jsonSchemaExamples: [0],
                  }),
              }),
            ),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSmtpTemplatePreview: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Union([Schema.Unknown, Schema.Unknown])))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fromEmail: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Sender email address',
              jsonSchemaExamples: ['nikon.doe@example.com'],
            }),
          ),
          fromName: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Sender Name',
              jsonSchemaExamples: ['Nikon doe'],
            }),
          ),
          html: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Html content of the template',
              jsonSchemaExamples: [
                '<!DOCTYPE html><html><head><title>Preview html content</title></head><body><p>html content,feed_1_value, feed_2_value </p></body></html>',
              ],
            }),
          ),
          previewText: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Preview text of the template',
              jsonSchemaExamples: ['Preview text'],
            }),
          ),
          subject: Schema.optionalKey(
            Schema.String.annotate({
              description: 'subject of the template',
              jsonSchemaExamples: ['Template preview subject'],
            }),
          ),
          usedFeedNames: Schema.optionalKey(
            Schema.Array(
              Schema.String.annotate({ description: 'feeds alias used in the template' }),
            ).annotate({ jsonSchemaExamples: [['feed_1', 'feed_2']] }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSmtpTemplates: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          templateStatus: Schema.optionalKey(Schema.Boolean),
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
              Schema.isGreaterThanOrEqualToBigInt(0n),
              Schema.isLessThanOrEqualToBigInt(1000n),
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
          editorType: Schema.optionalKey(Schema.Literal('richTextEditor')),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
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
                description: 'Count of transactional email templates',
                jsonSchemaExamples: [1],
              }),
          ),
          templates: Schema.optionalKey(Schema.Array(GetSmtpTemplateOverviewSchema)),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSmtpTemplates: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          attachmentUrl: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
              description:
                "Absolute url of the attachment (**no local file**). Extension allowed: #### xlsx, xls, ods, docx, docm, doc, csv, pdf, txt, gif, jpg, jpeg, png, tif, tiff, rtf, bmp, cgm, css, shtml, html, htm, zip, xml, ppt, pptx, tar, ez, ics, mobi, msg, pub and eps'\n",
              jsonSchemaExamples: ['https://attachment.domain.com'],
            }),
          ),
          htmlContent: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Body of the message (HTML version). The field must have more than 10 characters. **REQUIRED if htmlUrl is empty**\n',
              jsonSchemaExamples: [
                'The order n°xxxxx has been confirmed. Thanks for your purchase',
              ],
            }),
          ),
          htmlUrl: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
              description:
                'Url which contents the body of the email message. REQUIRED if htmlContent is empty',
              jsonSchemaExamples: ['https://html.domain.com'],
            }),
          ),
          isActive: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Status of template. isActive = true means template is active and isActive = false means template is inactive',
              jsonSchemaExamples: [true],
            }),
          ),
          replyTo: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
            ).annotate({
              description: 'Email on which campaign recipients will be able to reply to',
              jsonSchemaExamples: ['support@myshop.com'],
            }),
          ),
          sender: Schema.Struct({
            email: Schema.optionalKey(
              Schema.String.check(
                Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
              ).annotate({
                description: 'Email of the sender',
                jsonSchemaExamples: ['contact@myshop.com'],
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
                    'Select the sender for the template on the basis of sender id. _In order to select a sender with specific pool of IP’s, dedicated ip users shall pass id (instead of email)_.\n',
                  jsonSchemaExamples: [3],
                }),
            ),
            name: Schema.optionalKey(
              Schema.String.annotate({
                description: 'Name of the sender. **If not passed, will be set to default**\n',
                jsonSchemaExamples: ['Mary from MyShop'],
              }),
            ),
          }).annotate({
            description:
              'Sender details including id or email and name (_optional_). Only one of either Sender\'s email or Sender\'s ID shall be passed in one request at a time. For example: **{"name":"xyz", "email":"example@abc.com"}** **{"name":"xyz", "id":123}**\n',
          }),
          subject: Schema.String.annotate({
            description: 'Subject of the template',
            jsonSchemaExamples: ['Thanks for your purchase !'],
          }),
          tag: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Tag of the template',
              jsonSchemaExamples: ['OrderConfirmation'],
            }),
          ),
          templateName: Schema.String.annotate({
            description: 'Name of the template',
            jsonSchemaExamples: ['Order Confirmation - EN'],
          }),
          toField: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'To personalize the **To** Field. If you want to include the first name and last name of your recipient, add **{FNAME} {LNAME}**. These contact attributes must already exist in your Brevo account. If input parameter **params** used please use **{{contact.FNAME}} {{contact.LNAME}}** for personalization\n',
              jsonSchemaExamples: ['{FNAME} {LNAME}'],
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
  getSmtpTemplatesTemplateId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          templateId: Schema.Union([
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
              ),
            Schema.String,
          ]),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetSmtpTemplateOverviewSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSmtpTemplatesTemplateId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          templateId: Schema.Union([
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
              ),
            Schema.String,
          ]),
          attachmentUrl: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
              description:
                'Absolute url of the attachment (**no local file**). Extensions allowed: #### xlsx, xls, ods, docx, docm, doc, csv, pdf, txt, gif, jpg, jpeg, png, tif, tiff, rtf, bmp, cgm, css, shtml, html, htm, zip, xml, ppt, pptx, tar, ez, ics, mobi, msg, pub and eps\n',
              jsonSchemaExamples: ['https://attachment.domain.com'],
            }),
          ),
          htmlContent: Schema.optionalKey(
            Schema.String.annotate({
              description:
                '**Required if htmlUrl is empty**. If the template is designed using Drag & Drop editor via HTML content, then the design page will not have Drag & Drop editor access for that template. Body of the message (HTML must have more than 10 characters)\n',
              jsonSchemaExamples: [
                'The order n°xxxxx has been confirmed. Thanks for your purchase',
              ],
            }),
          ),
          htmlUrl: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
              description:
                '**Required if htmlContent is empty**. URL to the body of the email (HTML)\n',
              jsonSchemaExamples: ['https://html.domain.com'],
            }),
          ),
          isActive: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Status of the template. isActive = false means template is inactive, isActive = true means template is active',
              jsonSchemaExamples: [true],
            }),
          ),
          replyTo: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
            ).annotate({
              description: 'Email on which campaign recipients will be able to reply to',
              jsonSchemaExamples: ['support@myshop.com'],
            }),
          ),
          sender: Schema.optionalKey(
            Schema.Struct({
              email: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
                ).annotate({
                  description: 'Email of the sender',
                  jsonSchemaExamples: ['contact@myshop.com'],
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
                      'Select the sender for the template on the basis of sender id. _In order to select a sender with specific pool of IP’s, dedicated ip users shall pass id (instead of email)_.\n',
                    jsonSchemaExamples: [3],
                  }),
              ),
              name: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Name of the sender',
                  jsonSchemaExamples: ['Mary from MyShop'],
                }),
              ),
            }).annotate({
              description:
                'Sender details including id or email and name (_optional_). Only one of either Sender\'s email or Sender\'s ID shall be passed in one request at a time. For example: **{"name":"xyz", "email":"example@abc.com"}** **{"name":"xyz", "id":123}**\n',
            }),
          ),
          subject: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Subject of the email',
              jsonSchemaExamples: ['Thanks for your purchase !'],
            }),
          ),
          tag: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Tag of the template',
              jsonSchemaExamples: ['OrderConfirmation'],
            }),
          ),
          templateName: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Name of the template',
              jsonSchemaExamples: ['Order Confirmation - EN'],
            }),
          ),
          toField: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'To personalize the **To** Field. If you want to include the first name and last name of your recipient, add **{FNAME} {LNAME}**. These contact attributes must already exist in your Brevo account. If input parameter **params** used please use **{{contact.FNAME}} {{contact.LNAME}}** for personalization\n',
              jsonSchemaExamples: ['{FNAME} {LNAME}'],
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSmtpTemplatesTemplateId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          templateId: Schema.Union([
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
  postSmtpTemplatesTemplateIdSendTest: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          templateId: Schema.Union([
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
})
