import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { GetSmtpTemplateOverviewSchema } from '../components'

const t = initTRPC.create()

export const smtpRouter = t.router({
  getSmtpBlockedContacts: t.procedure
    .input(
      v.object({
        startDate: v.optional(v.string()),
        endDate: v.optional(v.string()),
        limit: v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(0n),
            v.maxValue(100n),
          ),
          50n,
        ),
        offset: v.optional(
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
          0n,
        ),
        senders: v.optional(v.array(v.string())),
        sort: v.optional(v.picklist(['asc', 'desc']), 'desc'),
      }),
    )
    .output(
      v.partial(
        v.object({
          contacts: v.array(
            v.object({
              blockedAt: v.pipe(
                v.string(),
                v.description('Date when the contact was blocked or unsubscribed on'),
                v.metadata({ examples: ['2017-05-01T12:30:00Z'] }),
              ),
              email: v.pipe(
                v.pipe(v.string(), v.email()),
                v.description('Email address of the blocked or unsubscribed contact'),
                v.metadata({ examples: ['john.smith@example.com'] }),
              ),
              reason: v.pipe(
                v.partial(
                  v.object({
                    code: v.pipe(
                      v.picklist([
                        'unsubscribedViaMA',
                        'unsubscribedViaEmail',
                        'adminBlocked',
                        'unsubscribedViaApi',
                        'hardBounce',
                        'contactFlaggedAsSpam',
                      ]),
                      v.description(
                        'Reason code for blocking / unsubscribing (This code is safe for comparison)',
                      ),
                      v.metadata({ examples: ['AdminBlocked'] }),
                    ),
                    message: v.pipe(
                      v.string(),
                      v.description(
                        'Reason for blocking / unsubscribing (This string is not safe for comparison)',
                      ),
                      v.metadata({ examples: ['Admin blocked'] }),
                    ),
                  }),
                ),
                v.description('Reason for blocking / unsubscribing'),
                v.metadata({ examples: ['Admin blocked'] }),
              ),
              senderEmail: v.pipe(
                v.pipe(v.string(), v.email()),
                v.description('Sender email address of the blocked or unsubscribed contact'),
                v.metadata({ examples: ['john.smith@example.com'] }),
              ),
            }),
          ),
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
            v.description('Count of blocked or unsubscribed contact'),
            v.metadata({ examples: [1] }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSmtpBlockedContactsEmail: t.procedure
    .input(v.object({ email: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSmtpBlockedDomains: t.procedure
    .output(
      v.object({
        domains: v.pipe(
          v.array(
            v.pipe(
              v.string(),
              v.description('name of blocked domain'),
              v.metadata({ examples: ['contact.com'] }),
            ),
          ),
          v.description('List of all blocked domains'),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSmtpBlockedDomains: t.procedure
    .input(
      v.object({
        domain: v.pipe(
          v.string(),
          v.description('name of the domain to be blocked'),
          v.metadata({ examples: ['example.com'] }),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSmtpBlockedDomainsDomain: t.procedure
    .input(v.object({ domain: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSmtpDeleteHardbounces: t.procedure
    .input(
      v.partial(
        v.object({
          contactEmail: v.pipe(
            v.pipe(v.string(), v.email()),
            v.description('Target a specific email address'),
            v.metadata({ examples: ['alex76@example.com'] }),
          ),
          endDate: v.pipe(
            v.string(),
            v.description(
              'Ending date (YYYY-MM-DD) of the time period for deletion. The hardbounces until this date will be deleted. Must be greater than or equal to the startDate',
            ),
            v.metadata({ examples: ['2017-01-31'] }),
          ),
          startDate: v.pipe(
            v.string(),
            v.description(
              'Starting date (YYYY-MM-DD) of the time period for deletion. The hardbounces occurred after this date will be deleted. Must be less than or equal to the endDate',
            ),
            v.metadata({ examples: ['2016-12-31'] }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSmtpEmail: t.procedure
    .input(
      v.partial(
        v.object({
          attachment: v.pipe(
            v.array(
              v.partial(
                v.object({
                  content: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^(?:[A-Za-z0-9+\/]{4})*(?:[A-Za-z0-9+\/]{2}==|[A-Za-z0-9+\/]{3}=)?$/,
                      ),
                    ),
                    v.description('Base64-encoded attachment data'),
                    v.metadata({ examples: ['b3JkZXIucGRm'] }),
                  ),
                  name: v.pipe(
                    v.string(),
                    v.description('Attachment filename. Required when `content` is provided.\n'),
                    v.metadata({ examples: ['myAttachment.png'] }),
                  ),
                  url: v.pipe(
                    v.pipe(v.string(), v.url()),
                    v.description(
                      'Absolute URL of the attachment. Local file paths are not supported.\n',
                    ),
                    v.metadata({
                      examples: ['https://attachment.domain.com/myAttachmentFromUrl.jpg'],
                    }),
                  ),
                }),
              ),
            ),
            v.description(
              'Array of attachment objects. Each attachment must include either an absolute URL (no local file paths) or base64-encoded content, along with the attachment filename. The `name` field is required when `content` is provided. Supported file extensions: xlsx, xls, ods, docx, docm, doc, csv, pdf, txt, gif, jpg, jpeg, png, tif, tiff, rtf, bmp, cgm, css, shtml, html, htm, zip, xml, ppt, pptx, tar, ez, ics, mobi, msg, pub, eps, odt, mp3, m4a, m4v, wma, ogg, flac, wav, aif, aifc, aiff, mp4, mov, avi, mkv, mpeg, mpg, wmv, pkpass, xlsm. When `templateId` is specified: if the template uses the New Template Language format, both `url` and `content` attachment types are supported; if the template uses the Old Template Language format, the `attachment` parameter is ignored.\n',
            ),
          ),
          batchId: v.pipe(
            v.string(),
            v.description(
              'UUIDv4 identifier for the scheduled batch of transactional emails. If omitted, a valid UUIDv4 batch identifier is automatically generated.',
            ),
            v.metadata({ examples: ['5c6cfa04-eed9-42c2-8b5c-6d470d978e9d'] }),
          ),
          bcc: v.pipe(
            v.array(
              v.object({
                contactPixelTrackingConsent: v.optional(
                  v.pipe(
                    v.boolean(),
                    v.description(
                      'Consent of the recipient in bcc for open (pixel) and click tracking, resolved by the sender at send time. Considered only if the per-contact pixel tracking consent feature is enabled for your account. Pass `true` if this recipient has consented to open and click tracking, in which case the open pixel and tracked links identify the recipient. Pass `false` to anonymise the open and click events (counted in aggregate statistics only). If it is not passed, the recipient is treated as unknown consent status and the email is still sent (the open and click are anonymised unless your account tracks unknown-consent contacts). A value other than `true`/`false` is rejected. Ignored when the feature is not enabled for your account.\n',
                    ),
                    v.metadata({ examples: [true] }),
                  ),
                ),
                email: v.pipe(
                  v.pipe(v.string(), v.email()),
                  v.description('BCC recipient email address'),
                  v.metadata({ examples: ['helen9766@example.com'] }),
                ),
                name: v.optional(
                  v.pipe(
                    v.string(),
                    v.description(
                      'Display name of the BCC recipient. Maximum length is 70 characters.\n',
                    ),
                    v.metadata({ examples: ['Helen'] }),
                  ),
                ),
                removeTrackingPixel: v.optional(
                  v.pipe(
                    v.boolean(),
                    v.description(
                      'Pass `true` to send the recipient in bcc no open pixel, so no open is recorded for them, not even in aggregate statistics. Only available to Enterprise plans: for other accounts the field is accepted but ignored. Considered only if the recipient is not tracked: `contactPixelTrackingConsent` is `false`, or not passed and your account does not track unknown-consent contacts. Click tracking is unchanged. If `false` or not passed, the open pixel is added as usual. A value other than `true`/`false` is rejected.\n',
                    ),
                    v.metadata({ examples: [false] }),
                  ),
                ),
              }),
            ),
            v.description(
              'Array of BCC recipient objects. Each object contains an email address and an optional name.\n',
            ),
          ),
          cc: v.pipe(
            v.array(
              v.object({
                contactPixelTrackingConsent: v.optional(
                  v.pipe(
                    v.boolean(),
                    v.description(
                      'Consent of the recipient in cc for open (pixel) and click tracking, resolved by the sender at send time. Considered only if the per-contact pixel tracking consent feature is enabled for your account. Pass `true` if this recipient has consented to open and click tracking, in which case the open pixel and tracked links identify the recipient. Pass `false` to anonymise the open and click events (counted in aggregate statistics only). If it is not passed, the recipient is treated as unknown consent status and the email is still sent (the open and click are anonymised unless your account tracks unknown-consent contacts). A value other than `true`/`false` is rejected. Ignored when the feature is not enabled for your account.\n',
                    ),
                    v.metadata({ examples: [true] }),
                  ),
                ),
                email: v.pipe(
                  v.pipe(v.string(), v.email()),
                  v.description('CC recipient email address'),
                  v.metadata({ examples: ['ann6533@example.com'] }),
                ),
                name: v.optional(
                  v.pipe(
                    v.string(),
                    v.description(
                      'Display name of the CC recipient. Maximum length is 70 characters.\n',
                    ),
                    v.metadata({ examples: ['Ann'] }),
                  ),
                ),
                removeTrackingPixel: v.optional(
                  v.pipe(
                    v.boolean(),
                    v.description(
                      'Pass `true` to send the recipient in cc no open pixel, so no open is recorded for them, not even in aggregate statistics. Only available to Enterprise plans: for other accounts the field is accepted but ignored. Considered only if the recipient is not tracked: `contactPixelTrackingConsent` is `false`, or not passed and your account does not track unknown-consent contacts. Click tracking is unchanged. If `false` or not passed, the open pixel is added as usual. A value other than `true`/`false` is rejected.\n',
                    ),
                    v.metadata({ examples: [false] }),
                  ),
                ),
              }),
            ),
            v.description(
              'Array of CC recipient objects. Each object contains an email address and an optional name.\n',
            ),
          ),
          headers: v.pipe(
            v.record(v.string(), v.any()),
            v.description(
              'Custom email headers (non-standard headers) to include in the email. The `sender.ip` header can be set to specify the IP address used for sending transactional emails (dedicated IP users only). Header names must use Title-Case-Format (words separated by hyphens with the first letter of each word capitalized). Headers not in this format are automatically converted. Standard email headers are not supported. Example: `{"sender.ip":"1.2.3.4", "X-Mailin-custom":"some_custom_value", "IdempotencyKey":"abc-123"}`\n',
            ),
            v.metadata({
              examples: [
                {
                  'X-Mailin-custom': 'some_custom_header',
                  idempotencyKey: 'abc-123',
                  'sender.ip': '1.2.3.4',
                },
              ],
            }),
          ),
          htmlContent: v.pipe(
            v.string(),
            v.description(
              'HTML body content of the email. Required when `templateId` is not provided. Ignored when `templateId` is provided.\n',
            ),
            v.metadata({
              examples: [
                '<!DOCTYPE html> <html> <body> <h1>Confirm you email</h1> <p>Please confirm your email address by clicking on the link below</p> </body> </html>',
              ],
            }),
          ),
          messageVersions: v.pipe(
            v.array(
              v.object({
                bcc: v.optional(
                  v.pipe(
                    v.array(
                      v.object({
                        contactPixelTrackingConsent: v.optional(
                          v.pipe(
                            v.boolean(),
                            v.description(
                              'Consent of the recipient in bcc for open (pixel) and click tracking, resolved by the sender at send time. Considered only if the per-contact pixel tracking consent feature is enabled for your account. Pass `true` if this recipient has consented to open and click tracking, in which case the open pixel and tracked links identify the recipient. Pass `false` to anonymise the open and click events (counted in aggregate statistics only). If it is not passed, the recipient is treated as unknown consent status and the email is still sent (the open and click are anonymised unless your account tracks unknown-consent contacts). A value other than `true`/`false` is rejected. Ignored when the feature is not enabled for your account.\n',
                            ),
                            v.metadata({ examples: [true] }),
                          ),
                        ),
                        email: v.pipe(
                          v.pipe(v.string(), v.email()),
                          v.description('BCC recipient email address'),
                          v.metadata({ examples: ['helen9766@example.com'] }),
                        ),
                        name: v.optional(
                          v.pipe(
                            v.string(),
                            v.description(
                              'Display name of the BCC recipient. Maximum length is 70 characters.\n',
                            ),
                            v.metadata({ examples: ['Helen'] }),
                          ),
                        ),
                        removeTrackingPixel: v.optional(
                          v.pipe(
                            v.boolean(),
                            v.description(
                              'Pass `true` to send the recipient in bcc no open pixel, so no open is recorded for them, not even in aggregate statistics. Only available to Enterprise plans: for other accounts the field is accepted but ignored. Considered only if the recipient is not tracked: `contactPixelTrackingConsent` is `false`, or not passed and your account does not track unknown-consent contacts. Click tracking is unchanged. If `false` or not passed, the open pixel is added as usual. A value other than `true`/`false` is rejected.\n',
                            ),
                            v.metadata({ examples: [false] }),
                          ),
                        ),
                      }),
                    ),
                    v.description(
                      'Array of BCC recipient objects. Each object contains an email address and an optional name.\n',
                    ),
                  ),
                ),
                cc: v.optional(
                  v.pipe(
                    v.array(
                      v.object({
                        contactPixelTrackingConsent: v.optional(
                          v.pipe(
                            v.boolean(),
                            v.description(
                              'Consent of the recipient in cc for open (pixel) and click tracking, resolved by the sender at send time. Considered only if the per-contact pixel tracking consent feature is enabled for your account. Pass `true` if this recipient has consented to open and click tracking, in which case the open pixel and tracked links identify the recipient. Pass `false` to anonymise the open and click events (counted in aggregate statistics only). If it is not passed, the recipient is treated as unknown consent status and the email is still sent (the open and click are anonymised unless your account tracks unknown-consent contacts). A value other than `true`/`false` is rejected. Ignored when the feature is not enabled for your account.\n',
                            ),
                            v.metadata({ examples: [true] }),
                          ),
                        ),
                        email: v.pipe(
                          v.pipe(v.string(), v.email()),
                          v.description('CC recipient email address'),
                          v.metadata({ examples: ['ann6533@example.com'] }),
                        ),
                        name: v.optional(
                          v.pipe(
                            v.string(),
                            v.description(
                              'Display name of the CC recipient. Maximum length is 70 characters.\n',
                            ),
                            v.metadata({ examples: ['Ann'] }),
                          ),
                        ),
                        removeTrackingPixel: v.optional(
                          v.pipe(
                            v.boolean(),
                            v.description(
                              'Pass `true` to send the recipient in cc no open pixel, so no open is recorded for them, not even in aggregate statistics. Only available to Enterprise plans: for other accounts the field is accepted but ignored. Considered only if the recipient is not tracked: `contactPixelTrackingConsent` is `false`, or not passed and your account does not track unknown-consent contacts. Click tracking is unchanged. If `false` or not passed, the open pixel is added as usual. A value other than `true`/`false` is rejected.\n',
                            ),
                            v.metadata({ examples: [false] }),
                          ),
                        ),
                      }),
                    ),
                    v.description(
                      'Array of CC recipient objects. Each object contains an email address and an optional name.\n',
                    ),
                  ),
                ),
                htmlContent: v.optional(
                  v.pipe(
                    v.string(),
                    v.description(
                      'HTML body content of the email. Required when `templateId` is not provided. Ignored when `templateId` is provided.\n',
                    ),
                    v.metadata({
                      examples: [
                        '<!DOCTYPE html> <html> <body> <h1>Confirm you email</h1> <p>Please confirm your email address by clicking on the link below</p> </body> </html>',
                      ],
                    }),
                  ),
                ),
                params: v.optional(
                  v.pipe(
                    v.record(v.string(), v.any()),
                    v.description(
                      'Key-value pairs for template variable substitution. Only applicable when the template uses the New Template Language format.\n',
                    ),
                    v.metadata({ examples: [{ FNAME: 'Joe', LNAME: 'Doe' }] }),
                  ),
                ),
                replyTo: v.optional(
                  v.pipe(
                    v.object({
                      email: v.pipe(
                        v.pipe(v.string(), v.email()),
                        v.description('Email address in reply to'),
                        v.metadata({ examples: ['ann6533@example.com'] }),
                      ),
                      name: v.optional(
                        v.pipe(
                          v.string(),
                          v.description(
                            'Display name for the reply-to address. Maximum length is 70 characters.\n',
                          ),
                          v.metadata({ examples: ['Ann'] }),
                        ),
                      ),
                    }),
                    v.description(
                      'Reply-to email address (required) and optional display name. Recipients will use this address when replying to the email.\n',
                    ),
                  ),
                ),
                subject: v.optional(
                  v.pipe(
                    v.string(),
                    v.description('Email subject line for this message version\n'),
                    v.metadata({ examples: ['Login Email confirmation'] }),
                  ),
                ),
                textContent: v.optional(
                  v.pipe(
                    v.string(),
                    v.description(
                      'Plain text body content of the email. Ignored when `templateId` is provided.\n',
                    ),
                    v.metadata({
                      examples: [
                        'Please confirm your email address by clicking on the link https://text.domain.com',
                      ],
                    }),
                  ),
                ),
                to: v.pipe(
                  v.array(
                    v.object({
                      contactPixelTrackingConsent: v.optional(
                        v.pipe(
                          v.boolean(),
                          v.description(
                            'Consent of the recipient for open (pixel) and click tracking, resolved by the sender at send time. Considered only if the per-contact pixel tracking consent feature is enabled for your account. Pass `true` if this recipient has consented to open and click tracking, in which case the open pixel and tracked links identify the recipient. Pass `false` to anonymise the open and click events (counted in aggregate statistics only). If it is not passed, the recipient is treated as unknown consent status and the email is still sent (the open and click are anonymised unless your account tracks unknown-consent contacts). A value other than `true`/`false` is rejected. Ignored when the feature is not enabled for your account.\n',
                          ),
                          v.metadata({ examples: [true] }),
                        ),
                      ),
                      email: v.pipe(
                        v.pipe(v.string(), v.email()),
                        v.description('Email address of the recipient'),
                        v.metadata({ examples: ['jimmy98@example.com'] }),
                      ),
                      name: v.optional(
                        v.pipe(
                          v.string(),
                          v.description(
                            'Display name of the recipient. Maximum length is 70 characters.\n',
                          ),
                          v.metadata({ examples: ['Jimmy'] }),
                        ),
                      ),
                      removeTrackingPixel: v.optional(
                        v.pipe(
                          v.boolean(),
                          v.description(
                            'Pass `true` to send the recipient no open pixel, so no open is recorded for them, not even in aggregate statistics. Only available to Enterprise plans: for other accounts the field is accepted but ignored. Considered only if the recipient is not tracked: `contactPixelTrackingConsent` is `false`, or not passed and your account does not track unknown-consent contacts. Click tracking is unchanged. If `false` or not passed, the open pixel is added as usual. A value other than `true`/`false` is rejected.\n',
                          ),
                          v.metadata({ examples: [false] }),
                        ),
                      ),
                    }),
                  ),
                  v.description(
                    'Array of recipient objects. Each object contains an email address and an optional display name.\n',
                  ),
                ),
              }),
            ),
            v.description(
              'Array of message version objects for sending customized email variants. The `templateId` can be customized per version only if a global `templateId` is provided. The `htmlContent` and `textContent` can be customized per version only if at least one of these is present in the global parameters. Global parameters such as `to` (required), `bcc`, `cc`, `replyTo`, and `subject` can be customized per version. Maximum total recipients per API request is 2000. Maximum recipients per message version is 99. Individual `params` objects must not exceed 100 KB. Cumulative `params` across all versions must not exceed 1000 KB. See https://developers.brevo.com/docs/batch-send-transactional-emails for detailed usage instructions.\n',
            ),
          ),
          params: v.pipe(
            v.record(v.string(), v.any()),
            v.description(
              'Key-value pairs for template variable substitution. Only applicable when the template uses the New Template Language format.\n',
            ),
            v.metadata({ examples: [{ FNAME: 'Joe', LNAME: 'Doe' }] }),
          ),
          replyTo: v.pipe(
            v.object({
              email: v.pipe(
                v.pipe(v.string(), v.email()),
                v.description('Email address in reply to'),
                v.metadata({ examples: ['ann6533@example.com'] }),
              ),
              name: v.optional(
                v.pipe(
                  v.string(),
                  v.description(
                    'Display name for the reply-to address. Maximum length is 70 characters.\n',
                  ),
                  v.metadata({ examples: ['Ann'] }),
                ),
              ),
            }),
            v.description(
              'Reply-to email address (required) and optional display name. Recipients will use this address when replying to the email.\n',
            ),
          ),
          scheduledAt: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'UTC date-time when the email should be sent (format: YYYY-MM-DDTHH:mm:ss.SSSZ). Include timezone information in the date-time value. Scheduled emails may be delayed by up to 5 minutes.',
            ),
            v.metadata({ examples: ['2022-04-05T12:30:00+02:00'] }),
          ),
          sender: v.pipe(
            v.partial(
              v.object({
                email: v.pipe(
                  v.pipe(v.string(), v.email()),
                  v.description('Sender email address. Required when `id` is not provided.'),
                  v.metadata({ examples: ['no-reply@myshop.com'] }),
                ),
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
                  v.description(
                    'Sender identifier. Required when `email` is not provided. Use this field to select a sender with a specific IP pool (dedicated IP users only).',
                  ),
                  v.metadata({ examples: [2] }),
                ),
                name: v.pipe(
                  v.string(),
                  v.description(
                    'Display name of the sender. Maximum length is 70 characters. Only applicable when `email` is provided.\n',
                  ),
                  v.metadata({ examples: ['Mary from MyShop'] }),
                ),
              }),
            ),
            v.description(
              'Sender information. Required when `templateId` is not provided. Specify either an email address (with optional name) or a sender ID. The `name` field is ignored when `id` is provided.\n',
            ),
          ),
          subject: v.pipe(
            v.string(),
            v.description('Email subject line. Required when `templateId` is not provided.\n'),
            v.metadata({ examples: ['Login Email confirmation'] }),
          ),
          tags: v.pipe(
            v.array(v.pipe(v.string(), v.metadata({ examples: ['tag1'] }))),
            v.description('Array of tags for categorizing and filtering emails'),
          ),
          templateId: v.pipe(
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
            v.description('Template identifier'),
            v.metadata({ examples: [2] }),
          ),
          textContent: v.pipe(
            v.string(),
            v.description(
              'Plain text body content of the email. Ignored when `templateId` is provided.\n',
            ),
            v.metadata({
              examples: [
                'Please confirm your email address by clicking on the link https://text.domain.com',
              ],
            }),
          ),
          to: v.pipe(
            v.array(
              v.object({
                contactPixelTrackingConsent: v.optional(
                  v.pipe(
                    v.boolean(),
                    v.description(
                      'Consent of the recipient for open (pixel) and click tracking, resolved by the sender at send time. Considered only if the per-contact pixel tracking consent feature is enabled for your account. Pass `true` if this recipient has consented to open and click tracking, in which case the open pixel and tracked links identify the recipient. Pass `false` to anonymise the open and click events (counted in aggregate statistics only). If it is not passed, the recipient is treated as unknown consent status and the email is still sent (the open and click are anonymised unless your account tracks unknown-consent contacts). A value other than `true`/`false` is rejected. Ignored when the feature is not enabled for your account.\n',
                    ),
                    v.metadata({ examples: [true] }),
                  ),
                ),
                email: v.pipe(
                  v.pipe(v.string(), v.email()),
                  v.description('Email address of the recipient'),
                  v.metadata({ examples: ['jimmy98@example.com'] }),
                ),
                name: v.optional(
                  v.pipe(
                    v.string(),
                    v.description(
                      'Display name of the recipient. Maximum length is 70 characters.\n',
                    ),
                    v.metadata({ examples: ['Jimmy'] }),
                  ),
                ),
                removeTrackingPixel: v.optional(
                  v.pipe(
                    v.boolean(),
                    v.description(
                      'Pass `true` to send the recipient no open pixel, so no open is recorded for them, not even in aggregate statistics. Only available to Enterprise plans: for other accounts the field is accepted but ignored. Considered only if the recipient is not tracked: `contactPixelTrackingConsent` is `false`, or not passed and your account does not track unknown-consent contacts. Click tracking is unchanged. If `false` or not passed, the open pixel is added as usual. A value other than `true`/`false` is rejected.\n',
                    ),
                    v.metadata({ examples: [false] }),
                  ),
                ),
              }),
            ),
            v.description(
              'Array of recipient objects. Each object contains an email address and an optional display name. Required when `messageVersions` is not provided. Ignored when `messageVersions` is provided. Example: `[{"name":"Jimmy", "email":"jimmy@example.com"}, {"name":"Joe", "email":"joe@example.com"}]`\n',
            ),
          ),
        }),
      ),
    )
    .output(
      v.partial(
        v.object({
          messageId: v.pipe(
            v.string(),
            v.description('Message ID of the transactional email sent'),
            v.metadata({ examples: ['<201798300811.5787683@relay.domain.com>'] }),
          ),
          messageIds: v.array(
            v.pipe(
              v.string(),
              v.description('Message ID for each version of the transactional email sent'),
              v.metadata({
                examples: [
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
    .input(v.object({ identifier: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSmtpEmailStatusIdentifier: t.procedure
    .input(
      v.object({
        identifier: v.string(),
        startDate: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        endDate: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        sort: v.optional(v.picklist(['asc', 'desc']), 'desc'),
        status: v.optional(v.picklist(['processed', 'inProgress', 'queued'])),
        limit: v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(0n),
            v.maxValue(500n),
          ),
          100n,
        ),
        offset: v.optional(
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
          0n,
        ),
      }),
    )
    .output(
      v.union([
        v.partial(
          v.object({
            batches: v.array(
              v.object({
                createdAt: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ),
                  v.description('Datetime on which the batch was scheduled'),
                ),
                scheduledAt: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ),
                  v.description('Datetime for which the batch was scheduled'),
                ),
                status: v.pipe(
                  v.picklist(['inProgress', 'queued', 'processed', 'error']),
                  v.description('Current status of the scheduled batch'),
                ),
              }),
            ),
            count: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('Total number of batches'),
            ),
          }),
        ),
        v.object({
          createdAt: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('Datetime on which the email was scheduled'),
          ),
          scheduledAt: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('Datetime for which the email was scheduled'),
          ),
          status: v.pipe(
            v.picklist(['inProgress', 'queued', 'processed', 'error']),
            v.description('Current status of the scheduled email'),
          ),
        }),
      ]),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSmtpEmails: t.procedure
    .input(
      v.object({
        email: v.optional(v.string()),
        templateId: v.optional(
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
        ),
        messageId: v.optional(v.string()),
        startDate: v.optional(v.string()),
        endDate: v.optional(v.string()),
        sort: v.optional(v.picklist(['asc', 'desc']), 'desc'),
        limit: v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(0n),
            v.maxValue(1000n),
          ),
          500n,
        ),
        offset: v.optional(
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
          0n,
        ),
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
            v.description(
              'Total number of transactional emails available on your account according to the passed filter',
            ),
            v.metadata({ examples: [5] }),
          ),
          transactionalEmails: v.array(
            v.object({
              date: v.pipe(
                v.string(),
                v.description('Date on which transactional email was sent'),
                v.metadata({ examples: ['2017-03-12T12:30:00Z'] }),
              ),
              email: v.pipe(
                v.pipe(v.string(), v.email()),
                v.description('Email address to which transactional email has been sent'),
                v.metadata({ examples: ['john.smith@example.com'] }),
              ),
              from: v.optional(
                v.pipe(
                  v.pipe(v.string(), v.email()),
                  v.description('Email address of the sender from which the email was sent'),
                  v.metadata({ examples: ['diana.doe@example.com'] }),
                ),
              ),
              messageId: v.pipe(
                v.string(),
                v.description('Message Id of the sent email'),
                v.metadata({ examples: ['<201798300811.5700093@relay.domain.com>'] }),
              ),
              subject: v.pipe(
                v.string(),
                v.description('Subject of the sent email'),
                v.metadata({ examples: ['Summer Camp'] }),
              ),
              tags: v.optional(
                v.pipe(
                  v.array(v.pipe(v.string(), v.metadata({ examples: ['tag1'] }))),
                  v.description('Tags used for your email'),
                ),
              ),
              templateId: v.optional(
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
                  v.description('Id of the template'),
                  v.metadata({ examples: [2] }),
                ),
              ),
              uuid: v.pipe(
                v.string(),
                v.description('Unique id of the email sent to a particular contact'),
                v.metadata({ examples: ['5a78c-209ok98262910-s99a341'] }),
              ),
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSmtpEmailsUuid: t.procedure
    .input(v.object({ uuid: v.string() }))
    .output(
      v.object({
        attachmentCount: v.optional(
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
            v.description('Count of the attachments that were sent in the email'),
            v.metadata({ examples: [2] }),
          ),
        ),
        body: v.optional(
          v.pipe(
            v.string(),
            v.description('Actual content of the transactional email that has been sent'),
            v.metadata({
              examples: [
                '<!DOCTYPE html> <html> <body> <h1>Greetings from the team</h1> <p>This is the actual html content sent</p> </body> </html>',
              ],
            }),
          ),
        ),
        date: v.pipe(
          v.string(),
          v.description('Date on which transactional email was sent'),
          v.metadata({ examples: ['2017-03-12T12:30:00Z'] }),
        ),
        email: v.pipe(
          v.pipe(v.string(), v.email()),
          v.description('Email address to which transactional email has been sent'),
          v.metadata({ examples: ['abc@example.com'] }),
        ),
        events: v.pipe(
          v.array(
            v.object({
              name: v.pipe(
                v.string(),
                v.description('Name of the event that occurred on the sent email'),
                v.metadata({ examples: ['delivered'] }),
              ),
              time: v.pipe(
                v.string(),
                v.description('Time at which the event occurred'),
                v.metadata({ examples: ['2017-03-12T12:30:00Z'] }),
              ),
            }),
          ),
          v.description('Series of events which occurred on the transactional email'),
        ),
        subject: v.pipe(
          v.string(),
          v.description('Subject of the sent email'),
          v.metadata({ examples: ['Summer Camp'] }),
        ),
        templateId: v.optional(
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
            v.description('Id of the template'),
            v.metadata({ examples: [2] }),
          ),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSmtpLogIdentifier: t.procedure
    .input(
      v.object({
        identifier: v.string(),
        from_date: v.optional(v.string()),
        to_date: v.optional(v.string()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSmtpStatisticsAggregatedReport: t.procedure
    .input(
      v.partial(
        v.object({
          startDate: v.string(),
          endDate: v.string(),
          days: v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.maxValue(90n),
          ),
          tag: v.string(),
        }),
      ),
    )
    .output(
      v.partial(
        v.object({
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
            v.description('Number of blocked contact emails for the timeframe'),
            v.metadata({ examples: [2] }),
          ),
          clicks: v.pipe(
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
            v.description('Number of clicks for the timeframe'),
            v.metadata({ examples: [12] }),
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
            v.description('Number of delivered emails for the timeframe'),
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
          invalid: v.pipe(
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
            v.description('Number of invalid emails for the timeframe'),
            v.metadata({ examples: [0] }),
          ),
          opens: v.pipe(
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
            v.description('Number of openings for the timeframe'),
            v.metadata({ examples: [47] }),
          ),
          range: v.pipe(
            v.string(),
            v.description('Time frame of the report'),
            v.metadata({ examples: ['2016-09-08|2017-04-06'] }),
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
          spamReports: v.pipe(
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
            v.description('Number of complaint (spam report) for the timeframe'),
            v.metadata({ examples: [0] }),
          ),
          uniqueClicks: v.pipe(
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
            v.description('Number of unique clicks for the timeframe'),
            v.metadata({ examples: [8] }),
          ),
          uniqueOpens: v.pipe(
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
            v.description('Number of unique openings for the timeframe'),
            v.metadata({ examples: [37] }),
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
            v.description('Number of unsubscribed emails for the timeframe'),
            v.metadata({ examples: [0] }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSmtpStatisticsEvents: t.procedure
    .input(
      v.object({
        limit: v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(0n),
            v.maxValue(5000n),
          ),
          2500n,
        ),
        offset: v.optional(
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
          0n,
        ),
        startDate: v.optional(v.string()),
        endDate: v.optional(v.string()),
        days: v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.maxValue(90n),
          ),
        ),
        email: v.optional(v.pipe(v.string(), v.email())),
        event: v.optional(
          v.picklist([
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
        tags: v.optional(v.string()),
        messageId: v.optional(v.string()),
        templateId: v.optional(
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
        ),
        sort: v.optional(v.picklist(['asc', 'desc']), 'desc'),
      }),
    )
    .output(
      v.partial(
        v.object({
          events: v.array(
            v.object({
              date: v.pipe(
                v.string(),
                v.description('UTC date-time on which the event has been generated'),
                v.metadata({ examples: ['2017-03-12T12:30:00Z'] }),
              ),
              email: v.pipe(
                v.pipe(v.string(), v.email()),
                v.description('Email address which generates the event'),
                v.metadata({ examples: ['john.smith@example.com'] }),
              ),
              event: v.pipe(
                v.picklist([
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
                v.description('Event which occurred'),
                v.metadata({ examples: ['delivered'] }),
              ),
              from: v.optional(
                v.pipe(
                  v.pipe(v.string(), v.email()),
                  v.description('Sender email from which the emails are sent'),
                  v.metadata({ examples: ['john@example.com'] }),
                ),
              ),
              ip: v.optional(
                v.pipe(
                  v.string(),
                  v.description(
                    'IP from which the user has opened the email or clicked on the link (only available if the event is opened or clicks)',
                  ),
                  v.metadata({ examples: ['165.87.3.15'] }),
                ),
              ),
              link: v.optional(
                v.pipe(
                  v.string(),
                  v.description(
                    'The link which is sent to the user (only available if the event is requests or opened or clicks)',
                  ),
                  v.metadata({ examples: ['https://www.someexamplelink.com'] }),
                ),
              ),
              messageId: v.pipe(
                v.string(),
                v.description('Message ID which generated the event'),
                v.metadata({ examples: ['<201798300811.5787683@relay.domain.com>'] }),
              ),
              reason: v.optional(
                v.pipe(
                  v.string(),
                  v.description(
                    'Reason of bounce (only available if the event is hardbounce or softbounce)',
                  ),
                  v.metadata({ examples: ['Error connection timeout'] }),
                ),
              ),
              subject: v.optional(
                v.pipe(
                  v.string(),
                  v.description('Subject of the event'),
                  v.metadata({ examples: ['Sib client test'] }),
                ),
              ),
              tag: v.optional(
                v.pipe(
                  v.string(),
                  v.description('Tag of the email which generated the event'),
                  v.metadata({ examples: ['OrderConfirmation'] }),
                ),
              ),
              templateId: v.optional(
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
                  v.description(
                    'ID of the template (only available if the email is template based)',
                  ),
                  v.metadata({ examples: [4] }),
                ),
              ),
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSmtpStatisticsReports: t.procedure
    .input(
      v.object({
        limit: v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(0n),
            v.maxValue(30n),
          ),
          10n,
        ),
        offset: v.optional(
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
          0n,
        ),
        startDate: v.optional(v.string()),
        endDate: v.optional(v.string()),
        days: v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.maxValue(30n),
          ),
        ),
        tag: v.optional(v.string()),
        sort: v.optional(v.picklist(['asc', 'desc']), 'desc'),
      }),
    )
    .output(
      v.partial(
        v.object({
          reports: v.array(
            v.object({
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
                v.description('Number of blocked emails for the date'),
                v.metadata({ examples: [0] }),
              ),
              clicks: v.pipe(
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
                v.description('Number of clicks for the date'),
                v.metadata({ examples: [6] }),
              ),
              date: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                  ),
                ),
                v.description('Date of the statistics'),
                v.metadata({ examples: ['2017-04-06'] }),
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
                v.description('Number of delivered emails for the date'),
                v.metadata({ examples: [63] }),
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
              invalid: v.pipe(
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
                v.description('Number of invalid emails for the date'),
                v.metadata({ examples: [0] }),
              ),
              opens: v.pipe(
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
                v.description('Number of openings for the date'),
                v.metadata({ examples: [58] }),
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
                v.metadata({ examples: [65] }),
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
              spamReports: v.pipe(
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
                v.description('Number of complaints (spam reports) for the date'),
                v.metadata({ examples: [0] }),
              ),
              uniqueClicks: v.pipe(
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
                v.description('Number of unique clicks for the date'),
                v.metadata({ examples: [5] }),
              ),
              uniqueOpens: v.pipe(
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
                v.description('Number of unique openings for the date'),
                v.metadata({ examples: [52] }),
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
                v.description('Number of unsubscribed emails for the date'),
                v.metadata({ examples: [0] }),
              ),
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSmtpTemplatePreview: t.procedure
    .input(v.union([v.any(), v.any()]))
    .output(
      v.partial(
        v.object({
          fromEmail: v.pipe(
            v.string(),
            v.description('Sender email address'),
            v.metadata({ examples: ['nikon.doe@example.com'] }),
          ),
          fromName: v.pipe(
            v.string(),
            v.description('Sender Name'),
            v.metadata({ examples: ['Nikon doe'] }),
          ),
          html: v.pipe(
            v.string(),
            v.description('Html content of the template'),
            v.metadata({
              examples: [
                '<!DOCTYPE html><html><head><title>Preview html content</title></head><body><p>html content,feed_1_value, feed_2_value </p></body></html>',
              ],
            }),
          ),
          previewText: v.pipe(
            v.string(),
            v.description('Preview text of the template'),
            v.metadata({ examples: ['Preview text'] }),
          ),
          subject: v.pipe(
            v.string(),
            v.description('subject of the template'),
            v.metadata({ examples: ['Template preview subject'] }),
          ),
          usedFeedNames: v.pipe(
            v.array(v.pipe(v.string(), v.description('feeds alias used in the template'))),
            v.metadata({ examples: [['feed_1', 'feed_2']] }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSmtpTemplates: t.procedure
    .input(
      v.object({
        templateStatus: v.optional(v.boolean()),
        limit: v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(0n),
            v.maxValue(1000n),
          ),
          50n,
        ),
        offset: v.optional(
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
          0n,
        ),
        sort: v.optional(v.picklist(['asc', 'desc']), 'desc'),
        editorType: v.optional(v.literal('richTextEditor')),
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
            v.description('Count of transactional email templates'),
            v.metadata({ examples: [1] }),
          ),
          templates: v.array(GetSmtpTemplateOverviewSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSmtpTemplates: t.procedure
    .input(
      v.object({
        attachmentUrl: v.optional(
          v.pipe(
            v.pipe(v.string(), v.url()),
            v.description(
              "Absolute url of the attachment (**no local file**). Extension allowed: #### xlsx, xls, ods, docx, docm, doc, csv, pdf, txt, gif, jpg, jpeg, png, tif, tiff, rtf, bmp, cgm, css, shtml, html, htm, zip, xml, ppt, pptx, tar, ez, ics, mobi, msg, pub and eps'\n",
            ),
            v.metadata({ examples: ['https://attachment.domain.com'] }),
          ),
        ),
        htmlContent: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Body of the message (HTML version). The field must have more than 10 characters. **REQUIRED if htmlUrl is empty**\n',
            ),
            v.metadata({
              examples: ['The order n°xxxxx has been confirmed. Thanks for your purchase'],
            }),
          ),
        ),
        htmlUrl: v.optional(
          v.pipe(
            v.pipe(v.string(), v.url()),
            v.description(
              'Url which contents the body of the email message. REQUIRED if htmlContent is empty',
            ),
            v.metadata({ examples: ['https://html.domain.com'] }),
          ),
        ),
        isActive: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Status of template. isActive = true means template is active and isActive = false means template is inactive',
            ),
            v.metadata({ examples: [true] }),
          ),
        ),
        replyTo: v.optional(
          v.pipe(
            v.pipe(v.string(), v.email()),
            v.description('Email on which campaign recipients will be able to reply to'),
            v.metadata({ examples: ['support@myshop.com'] }),
          ),
        ),
        sender: v.pipe(
          v.partial(
            v.object({
              email: v.pipe(
                v.pipe(v.string(), v.email()),
                v.description('Email of the sender'),
                v.metadata({ examples: ['contact@myshop.com'] }),
              ),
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
                v.description(
                  'Select the sender for the template on the basis of sender id. _In order to select a sender with specific pool of IP’s, dedicated ip users shall pass id (instead of email)_.\n',
                ),
                v.metadata({ examples: [3] }),
              ),
              name: v.pipe(
                v.string(),
                v.description('Name of the sender. **If not passed, will be set to default**\n'),
                v.metadata({ examples: ['Mary from MyShop'] }),
              ),
            }),
          ),
          v.description(
            'Sender details including id or email and name (_optional_). Only one of either Sender\'s email or Sender\'s ID shall be passed in one request at a time. For example: **{"name":"xyz", "email":"example@abc.com"}** **{"name":"xyz", "id":123}**\n',
          ),
        ),
        subject: v.pipe(
          v.string(),
          v.description('Subject of the template'),
          v.metadata({ examples: ['Thanks for your purchase !'] }),
        ),
        tag: v.optional(
          v.pipe(
            v.string(),
            v.description('Tag of the template'),
            v.metadata({ examples: ['OrderConfirmation'] }),
          ),
        ),
        templateName: v.pipe(
          v.string(),
          v.description('Name of the template'),
          v.metadata({ examples: ['Order Confirmation - EN'] }),
        ),
        toField: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'To personalize the **To** Field. If you want to include the first name and last name of your recipient, add **{FNAME} {LNAME}**. These contact attributes must already exist in your Brevo account. If input parameter **params** used please use **{{contact.FNAME}} {{contact.LNAME}}** for personalization\n',
            ),
            v.metadata({ examples: ['{FNAME} {LNAME}'] }),
          ),
        ),
      }),
    )
    .output(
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
          v.description('ID of the object created'),
          v.metadata({ examples: [5] }),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSmtpTemplatesTemplateId: t.procedure
    .input(
      v.object({
        templateId: v.union([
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
          v.string(),
        ]),
      }),
    )
    .output(GetSmtpTemplateOverviewSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSmtpTemplatesTemplateId: t.procedure
    .input(
      v.object({
        templateId: v.union([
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
          v.string(),
        ]),
        attachmentUrl: v.optional(
          v.pipe(
            v.pipe(v.string(), v.url()),
            v.description(
              'Absolute url of the attachment (**no local file**). Extensions allowed: #### xlsx, xls, ods, docx, docm, doc, csv, pdf, txt, gif, jpg, jpeg, png, tif, tiff, rtf, bmp, cgm, css, shtml, html, htm, zip, xml, ppt, pptx, tar, ez, ics, mobi, msg, pub and eps\n',
            ),
            v.metadata({ examples: ['https://attachment.domain.com'] }),
          ),
        ),
        htmlContent: v.optional(
          v.pipe(
            v.string(),
            v.description(
              '**Required if htmlUrl is empty**. If the template is designed using Drag & Drop editor via HTML content, then the design page will not have Drag & Drop editor access for that template. Body of the message (HTML must have more than 10 characters)\n',
            ),
            v.metadata({
              examples: ['The order n°xxxxx has been confirmed. Thanks for your purchase'],
            }),
          ),
        ),
        htmlUrl: v.optional(
          v.pipe(
            v.pipe(v.string(), v.url()),
            v.description(
              '**Required if htmlContent is empty**. URL to the body of the email (HTML)\n',
            ),
            v.metadata({ examples: ['https://html.domain.com'] }),
          ),
        ),
        isActive: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Status of the template. isActive = false means template is inactive, isActive = true means template is active',
            ),
            v.metadata({ examples: [true] }),
          ),
        ),
        replyTo: v.optional(
          v.pipe(
            v.pipe(v.string(), v.email()),
            v.description('Email on which campaign recipients will be able to reply to'),
            v.metadata({ examples: ['support@myshop.com'] }),
          ),
        ),
        sender: v.optional(
          v.pipe(
            v.partial(
              v.object({
                email: v.pipe(
                  v.pipe(v.string(), v.email()),
                  v.description('Email of the sender'),
                  v.metadata({ examples: ['contact@myshop.com'] }),
                ),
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
                  v.description(
                    'Select the sender for the template on the basis of sender id. _In order to select a sender with specific pool of IP’s, dedicated ip users shall pass id (instead of email)_.\n',
                  ),
                  v.metadata({ examples: [3] }),
                ),
                name: v.pipe(
                  v.string(),
                  v.description('Name of the sender'),
                  v.metadata({ examples: ['Mary from MyShop'] }),
                ),
              }),
            ),
            v.description(
              'Sender details including id or email and name (_optional_). Only one of either Sender\'s email or Sender\'s ID shall be passed in one request at a time. For example: **{"name":"xyz", "email":"example@abc.com"}** **{"name":"xyz", "id":123}**\n',
            ),
          ),
        ),
        subject: v.optional(
          v.pipe(
            v.string(),
            v.description('Subject of the email'),
            v.metadata({ examples: ['Thanks for your purchase !'] }),
          ),
        ),
        tag: v.optional(
          v.pipe(
            v.string(),
            v.description('Tag of the template'),
            v.metadata({ examples: ['OrderConfirmation'] }),
          ),
        ),
        templateName: v.optional(
          v.pipe(
            v.string(),
            v.description('Name of the template'),
            v.metadata({ examples: ['Order Confirmation - EN'] }),
          ),
        ),
        toField: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'To personalize the **To** Field. If you want to include the first name and last name of your recipient, add **{FNAME} {LNAME}**. These contact attributes must already exist in your Brevo account. If input parameter **params** used please use **{{contact.FNAME}} {{contact.LNAME}}** for personalization\n',
            ),
            v.metadata({ examples: ['{FNAME} {LNAME}'] }),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSmtpTemplatesTemplateId: t.procedure
    .input(
      v.object({
        templateId: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSmtpTemplatesTemplateIdSendTest: t.procedure
    .input(
      v.object({
        templateId: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        emailTo: v.optional(
          v.pipe(
            v.array(
              v.pipe(
                v.pipe(v.string(), v.email()),
                v.description('Email addres of the recipient'),
                v.metadata({ examples: ['helen.jurger@example.com'] }),
              ),
            ),
            v.description(
              'List of the email addresses of the recipients whom you wish to send the test mail. _If left empty, the test mail will be sent to your entire test list. You can not send more than 50 test emails per day_.\n',
            ),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
