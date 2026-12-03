import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  ConsentGroupSchema,
  ConsentGroupsListResponseSchema,
  CreateConsentGroupRequestSchema,
  CreateUpdateFolderSchema,
  GetCampaignStatsSchema,
  GetContactDetailsSchema,
  GetContactsSchema,
  GetFolderSchema,
  GetListSchema,
  PostContactInfoSchema,
} from '../components'

const t = initTRPC.create()

export const contactsRouter = t.router({
  getContacts: t.procedure
    .input(
      z.object({
        limit: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(1n).max(1000n))
          .default(50n)
          .exactOptional(),
        offset: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .default(0n)
          .exactOptional(),
        modifiedSince: z.string().exactOptional(),
        createdSince: z.string().exactOptional(),
        sort: z.enum(['asc', 'desc']).default('desc').exactOptional(),
        ids: z
          .array(
            z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64()),
          )
          .max(20)
          .exactOptional(),
        segmentId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(1n))
          .exactOptional(),
        listIds: z
          .array(
            z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64()),
          )
          .exactOptional(),
        filter: z.string().exactOptional(),
      }),
    )
    .output(GetContactsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postContacts: t.procedure
    .input(
      z.object({
        attributes: z
          .record(z.string(), z.xor([z.number(), z.string(), z.boolean(), z.array(z.string())]))
          .meta({
            description:
              'Pass the set of attributes and their values. The attribute\'s parameter should be passed in capital letter while creating a contact. Values that don\'t match the attribute type (e.g. text or string in a date attribute) will be ignored. **These attributes must be present in your Brevo account**. For eg: **{"FNAME":"Elly", "LNAME":"Roger", "COUNTRIES": ["India","China"]}**\n',
            examples: [{ COUNTRIES: ['India', 'China'], FNAME: 'Elly', LNAME: 'Roger' }],
          })
          .exactOptional(),
        email: z
          .email()
          .meta({
            description:
              'Email address of the user. **Mandatory if "ext_id"  & "SMS" field is not passed.**\n',
            examples: ['elly@example.com'],
          })
          .exactOptional(),
        emailBlacklisted: z
          .boolean()
          .meta({
            description:
              'Set this field to blacklist the contact for emails (emailBlacklisted = true)',
            examples: [false],
          })
          .exactOptional(),
        ext_id: z
          .string()
          .meta({ description: 'Pass your own Id to create a contact.', examples: ['externalId'] })
          .exactOptional(),
        listIds: z
          .array(
            z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64())
              .meta({ description: 'Id of the list to add the contact to', examples: [36] }),
          )
          .meta({ description: 'Ids of the lists to add the contact to' })
          .exactOptional(),
        smsBlacklisted: z
          .boolean()
          .meta({
            description: 'Set this field to blacklist the contact for SMS (smsBlacklisted = true)',
            examples: [false],
          })
          .exactOptional(),
        smtpBlacklistSender: z
          .array(z.email())
          .meta({
            description:
              'transactional email forbidden sender for contact. Use only for email Contact ( only available if updateEnabled = true )',
          })
          .exactOptional(),
        updateEnabled: z
          .boolean()
          .default(false)
          .meta({
            description:
              'Facilitate to update the existing contact in the same request (updateEnabled = true)',
            examples: [false],
          })
          .exactOptional(),
        forceMerge: z
          .boolean()
          .default(false)
          .meta({
            description:
              'When true, if the contact being created shares an identifier (email, SMS, ext_id, whatsapp, landline) with an existing contact, the two contacts are force-merged. The contact with the most recent `last_modified` timestamp is retained; the other is deleted. When false (default), a 4xx error is returned on identifier conflict.',
            examples: [true],
          })
          .exactOptional(),
        getId: z
          .boolean()
          .default(false)
          .meta({
            description:
              'When true, the response returns the `id` of the surviving contact after merge.',
            examples: [true],
          })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'ID of the contact when a new contact is created', examples: [122] })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getContactsAttributes: t.procedure
    .output(
      z.object({
        attributes: z
          .array(
            z.object({
              calculatedValue: z
                .string()
                .meta({
                  description: 'Calculated value formula',
                  examples: ['COUNT[ORDER_ID,ORDER_DATE,==,NOW(-1)]'],
                })
                .exactOptional(),
              category: z
                .enum(['normal', 'transactional', 'category', 'calculated', 'global'])
                .meta({ description: 'Category of the attribute', examples: ['category'] }),
              enumeration: z
                .array(
                  z.object({
                    label: z
                      .string()
                      .meta({
                        description: 'Label of the "category" type attribute',
                        examples: ['Women'],
                      }),
                    value: z
                      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                      .transform((val) => BigInt(val))
                      .pipe(z.int64())
                      .meta({
                        description:
                          'Numeric ID of the "category" type attribute value. Set to 0 when the raw value cannot be converted to an integer (for example non-numeric values such as "en" or "fr"). Refer to `valueStr` for the original string representation.',
                        examples: [1],
                      }),
                    valueStr: z
                      .string()
                      .meta({
                        description:
                          'String representation of the "category" type attribute value. Always contains the original value as stored. Use this field when the attribute value is non-numeric (e.g. "en", "fr") or when you need the exact string form alongside the numeric `value`.',
                        examples: ['1'],
                      }),
                  }),
                )
                .meta({ description: 'Parameter only available for "category" type attributes.' })
                .exactOptional(),
              multiCategoryOptions: z
                .array(
                  z
                    .string()
                    .meta({
                      description: 'Options of the "multiple-choice" type attribute',
                      examples: ['USA'],
                    }),
                )
                .meta({
                  description: 'Parameter only available for "multiple-choice" type attributes.',
                })
                .exactOptional(),
              name: z
                .string()
                .meta({ description: 'Name of the attribute', examples: ['LASTNAME'] }),
              type: z
                .enum(['text', 'date', 'float', 'id', 'boolean', 'multiple-choice', 'user'])
                .meta({ description: 'Type of the attribute', examples: ['text'] })
                .exactOptional(),
            }),
          )
          .meta({ description: 'Listing of available contact attributes in your account' }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putContactsAttributesAttributeCategoryAttributeName: t.procedure
    .input(
      z.object({
        attributeCategory: z.enum(['category', 'calculated', 'global', 'normal']),
        attributeName: z.string(),
        enumeration: z
          .array(
            z.object({
              label: z.string().meta({ description: 'Label of the value', examples: ['Men'] }),
              value: z.int().meta({ description: 'Id of the value', examples: [1] }),
            }),
          )
          .meta({
            description:
              'List of the values and labels that the attribute can take. **Use only if the attribute\'s category is "category"** None of the category options can exceed max 200 characters. For example, **[{"value":1, "label":"male"}, {"value":2, "label":"female"}]**\n',
          })
          .exactOptional(),
        multiCategoryOptions: z
          .array(z.string())
          .meta({
            description:
              'Use this option to add multiple-choice attributes options only if the attribute\'s category is "normal". **This option is specifically designed for updating multiple-choice attributes. None of the multicategory options can exceed max 200 characters.**. For example: **["USA","INDIA"]**\n',
          })
          .exactOptional(),
        value: z
          .string()
          .meta({
            description:
              "Value of the attribute to update. **Use only if the attribute's category is 'calculated' or 'global'**\n",
            examples: ['COUNT[BLACKLISTED,BLACKLISTED,<,NOW()]'],
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postContactsAttributesAttributeCategoryAttributeName: t.procedure
    .input(
      z.object({
        attributeCategory: z.enum(['normal', 'transactional', 'category', 'calculated', 'global']),
        attributeName: z.string(),
        enumeration: z
          .array(
            z.object({
              label: z.string().meta({ description: 'Label of the value', examples: ['Women'] }),
              value: z.int().meta({ description: 'Id of the value', examples: [1] }),
            }),
          )
          .meta({
            description:
              'List of values and labels that the attribute can take. **Use only if the attribute\'s category is "category"**. None of the category options can exceed max 200 characters. For example: **[{"value":1, "label":"male"}, {"value":2, "label":"female"}]**\n',
          })
          .exactOptional(),
        isRecurring: z
          .boolean()
          .meta({
            description:
              "Type of the attribute. **Use only if the attribute's category is 'calculated' or 'global'**\n",
            examples: [true],
          })
          .exactOptional(),
        multiCategoryOptions: z
          .array(z.string())
          .meta({
            description:
              'List of options you want to add for multiple-choice attribute. **Use only if the attribute\'s category is "normal" and attribute\'s type is "multiple-choice". None of the multicategory options can exceed max 200 characters.** For example: **["USA","INDIA"]**\n',
          })
          .exactOptional(),
        type: z
          .enum(['text', 'date', 'float', 'boolean', 'id', 'category', 'multiple-choice', 'user'])
          .meta({
            description:
              "Type of the attribute. **Use only if the attribute's category is 'normal', 'category' or 'transactional'** Type **user and multiple-choice** is only available if the category is **normal** attribute Type **id** is only available if the category is **transactional** attribute Type **category** is only available if the category is **category** attribute\n",
            examples: ['text'],
          })
          .exactOptional(),
        value: z
          .string()
          .meta({
            description:
              "Value of the attribute. **Use only if the attribute's category is 'calculated' or 'global'**\n",
            examples: ['COUNT[BLACKLISTED,BLACKLISTED,<,NOW()]'],
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteContactsAttributesAttributeCategoryAttributeName: t.procedure
    .input(
      z.object({
        attributeCategory: z.enum(['normal', 'transactional', 'category', 'calculated', 'global']),
        attributeName: z.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteContactsAttributesAttributeTypeMultipleChoiceAttributeMultipleChoiceAttributeOption:
    t.procedure
      .input(
        z.object({
          attributeType: z.literal('multiple-choice'),
          multipleChoiceAttribute: z.string(),
          multipleChoiceAttributeOption: z.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postContactsBatch: t.procedure
    .input(
      z.object({
        contacts: z
          .array(
            z.object({
              attributes: z
                .record(z.string(), z.any())
                .meta({
                  description:
                    'Pass the set of attributes to be updated. **These attributes must be present in your account**. To update existing email address of a contact with the new one please pass EMAIL in attribtes. For example, **{ "EMAIL":"newemail@domain.com", "FNAME":"Ellie", "LNAME":"Roger"}**. Keep in mind transactional attributes can be updated the same way as normal attributes. Mobile Number in **SMS** field should be passed with proper country code. For example: **{"SMS":"+91xxxxxxxxxx"} or {"SMS":"0091xxxxxxxxxx"}**\n',
                  examples: [{ EMAIL: 'newemail@domain.com', FNAME: 'Ellie', LNAME: 'Roger' }],
                })
                .exactOptional(),
              email: z
                .email()
                .meta({
                  description:
                    'Email address of the user to be updated (For each operation only pass one of the supported contact identifiers. Email, id or sms)',
                  examples: ['elly@example.com'],
                })
                .exactOptional(),
              emailBlacklisted: z
                .boolean()
                .meta({
                  description:
                    'Set/unset this field to blacklist/allow the contact for emails (emailBlacklisted = true)',
                  examples: [false],
                })
                .exactOptional(),
              ext_id: z
                .string()
                .meta({
                  description: 'Pass your own Id to update ext_id of a contact.',
                  examples: ['UpdateExternalId'],
                })
                .exactOptional(),
              id: z
                .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                .transform((val) => BigInt(val))
                .pipe(z.int64())
                .meta({
                  description:
                    'id of the user to be updated (For each operation only pass one of the supported contact identifiers. Email, id or sms)',
                  examples: [31],
                })
                .exactOptional(),
              listIds: z
                .array(
                  z
                    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                    .transform((val) => BigInt(val))
                    .pipe(z.int64())
                    .meta({ description: 'Id of the list to add the contact to', examples: [65] }),
                )
                .meta({ description: 'Ids of the lists to add the contact to' })
                .exactOptional(),
              sms: z
                .string()
                .meta({
                  description:
                    'SMS of the user to be updated (For each operation only pass one of the supported contact identifiers. Email, id or sms)',
                  examples: ['+91xxxxxxxxxx'],
                })
                .exactOptional(),
              smsBlacklisted: z
                .boolean()
                .meta({
                  description:
                    'Set/unset this field to blacklist/allow the contact for SMS (smsBlacklisted = true)',
                  examples: [true],
                })
                .exactOptional(),
              smtpBlacklistSender: z
                .array(z.email())
                .meta({
                  description:
                    'transactional email forbidden sender for contact. Use only for email Contact',
                })
                .exactOptional(),
              unlinkListIds: z
                .array(
                  z
                    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                    .transform((val) => BigInt(val))
                    .pipe(z.int64())
                    .meta({
                      description: 'Id of the list to remove the contact from',
                      examples: [36],
                    }),
                )
                .meta({ description: 'Ids of the lists to remove the contact from' })
                .exactOptional(),
            }),
          )
          .meta({ description: 'List of contacts to be updated' })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postContactsDoubleOptinConfirmation: t.procedure
    .input(
      z.object({
        attributes: z
          .record(z.string(), z.xor([z.number(), z.string(), z.boolean(), z.array(z.string())]))
          .meta({
            description:
              "Pass the set of attributes and their values. **These attributes must be present in your Brevo account**. For eg. **{'FNAME':'Elly', 'LNAME':'Roger', 'COUNTRIES': ['India','China']}**\n",
            examples: [{ COUNTRIES: ['India', 'China'], FNAME: 'Elly', LNAME: 'Roger' }],
          })
          .exactOptional(),
        contactPixelTrackingConsent: z
          .boolean()
          .meta({
            description:
              'Consent of the DOI recipient for open (pixel) and click tracking in the double opt-in confirmation email, resolved by the sender at send time. Considered only if the per-contact pixel tracking consent feature is enabled for your account. Pass `true` if this recipient has consented to open and click tracking, in which case the open pixel and tracked links identify the recipient. Pass `false` to anonymise the open and click events (counted in aggregate statistics only). If it is not passed, the recipient is treated as unknown consent status and the email is still sent (the open and click are anonymised unless your account tracks unknown-consent contacts). A value other than `true`/`false` is rejected. Ignored when the feature is not enabled for your account.\n',
            examples: [true],
          })
          .exactOptional(),
        email: z
          .email()
          .meta({
            description:
              'Email address where the confirmation email will be sent. This email address will be the identifier for all other contact attributes.',
            examples: ['elly@example.com'],
          }),
        excludeListIds: z
          .array(
            z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64())
              .meta({ description: 'Id of the list', examples: [36] }),
          )
          .meta({ description: 'Lists under user account where contact should not be added' })
          .exactOptional(),
        includeListIds: z
          .array(
            z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64())
              .meta({ description: 'Id of the list', examples: [36] }),
          )
          .meta({ description: 'Lists under user account where contact should be added' }),
        redirectionUrl: z
          .url()
          .meta({
            description:
              'URL of the web page that user will be redirected to after clicking on the double opt in URL. When editing your DOI template you can reference this URL by using the tag **{{ params.DOIurl }}**.\n',
            examples: ['http://requestb.in/173lyyx1'],
          }),
        templateId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'Id of the Double opt-in (DOI) template', examples: [2] }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postContactsExport: t.procedure
    .input(
      z.object({
        customContactFilter: z
          .object({
            actionForContacts: z
              .enum(['allContacts', 'subscribed', 'unsubscribed', 'unsubscribedPerList'])
              .meta({
                description:
                  '**Mandatory if neither actionForEmailCampaigns nor actionForSmsCampaigns is passed.** This will export the contacts on the basis of the provided action, restricted to the contacts selected by the other filters below. * **allContacts** - Fetch all the selected contacts. * **subscribed & unsubscribed** - Fetch the subscribed / unsubscribed (blacklisted via any means) contacts among the selected contacts. * **unsubscribedPerList** - Fetch the contacts that are unsubscribed from the given listId only; this action requires listId.\n\nThe selection must be narrowed by at least one of **listId**, **segmentId**, **modifiedSince** or **createdSince**. Any of them can be combined with the action, so for example `unsubscribed` together with `modifiedSince` exports the contacts that are currently blocklisted and were modified after the given date-time, with no list or segment involved.\n',
              })
              .exactOptional(),
            actionForEmailCampaigns: z
              .enum([
                'openers',
                'nonOpeners',
                'clickers',
                'nonClickers',
                'unsubscribed',
                'hardBounces',
                'softBounces',
              ])
              .meta({
                description:
                  '**Mandatory if neither actionForContacts nor actionForSmsCampaigns is passed.** This will export the contacts on the basis of provided action applied on email campaigns. * **openers & nonOpeners** - emailCampaignId is mandatory. Fetch the list of readers / non-readers for a particular email campaign. * **clickers & nonClickers** - emailCampaignId is mandatory. Fetch the list of clickers / non-clickers for a particular email campaign. * **unsubscribed** - emailCampaignId is mandatory. Fetch the list of all unsubscribed (blacklisted via any means) contacts for a particular email campaign. * **hardBounces & softBounces** - emailCampaignId is optional. Fetch the list of hard bounces / soft bounces for a particular / all email campaign(s).\n',
              })
              .exactOptional(),
            actionForSmsCampaigns: z
              .enum(['hardBounces', 'softBounces', 'unsubscribed'])
              .meta({
                description:
                  '**Mandatory if neither actionForContacts nor actionForEmailCampaigns is passed.** This will export the contacts on the basis of provided action applied on sms campaigns. * **unsubscribed** - Fetch the list of all unsubscribed (blacklisted via any means) contacts for all / particular sms campaigns. * **hardBounces & softBounces** - Fetch the list of hard bounces / soft bounces for all / particular sms campaigns.\n',
              })
              .exactOptional(),
            createdSince: z.iso
              .datetime({ offset: true })
              .meta({
                description:
                  'Considered only if **actionForContacts** is passed, ignored otherwise. Exports only the contacts created after the given date-time. The value must be a full RFC 3339 date-time: a date-only value such as `2026-10-01` is rejected, and so is a value without a timezone, so pass either the `Z` suffix or an explicit `+HH:MM` offset.\n',
                examples: ['2026-10-01T00:00:00.000Z'],
              })
              .exactOptional(),
            emailCampaignId: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64())
              .meta({
                description:
                  'Considered only if **actionForEmailCampaigns** is passed, ignored otherwise. **Mandatory if action is one of the following - openers, nonOpeners, clickers, nonClickers, unsubscribed.** The id of the email campaign for which the corresponding action shall be applied in the filter.\n',
                examples: [12],
              })
              .exactOptional(),
            listId: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64())
              .meta({
                description:
                  'ID of the list. Considered only if **actionForContacts** is passed. At least one of listId, segmentId, modifiedSince or createdSince must be provided; listId and segmentId cannot be used together.\n',
                examples: [2],
              })
              .exactOptional(),
            modifiedSince: z.iso
              .datetime({ offset: true })
              .meta({
                description:
                  "Considered only if **actionForContacts** is passed, ignored otherwise. Exports only the contacts modified after the given date-time. The value must be a full RFC 3339 date-time: a date-only value such as `2026-10-01` is rejected, and so is a value without a timezone, so pass either the `Z` suffix or an explicit `+HH:MM` offset. Note that a contact's modification date changes on any update, not only on a subscription change.\n",
                examples: ['2026-10-01T00:00:00.000Z'],
              })
              .exactOptional(),
            segmentId: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64())
              .meta({
                description:
                  'ID of the segment. Considered only if **actionForContacts** is passed. At least one of listId, segmentId, modifiedSince or createdSince must be provided; listId and segmentId cannot be used together.\n',
                examples: [2],
              })
              .exactOptional(),
            smsCampaignId: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64())
              .meta({
                description:
                  'Considered only if **actionForSmsCampaigns** is passed, ignored otherwise. The id of sms campaign for which the corresponding action shall be applied in the filter.\n',
                examples: [12],
              })
              .exactOptional(),
          })
          .meta({ description: 'Set the filter for the contacts to be exported.\n' }),
        disableNotification: z
          .boolean()
          .default(false)
          .meta({
            description:
              'To avoid generating the email notification upon contact export, pass **true**',
            examples: [false],
          })
          .exactOptional(),
        exportAttributes: z
          .array(z.string().meta({ examples: ['NAME'] }))
          .meta({
            description:
              "List of all the attributes that you want to export. **These attributes must be present in your contact database. It is required if exportMandatoryAttributes is set false. ** For example: **['fname', 'lname', 'email']**\n",
          })
          .exactOptional(),
        exportMandatoryAttributes: z
          .boolean()
          .default(true)
          .meta({
            description: 'To export mandatory attributes like EMAIL, ADDED_TIME, MODIFIED_TIME',
            examples: [false],
          })
          .exactOptional(),
        exportMetadata: z
          .array(z.string().meta({ examples: ['_listIds'] }))
          .meta({
            description: 'Export metadata of contacts such as _listIds, ADDED_TIME, MODIFIED_TIME.',
          })
          .exactOptional(),
        exportDateInUTC: z
          .boolean()
          .default(false)
          .meta({
            description:
              'Specifies whether the date fields createdAt, modifiedAt in the exported data should be returned in UTC format.',
            examples: [true],
          })
          .exactOptional(),
        exportSubscriptionStatus: z
          .array(z.string().meta({ examples: ['email_marketing'] }))
          .meta({
            description:
              'Export subscription status of contacts for email & sms marketting. Pass email_marketing to obtain the marketing email subscription status & sms_marketing to retrieve the marketing SMS status of the contact.',
          })
          .exactOptional(),
        notifyUrl: z
          .url()
          .meta({
            description:
              'Webhook that will be called once the export process is finished. For reference, https://help.brevo.com/hc/en-us/articles/360007666479',
            examples: ['http://requestb.in/173lyyx1'],
          })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        processId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'Id of the process created', examples: [78] }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getContactsFolders: t.procedure
    .input(
      z.object({
        limit: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(0n).max(50n))
          .default(10n)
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
          .meta({ description: 'Number of folders available in your account', examples: [10] })
          .exactOptional(),
        folders: z.array(GetFolderSchema).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postContactsFolders: t.procedure
    .input(CreateUpdateFolderSchema)
    .output(
      z.object({
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'ID of the object created', examples: [5] }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getContactsFoldersFolderId: t.procedure
    .input(
      z.object({
        folderId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(GetFolderSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putContactsFoldersFolderId: t.procedure
    .input(
      z.object({
        folderId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        name: z
          .string()
          .meta({ description: 'Name of the folder', examples: ['Wordpress Contacts'] })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteContactsFoldersFolderId: t.procedure
    .input(
      z.object({
        folderId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getContactsFoldersFolderIdLists: t.procedure
    .input(
      z.object({
        folderId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        limit: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(0n).max(50n))
          .default(10n)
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
          .meta({ description: 'Number of lists in the folder', examples: [6] })
          .exactOptional(),
        lists: z.array(GetListSchema).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postContactsImport: t.procedure
    .input(
      z.object({
        disableNotification: z
          .boolean()
          .default(false)
          .meta({ description: 'To disable email notification', examples: [false] })
          .exactOptional(),
        emailBlacklist: z
          .boolean()
          .default(false)
          .meta({ description: 'To blacklist all the contacts for email', examples: [false] })
          .exactOptional(),
        emptyContactsAttributes: z
          .boolean()
          .default(false)
          .meta({
            description:
              'To facilitate the choice to erase any attribute of the existing contacts with empty value. emptyContactsAttributes = true means the empty fields in your import will erase any attribute that currently contain data in Brevo, & emptyContactsAttributes = false means the empty fields will not affect your existing data ( **only available if `updateExistingContacts` set to true **)\n',
            examples: [true],
          })
          .exactOptional(),
        fileBody: z
          .string()
          .meta({
            description:
              '**Mandatory if fileUrl and jsonBody is not defined.** CSV content to be imported. Use semicolon to separate multiple attributes. **Maximum allowed file body size is 10MB** . However we recommend a safe limit of around 8 MB to avoid the issues caused due to increase of file body size while parsing. Please use fileUrl instead to import bigger files.\n',
            examples: [
              'NAME;SURNAME;EMAIL\nSmith;John;john.smith@example.com\nRoger;Ellie;ellie36@example.com',
            ],
          })
          .exactOptional(),
        fileUrl: z
          .url()
          .meta({
            description:
              '**Mandatory if fileBody and jsonBody is not defined.** URL of the file to be imported (**no local file**). Possible file formats: #### .txt, .csv, .json\n',
            examples: ['https://importfile.domain.com'],
          })
          .exactOptional(),
        jsonBody: z
          .array(
            z
              .object({
                attributes: z
                  .any()
                  .meta({ description: 'List of attributes to be imported' })
                  .exactOptional(),
                email: z.string().exactOptional(),
              })
              .meta({
                examples: [
                  {
                    attributes: {
                      BIRTHDAY: '11/02/1989',
                      COUNTRY: 'DE',
                      FNAME: 'Dicky',
                      LANDLINE_NUMBER: '33689965433',
                      LNAME: 'Noemi',
                      PREFERED_COLOR: 'BLACK',
                      SMS: '33689965433',
                      WHATSAPP: '33689965433',
                    },
                    email: 'ndicky0@ocn.ne.jp',
                  },
                ],
              }),
          )
          .meta({
            description:
              '**Mandatory if fileUrl and fileBody is not defined.** JSON content to be imported. **Maximum allowed json body size is 10MB** . However we recommend a safe limit of around 8 MB to avoid the issues caused due to increase of json body size while parsing. Please use fileUrl instead to import bigger files.\n',
          })
          .exactOptional(),
        listIds: z
          .array(
            z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64())
              .meta({
                description: 'List Id in which the contacts shall be imported',
                examples: [76],
              }),
          )
          .meta({
            description:
              '**Mandatory if newList is not defined.** Ids of the lists in which the contacts shall be imported. For example, **[2, 4, 7]**.\n',
          })
          .exactOptional(),
        consentGroupIds: z
          .array(
            z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64())
              .meta({ description: 'Consent group Id', examples: [1] }),
          )
          .meta({
            description:
              '**Optional.** Ids of the consent groups to which all imported contacts will be added. Requires consent groups to be enabled for the organisation. For example, **[1, 3]**.\n',
          })
          .exactOptional(),
        newList: z
          .object({
            folderId: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64())
              .meta({
                description:
                  'Id of the folder where this new list shall be created. **Mandatory if listName is not empty**\n',
                examples: [2],
              })
              .exactOptional(),
            listName: z
              .string()
              .meta({
                description:
                  'List with listName will be created first and users will be imported in it. **Mandatory if listIds is empty**.\n',
                examples: ['ContactImport - 2017-05'],
              })
              .exactOptional(),
          })
          .meta({
            description:
              'To create a new list and import the contacts into it, pass the listName and an optional folderId.',
          })
          .exactOptional(),
        notifyUrl: z
          .url()
          .meta({
            description:
              'URL that will be called once the import process is finished. For reference, https://help.brevo.com/hc/en-us/articles/360007666479',
            examples: ['http://requestb.in/173lyyx1'],
          })
          .exactOptional(),
        smsBlacklist: z
          .boolean()
          .default(false)
          .meta({ description: 'To blacklist all the contacts for sms', examples: [false] })
          .exactOptional(),
        updateExistingContacts: z
          .boolean()
          .default(true)
          .meta({
            description: 'To facilitate the choice to update the existing contacts',
            examples: [true],
          })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        processId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'Id of the process created', examples: [78] }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getContactsLists: t.procedure
    .input(
      z.object({
        limit: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(0n).max(50n))
          .default(10n)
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
          .meta({ description: 'Number of lists in your account', examples: [150] })
          .exactOptional(),
        lists: z
          .array(
            z.intersection(
              GetListSchema,
              z.object({
                folderId: z
                  .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                  .transform((val) => BigInt(val))
                  .pipe(z.int64())
                  .meta({ description: 'ID of the folder', examples: [2] }),
              }),
            ),
          )
          .meta({ description: 'Listing of all the lists available in your account' })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postContactsLists: t.procedure
    .input(
      z.object({
        folderId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description: 'Id of the parent folder in which this list is to be created',
            examples: [2],
          }),
        name: z
          .string()
          .meta({ description: 'Name of the list', examples: ['Magento Customer - ES'] }),
      }),
    )
    .output(
      z.object({
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'ID of the object created', examples: [5] }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getContactsListsListId: t.procedure
    .input(
      z.object({
        listId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        startDate: z.string().exactOptional(),
        endDate: z.string().exactOptional(),
      }),
    )
    .output(
      z.intersection(
        GetListSchema,
        z.object({
          campaignStats: z
            .array(
              z.object({
                campaignId: z
                  .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                  .transform((val) => BigInt(val))
                  .pipe(z.int64())
                  .meta({ description: 'ID of the campaign', examples: [143] }),
                stats: GetCampaignStatsSchema,
              }),
            )
            .exactOptional(),
          createdAt: z
            .string()
            .meta({
              description: 'Creation UTC date-time of the list (YYYY-MM-DDTHH:mm:ss.SSSZ)',
              examples: ['2017-03-13T17:05:09Z'],
            }),
          dynamicList: z
            .boolean()
            .meta({
              description:
                'Status telling if the list is dynamic or not (true=dynamic, false=not dynamic)',
              examples: [false],
            })
            .exactOptional(),
          folderId: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({ description: 'ID of the folder', examples: [2] }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putContactsListsListId: t.procedure
    .input(
      z.object({
        listId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        folderId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              'Id of the folder in which the list is to be moved. Either of the two parameters (name, folderId) can be updated at a time.',
            examples: [2],
          })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description:
              'Name of the list. Either of the two parameters (name, folderId) can be updated at a time.',
            examples: ['Magento Customer - ES'],
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteContactsListsListId: t.procedure
    .input(
      z.object({
        listId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getContactsListsListIdContacts: t.procedure
    .input(
      z.object({
        listId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        modifiedSince: z.string().exactOptional(),
        limit: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(1n).max(500n))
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
    .output(GetContactsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postContactsListsListIdContactsAdd: t.procedure
    .input(
      z.object({
        listId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        body: z.xor([
          z.object({
            emails: z
              .array(
                z
                  .email()
                  .meta({
                    description: 'Email to add to a list',
                    examples: ['john.smith@contact.com'],
                  }),
              )
              .min(1)
              .max(150)
              .meta({
                description:
                  'Emails to add to a list. You can pass a **maximum of 150 emails** for addition in one request. **_If you need to add the emails in bulk, please prefer /contacts/import api._**\n',
              })
              .exactOptional(),
          }),
          z.object({
            ids: z
              .array(
                z
                  .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                  .transform((val) => BigInt(val))
                  .pipe(z.int64())
                  .meta({ description: 'ID to add to a list', examples: [10] }),
              )
              .min(1)
              .max(150)
              .meta({
                description:
                  'IDs to add to a list. You can pass a **maximum of 150 IDs** for addition in one request. **_If you need to add the emails in bulk, please prefer /contacts/import api._**\n',
              })
              .exactOptional(),
          }),
          z.object({
            extIds: z
              .array(
                z.string().meta({ description: 'EXT_ID to add to a list', examples: ['ext132'] }),
              )
              .min(1)
              .max(150)
              .meta({
                description:
                  'EXT_ID attributes to add to a list. You can pass a **maximum of 150 EXT_ID attributes** for addition in one request. **_If you need to add the emails in bulk, please prefer /contacts/import api._**\n',
              })
              .exactOptional(),
          }),
        ]),
      }),
    )
    .output(PostContactInfoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postContactsListsListIdContactsRemove: t.procedure
    .input(
      z.object({
        listId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        body: z.xor([
          z.object({
            emails: z
              .array(
                z
                  .email()
                  .meta({
                    description: 'Email to remove from a list',
                    examples: ['john.smith@contact.com'],
                  }),
              )
              .min(1)
              .max(150)
              .meta({
                description:
                  "**Required if 'all' is false and 'ids', 'extIds' are empty.** Emails to remove from a list. You can pass a **maximum of 150 emails** for removal in one request.\n",
              })
              .exactOptional(),
          }),
          z.object({
            ids: z
              .array(
                z
                  .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                  .transform((val) => BigInt(val))
                  .pipe(z.int64())
                  .meta({ description: 'ID to remove from a list', examples: [10] }),
              )
              .min(1)
              .max(150)
              .meta({
                description:
                  "**Required if 'all' is false and 'emails', 'extIds' are empty.** IDs to remove from a list. You can pass a **maximum of 150 IDs** for removal in one request.\n",
              })
              .exactOptional(),
          }),
          z.object({
            all: z
              .boolean()
              .meta({
                description:
                  "**Required if 'emails', 'extIds' and 'ids' are empty.** Remove all existing contacts from a list. A process will be created in this scenario. You can fetch the process details to know about the progress\n",
                examples: [true],
              })
              .exactOptional(),
          }),
          z.object({
            extIds: z
              .array(
                z
                  .string()
                  .meta({ description: 'EXT_ID to remove from a list', examples: ['ext132'] }),
              )
              .min(1)
              .max(150)
              .meta({
                description:
                  "**Required if 'all' is false, 'ids' and 'emails' are empty.** EXT_ID attributes to remove from a list. You can pass a **maximum of 150 EXT_ID attributes** for removal in one request.\n",
              })
              .exactOptional(),
          }),
        ]),
      }),
    )
    .output(PostContactInfoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getContactsSegments: t.procedure
    .input(
      z.object({
        limit: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(0n).max(50n))
          .default(10n)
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
          .meta({ description: 'Number of Segments in your account', examples: [10] })
          .exactOptional(),
        segments: z
          .array(
            z.object({
              categoryName: z
                .string()
                .meta({ description: 'Name of the Segment Category', examples: ['New Category'] }),
              id: z
                .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                .transform((val) => BigInt(val))
                .pipe(z.int64())
                .meta({ description: 'ID of the segment', examples: [23] }),
              segmentName: z
                .string()
                .meta({ description: 'Name of the Segment', examples: ['My Segment'] }),
              updatedAt: z
                .string()
                .meta({
                  description:
                    'Last update UTC date-time of the segment (YYYY-MM-DDTHH:mm:ss.SSSZ)',
                  examples: ['2017-03-13T17:05:09Z'],
                })
                .exactOptional(),
            }),
          )
          .meta({ description: 'Listing of all the segments available in your account' })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getContactsConsentGroups: t.procedure
    .input(
      z.object({
        limit: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(0n).max(50n))
          .default(10n)
          .exactOptional(),
        offset: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(0n))
          .default(0n)
          .exactOptional(),
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        name: z.string().exactOptional(),
        signupMode: z.enum(['manual', 'automatic']).exactOptional(),
      }),
    )
    .output(ConsentGroupsListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postContactsConsentGroups: t.procedure
    .input(CreateConsentGroupRequestSchema)
    .output(ConsentGroupSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getContactsConsentGroupsId: t.procedure
    .input(
      z.object({
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(ConsentGroupSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putContactsConsentGroupsId: t.procedure
    .input(
      z.object({
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        name: z
          .string()
          .meta({ description: 'New name for the consent group (max 255 characters)' })
          .exactOptional(),
        description: z
          .string()
          .meta({ description: 'New description (max 500 characters)' })
          .exactOptional(),
        signupMode: z
          .enum(['manual', 'automatic'])
          .meta({ description: 'New signup mode' })
          .exactOptional(),
      }),
    )
    .output(ConsentGroupSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteContactsConsentGroupsId: t.procedure
    .input(
      z.object({
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getContactsIdentifier: t.procedure
    .input(
      z.object({
        identifier: z.xor([z.string(), z.int()]),
        identifierType: z
          .enum([
            'email_id',
            'phone_id',
            'contact_id',
            'ext_id',
            'whatsapp_id',
            'landline_number_id',
          ])
          .exactOptional(),
        startDate: z.string().exactOptional(),
        endDate: z.string().exactOptional(),
      }),
    )
    .output(
      z.intersection(
        GetContactDetailsSchema,
        z.object({
          statistics: z
            .object({
              clicked: z
                .array(
                  z.object({
                    campaignId: z
                      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                      .transform((val) => BigInt(val))
                      .pipe(z.int64())
                      .meta({
                        description: 'ID of the campaign which generated the event',
                        examples: [3],
                      }),
                    links: z
                      .array(
                        z.object({
                          count: z
                            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                            .transform((val) => BigInt(val))
                            .pipe(z.int64())
                            .meta({
                              description: 'Number of clicks on this link for the campaign',
                              examples: [1],
                            }),
                          eventTime: z
                            .string()
                            .meta({
                              description: 'UTC date-time of the event',
                              examples: ['2017-03-12T20:15:13Z'],
                            }),
                          ip: z
                            .string()
                            .meta({
                              description: 'IP from which the user has clicked on the link',
                              examples: ['165.87.3.15'],
                            }),
                          url: z
                            .string()
                            .meta({
                              description: 'URL of the clicked link',
                              examples: ['www.myshop.com'],
                            }),
                        }),
                      )
                      .meta({ description: 'Listing of the clicked links for the campaign' }),
                  }),
                )
                .meta({ description: 'Listing of the clicks generated by the contact' })
                .exactOptional(),
              complaints: z
                .array(
                  z.object({
                    campaignId: z
                      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                      .transform((val) => BigInt(val))
                      .pipe(z.int64())
                      .meta({
                        description: 'ID of the campaign which generated the event',
                        examples: [3],
                      }),
                    eventTime: z
                      .string()
                      .meta({
                        description: 'UTC date-time of the event',
                        examples: ['2017-03-12T20:15:13Z'],
                      }),
                  }),
                )
                .meta({ description: 'Listing of the complaints generated by the contact' })
                .exactOptional(),
              delivered: z
                .array(
                  z.object({
                    campaignId: z
                      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                      .transform((val) => BigInt(val))
                      .pipe(z.int64())
                      .meta({
                        description: 'ID of the campaign which generated the event',
                        examples: [3],
                      }),
                    eventTime: z
                      .string()
                      .meta({
                        description: 'UTC date-time of the event',
                        examples: ['2017-03-12T20:15:13Z'],
                      }),
                  }),
                )
                .meta({ description: 'Listing of the delivered campaign for the contact' })
                .exactOptional(),
              hardBounces: z
                .array(
                  z.object({
                    campaignId: z
                      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                      .transform((val) => BigInt(val))
                      .pipe(z.int64())
                      .meta({
                        description: 'ID of the campaign which generated the event',
                        examples: [3],
                      }),
                    eventTime: z
                      .string()
                      .meta({
                        description: 'UTC date-time of the event',
                        examples: ['2017-03-12T20:15:13Z'],
                      }),
                  }),
                )
                .meta({ description: 'Listing of the hard bounces generated by the contact' })
                .exactOptional(),
              messagesSent: z
                .array(
                  z.object({
                    campaignId: z
                      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                      .transform((val) => BigInt(val))
                      .pipe(z.int64())
                      .meta({
                        description: 'ID of the campaign which generated the event',
                        examples: [3],
                      }),
                    eventTime: z
                      .string()
                      .meta({
                        description: 'UTC date-time of the event',
                        examples: ['2017-03-12T20:15:13Z'],
                      }),
                  }),
                )
                .meta({ description: 'Listing of the sent campaign for the contact' })
                .exactOptional(),
              opened: z
                .array(
                  z.object({
                    campaignId: z
                      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                      .transform((val) => BigInt(val))
                      .pipe(z.int64())
                      .meta({
                        description: 'ID of the campaign which generated the event',
                        examples: [3],
                      }),
                    count: z
                      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                      .transform((val) => BigInt(val))
                      .pipe(z.int64())
                      .meta({ description: 'Number of openings for the campaign', examples: [1] }),
                    eventTime: z
                      .string()
                      .meta({
                        description: 'UTC date-time of the event',
                        examples: ['2017-03-12T20:15:13Z'],
                      }),
                    ip: z
                      .string()
                      .meta({
                        description: 'IP from which the user has opened the email',
                        examples: ['165.87.3.15'],
                      }),
                  }),
                )
                .meta({ description: 'Listing of the openings generated by the contact' })
                .exactOptional(),
              softBounces: z
                .array(
                  z.object({
                    campaignId: z
                      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                      .transform((val) => BigInt(val))
                      .pipe(z.int64())
                      .meta({
                        description: 'ID of the campaign which generated the event',
                        examples: [3],
                      }),
                    eventTime: z
                      .string()
                      .meta({
                        description: 'UTC date-time of the event',
                        examples: ['2017-03-12T20:15:13Z'],
                      }),
                  }),
                )
                .meta({ description: 'Listing of the soft bounces generated by the contact' })
                .exactOptional(),
              transacAttributes: z
                .array(z.object({}))
                .meta({ description: 'Listing of the transactional attributes for the contact' })
                .exactOptional(),
              unsubscriptions: z
                .object({
                  adminUnsubscription: z
                    .array(
                      z.object({
                        eventTime: z
                          .string()
                          .meta({
                            description: 'UTC date-time of the event',
                            examples: ['2017-03-12T20:15:13Z'],
                          }),
                        ip: z
                          .string()
                          .meta({
                            description: 'IP from which the user has been unsubscribed',
                            examples: ['165.87.3.15'],
                          })
                          .exactOptional(),
                      }),
                    )
                    .meta({ description: 'Contact has been unsubscribed from the administrator' }),
                  userUnsubscription: z
                    .array(
                      z.object({
                        campaignId: z
                          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                          .transform((val) => BigInt(val))
                          .pipe(z.int64())
                          .meta({
                            description: 'ID of the campaign which generated the event',
                            examples: [3],
                          }),
                        eventTime: z
                          .string()
                          .meta({
                            description: 'UTC date-time of the event',
                            examples: ['2017-03-12T20:15:13Z'],
                          }),
                        ip: z
                          .string()
                          .meta({
                            description: 'IP from which the user has unsubscribed',
                            examples: ['165.87.3.15'],
                          })
                          .exactOptional(),
                      }),
                    )
                    .meta({
                      description: 'Contact unsubscribe via unsubscription link in a campaign',
                    }),
                })
                .meta({ description: 'Listing of the unsubscription for the contact' })
                .exactOptional(),
            })
            .meta({ description: 'Campaign statistics of the contact' }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putContactsIdentifier: t.procedure
    .input(
      z.object({
        identifier: z.xor([z.string(), z.int()]),
        identifierType: z
          .enum([
            'email_id',
            'contact_id',
            'ext_id',
            'phone_id',
            'whatsapp_id',
            'landline_number_id',
          ])
          .exactOptional(),
        attributes: z
          .record(z.string(), z.xor([z.number(), z.string(), z.boolean(), z.array(z.string())]))
          .meta({
            description:
              'Pass the set of attributes to be updated. **These attributes must be present in your account**. To update existing email address of a contact with the new one please pass EMAIL in attributes. For example, **{ "EMAIL":"newemail@domain.com", "FNAME":"Ellie", "LNAME":"Roger", "COUNTRIES":["India","China"]}**. The attribute\'s parameter should be passed in capital letter while updating a contact. Values that don\'t match the attribute type (e.g. text or string in a date attribute) will be ignored .Keep in mind transactional attributes can be updated the same way as normal attributes. Mobile Number in **SMS** field should be passed with proper country code. For example: **{"SMS":"+91xxxxxxxxxx"} or {"SMS":"0091xxxxxxxxxx"}**\n',
            examples: [
              {
                COUNTRIES: ['India', 'China'],
                EMAIL: 'newemail@domain.com',
                FNAME: 'Ellie',
                LNAME: 'Roger',
              },
            ],
          })
          .exactOptional(),
        emailBlacklisted: z
          .boolean()
          .meta({
            description:
              'Set/unset this field to blacklist/allow the contact for emails (emailBlacklisted = true)',
            examples: [false],
          })
          .exactOptional(),
        ext_id: z
          .string()
          .meta({
            description: 'Pass your own Id to update ext_id of a contact.',
            examples: ['updateExternalId'],
          })
          .exactOptional(),
        listIds: z
          .array(
            z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64())
              .meta({ description: 'Id of the list to add the contact to', examples: [65] }),
          )
          .meta({ description: 'Ids of the lists to add the contact to' })
          .exactOptional(),
        smsBlacklisted: z
          .boolean()
          .meta({
            description:
              'Set/unset this field to blacklist/allow the contact for SMS (smsBlacklisted = true)',
            examples: [true],
          })
          .exactOptional(),
        smtpBlacklistSender: z
          .array(z.email())
          .meta({
            description:
              'transactional email forbidden sender for contact. Use only for email Contact',
          })
          .exactOptional(),
        unlinkListIds: z
          .array(
            z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64())
              .meta({ description: 'Id of the list to remove the contact from', examples: [36] }),
          )
          .meta({ description: 'Ids of the lists to remove the contact from' })
          .exactOptional(),
        forceMerge: z
          .boolean()
          .default(false)
          .meta({
            description:
              'When true, if the contact being updated shares an identifier (email, SMS, ext_id, whatsapp, landline) with an existing contact, the two contacts are force-merged. The contact with the most recent `last_modified` timestamp is retained; the other is deleted. When false (default), a 4xx error is returned on identifier conflict.',
            examples: [true],
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteContactsIdentifier: t.procedure
    .input(
      z.object({
        identifier: z.xor([z.string(), z.int()]),
        identifierType: z
          .enum([
            'email_id',
            'contact_id',
            'ext_id',
            'phone_id',
            'whatsapp_id',
            'landline_number_id',
          ])
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getContactsIdentifierCampaignStats: t.procedure
    .input(
      z.object({
        identifier: z.xor([z.string(), z.int()]),
        startDate: z.string().exactOptional(),
        endDate: z.string().exactOptional(),
      }),
    )
    .output(
      z
        .object({
          clicked: z
            .array(
              z.object({
                campaignId: z
                  .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                  .transform((val) => BigInt(val))
                  .pipe(z.int64())
                  .meta({
                    description: 'ID of the campaign which generated the event',
                    examples: [3],
                  }),
                links: z.array(
                  z.object({
                    count: z
                      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                      .transform((val) => BigInt(val))
                      .pipe(z.int64())
                      .meta({
                        description: 'Number of clicks on this link for the campaign',
                        examples: [1],
                      }),
                    eventTime: z
                      .string()
                      .meta({
                        description: 'UTC date-time of the event',
                        examples: ['2017-03-12T20:15:13Z'],
                      }),
                    ip: z
                      .string()
                      .meta({
                        description: 'IP from which the user has clicked on the link',
                        examples: ['165.87.3.15'],
                      }),
                    url: z
                      .string()
                      .meta({
                        description: 'URL of the clicked link',
                        examples: ['www.myshop.com'],
                      }),
                  }),
                ),
              }),
            )
            .exactOptional(),
          complaints: z
            .array(
              z.object({
                campaignId: z
                  .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                  .transform((val) => BigInt(val))
                  .pipe(z.int64())
                  .meta({
                    description: 'ID of the campaign which generated the event',
                    examples: [3],
                  }),
                eventTime: z
                  .string()
                  .meta({
                    description: 'UTC date-time of the event',
                    examples: ['2017-03-12T20:15:13Z'],
                  }),
              }),
            )
            .exactOptional(),
          delivered: z
            .array(
              z.object({
                campaignId: z
                  .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                  .transform((val) => BigInt(val))
                  .pipe(z.int64())
                  .meta({
                    description: 'ID of the campaign which generated the event',
                    examples: [3],
                  }),
                eventTime: z
                  .string()
                  .meta({
                    description: 'UTC date-time of the event',
                    examples: ['2017-03-12T20:15:13Z'],
                  }),
              }),
            )
            .exactOptional(),
          hardBounces: z
            .array(
              z.object({
                campaignId: z
                  .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                  .transform((val) => BigInt(val))
                  .pipe(z.int64())
                  .meta({
                    description: 'ID of the campaign which generated the event',
                    examples: [3],
                  }),
                eventTime: z
                  .string()
                  .meta({
                    description: 'UTC date-time of the event',
                    examples: ['2017-03-12T20:15:13Z'],
                  }),
              }),
            )
            .exactOptional(),
          messagesSent: z
            .array(
              z.object({
                campaignId: z
                  .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                  .transform((val) => BigInt(val))
                  .pipe(z.int64())
                  .meta({
                    description: 'ID of the campaign which generated the event',
                    examples: [3],
                  }),
                eventTime: z
                  .string()
                  .meta({
                    description: 'UTC date-time of the event',
                    examples: ['2017-03-12T20:15:13Z'],
                  }),
              }),
            )
            .exactOptional(),
          opened: z
            .array(
              z.object({
                campaignId: z
                  .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                  .transform((val) => BigInt(val))
                  .pipe(z.int64())
                  .meta({
                    description: 'ID of the campaign which generated the event',
                    examples: [3],
                  }),
                count: z
                  .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                  .transform((val) => BigInt(val))
                  .pipe(z.int64())
                  .meta({ description: 'Number of openings of the campaign', examples: [3] }),
                eventTime: z
                  .string()
                  .meta({
                    description: 'UTC date-time of the event',
                    examples: ['2017-03-12T20:15:13Z'],
                  }),
                ip: z
                  .string()
                  .meta({
                    description: 'IP from which the user has opened the campaign',
                    examples: ['165.87.3.15'],
                  }),
              }),
            )
            .exactOptional(),
          softBounces: z
            .array(
              z.object({
                campaignId: z
                  .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                  .transform((val) => BigInt(val))
                  .pipe(z.int64())
                  .meta({
                    description: 'ID of the campaign which generated the event',
                    examples: [3],
                  }),
                eventTime: z
                  .string()
                  .meta({
                    description: 'UTC date-time of the event',
                    examples: ['2017-03-12T20:15:13Z'],
                  }),
              }),
            )
            .exactOptional(),
          transacAttributes: z
            .array(
              z.object({
                orderDate: z.iso
                  .date()
                  .meta({ description: 'Date of the order', examples: ['2017-03-12'] }),
                orderId: z
                  .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                  .transform((val) => BigInt(val))
                  .pipe(z.int64())
                  .meta({ description: 'ID of the order', examples: [248] }),
                orderPrice: z
                  .float32()
                  .meta({ description: 'Price of the order', examples: [24.99] }),
              }),
            )
            .exactOptional(),
          unsubscriptions: z
            .object({
              adminUnsubscription: z
                .array(
                  z.object({
                    eventTime: z
                      .string()
                      .meta({
                        description: 'UTC date-time of the event',
                        examples: ['2017-03-12T20:15:13Z'],
                      }),
                    ip: z
                      .string()
                      .meta({
                        description: 'IP from which the user has been unsubscribed',
                        examples: ['165.87.3.15'],
                      })
                      .exactOptional(),
                  }),
                )
                .meta({ description: 'Contact has been unsubscribed from the administrator' }),
              userUnsubscription: z
                .array(
                  z.object({
                    campaignId: z
                      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                      .transform((val) => BigInt(val))
                      .pipe(z.int64())
                      .meta({
                        description: 'ID of the campaign which generated the event',
                        examples: [3],
                      }),
                    eventTime: z
                      .string()
                      .meta({
                        description: 'UTC date-time of the event',
                        examples: ['2017-03-12T20:15:13Z'],
                      }),
                    ip: z
                      .string()
                      .meta({
                        description: 'IP from which the user has unsubscribed',
                        examples: ['165.87.3.15'],
                      })
                      .exactOptional(),
                  }),
                )
                .meta({
                  description: 'Contact has unsubscribed via the unsubscription link in the email',
                }),
            })
            .exactOptional(),
        })
        .meta({ description: 'Campaign Statistics for the contact' }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
