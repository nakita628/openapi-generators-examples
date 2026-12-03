import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
            v.minValue(1n),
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
        modifiedSince: v.optional(v.string()),
        createdSince: v.optional(v.string()),
        sort: v.optional(v.picklist(['asc', 'desc']), 'desc'),
        ids: v.optional(
          v.pipe(
            v.array(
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
            v.maxLength(20),
          ),
        ),
        segmentId: v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(1n),
          ),
        ),
        listIds: v.optional(
          v.array(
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
        ),
        filter: v.optional(v.string()),
      }),
    )
    .output(GetContactsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postContacts: t.procedure
    .input(
      v.object({
        attributes: v.optional(
          v.pipe(
            v.record(
              v.string(),
              v.union([v.number(), v.string(), v.boolean(), v.array(v.string())]),
            ),
            v.description(
              'Pass the set of attributes and their values. The attribute\'s parameter should be passed in capital letter while creating a contact. Values that don\'t match the attribute type (e.g. text or string in a date attribute) will be ignored. **These attributes must be present in your Brevo account**. For eg: **{"FNAME":"Elly", "LNAME":"Roger", "COUNTRIES": ["India","China"]}**\n',
            ),
            v.metadata({
              examples: [{ COUNTRIES: ['India', 'China'], FNAME: 'Elly', LNAME: 'Roger' }],
            }),
          ),
        ),
        email: v.optional(
          v.pipe(
            v.pipe(v.string(), v.email()),
            v.description(
              'Email address of the user. **Mandatory if "ext_id"  & "SMS" field is not passed.**\n',
            ),
            v.metadata({ examples: ['elly@example.com'] }),
          ),
        ),
        emailBlacklisted: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Set this field to blacklist the contact for emails (emailBlacklisted = true)',
            ),
            v.metadata({ examples: [false] }),
          ),
        ),
        ext_id: v.optional(
          v.pipe(
            v.string(),
            v.description('Pass your own Id to create a contact.'),
            v.metadata({ examples: ['externalId'] }),
          ),
        ),
        listIds: v.optional(
          v.pipe(
            v.array(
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
                v.description('Id of the list to add the contact to'),
                v.metadata({ examples: [36] }),
              ),
            ),
            v.description('Ids of the lists to add the contact to'),
          ),
        ),
        smsBlacklisted: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Set this field to blacklist the contact for SMS (smsBlacklisted = true)',
            ),
            v.metadata({ examples: [false] }),
          ),
        ),
        smtpBlacklistSender: v.optional(
          v.pipe(
            v.array(v.pipe(v.string(), v.email())),
            v.description(
              'transactional email forbidden sender for contact. Use only for email Contact ( only available if updateEnabled = true )',
            ),
          ),
        ),
        updateEnabled: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'Facilitate to update the existing contact in the same request (updateEnabled = true)',
          ),
          v.metadata({ examples: [false] }),
        ),
        forceMerge: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'When true, if the contact being created shares an identifier (email, SMS, ext_id, whatsapp, landline) with an existing contact, the two contacts are force-merged. The contact with the most recent `last_modified` timestamp is retained; the other is deleted. When false (default), a 4xx error is returned on identifier conflict.',
          ),
          v.metadata({ examples: [true] }),
        ),
        getId: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'When true, the response returns the `id` of the surviving contact after merge.',
          ),
          v.metadata({ examples: [true] }),
        ),
      }),
    )
    .output(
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
            v.description('ID of the contact when a new contact is created'),
            v.metadata({ examples: [122] }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getContactsAttributes: t.procedure
    .output(
      v.object({
        attributes: v.pipe(
          v.array(
            v.object({
              calculatedValue: v.optional(
                v.pipe(
                  v.string(),
                  v.description('Calculated value formula'),
                  v.metadata({ examples: ['COUNT[ORDER_ID,ORDER_DATE,==,NOW(-1)]'] }),
                ),
              ),
              category: v.pipe(
                v.picklist(['normal', 'transactional', 'category', 'calculated', 'global']),
                v.description('Category of the attribute'),
                v.metadata({ examples: ['category'] }),
              ),
              enumeration: v.optional(
                v.pipe(
                  v.array(
                    v.object({
                      label: v.pipe(
                        v.string(),
                        v.description('Label of the "category" type attribute'),
                        v.metadata({ examples: ['Women'] }),
                      ),
                      value: v.pipe(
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
                          'Numeric ID of the "category" type attribute value. Set to 0 when the raw value cannot be converted to an integer (for example non-numeric values such as "en" or "fr"). Refer to `valueStr` for the original string representation.',
                        ),
                        v.metadata({ examples: [1] }),
                      ),
                      valueStr: v.pipe(
                        v.string(),
                        v.description(
                          'String representation of the "category" type attribute value. Always contains the original value as stored. Use this field when the attribute value is non-numeric (e.g. "en", "fr") or when you need the exact string form alongside the numeric `value`.',
                        ),
                        v.metadata({ examples: ['1'] }),
                      ),
                    }),
                  ),
                  v.description('Parameter only available for "category" type attributes.'),
                ),
              ),
              multiCategoryOptions: v.optional(
                v.pipe(
                  v.array(
                    v.pipe(
                      v.string(),
                      v.description('Options of the "multiple-choice" type attribute'),
                      v.metadata({ examples: ['USA'] }),
                    ),
                  ),
                  v.description('Parameter only available for "multiple-choice" type attributes.'),
                ),
              ),
              name: v.pipe(
                v.string(),
                v.description('Name of the attribute'),
                v.metadata({ examples: ['LASTNAME'] }),
              ),
              type: v.optional(
                v.pipe(
                  v.picklist(['text', 'date', 'float', 'id', 'boolean', 'multiple-choice', 'user']),
                  v.description('Type of the attribute'),
                  v.metadata({ examples: ['text'] }),
                ),
              ),
            }),
          ),
          v.description('Listing of available contact attributes in your account'),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putContactsAttributesAttributeCategoryAttributeName: t.procedure
    .input(
      v.object({
        attributeCategory: v.picklist(['category', 'calculated', 'global', 'normal']),
        attributeName: v.string(),
        enumeration: v.optional(
          v.pipe(
            v.array(
              v.object({
                label: v.pipe(
                  v.string(),
                  v.description('Label of the value'),
                  v.metadata({ examples: ['Men'] }),
                ),
                value: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description('Id of the value'),
                  v.metadata({ examples: [1] }),
                ),
              }),
            ),
            v.description(
              'List of the values and labels that the attribute can take. **Use only if the attribute\'s category is "category"** None of the category options can exceed max 200 characters. For example, **[{"value":1, "label":"male"}, {"value":2, "label":"female"}]**\n',
            ),
          ),
        ),
        multiCategoryOptions: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'Use this option to add multiple-choice attributes options only if the attribute\'s category is "normal". **This option is specifically designed for updating multiple-choice attributes. None of the multicategory options can exceed max 200 characters.**. For example: **["USA","INDIA"]**\n',
            ),
          ),
        ),
        value: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "Value of the attribute to update. **Use only if the attribute's category is 'calculated' or 'global'**\n",
            ),
            v.metadata({ examples: ['COUNT[BLACKLISTED,BLACKLISTED,<,NOW()]'] }),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postContactsAttributesAttributeCategoryAttributeName: t.procedure
    .input(
      v.object({
        attributeCategory: v.picklist([
          'normal',
          'transactional',
          'category',
          'calculated',
          'global',
        ]),
        attributeName: v.string(),
        enumeration: v.optional(
          v.pipe(
            v.array(
              v.object({
                label: v.pipe(
                  v.string(),
                  v.description('Label of the value'),
                  v.metadata({ examples: ['Women'] }),
                ),
                value: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description('Id of the value'),
                  v.metadata({ examples: [1] }),
                ),
              }),
            ),
            v.description(
              'List of values and labels that the attribute can take. **Use only if the attribute\'s category is "category"**. None of the category options can exceed max 200 characters. For example: **[{"value":1, "label":"male"}, {"value":2, "label":"female"}]**\n',
            ),
          ),
        ),
        isRecurring: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              "Type of the attribute. **Use only if the attribute's category is 'calculated' or 'global'**\n",
            ),
            v.metadata({ examples: [true] }),
          ),
        ),
        multiCategoryOptions: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'List of options you want to add for multiple-choice attribute. **Use only if the attribute\'s category is "normal" and attribute\'s type is "multiple-choice". None of the multicategory options can exceed max 200 characters.** For example: **["USA","INDIA"]**\n',
            ),
          ),
        ),
        type: v.optional(
          v.pipe(
            v.picklist([
              'text',
              'date',
              'float',
              'boolean',
              'id',
              'category',
              'multiple-choice',
              'user',
            ]),
            v.description(
              "Type of the attribute. **Use only if the attribute's category is 'normal', 'category' or 'transactional'** Type **user and multiple-choice** is only available if the category is **normal** attribute Type **id** is only available if the category is **transactional** attribute Type **category** is only available if the category is **category** attribute\n",
            ),
            v.metadata({ examples: ['text'] }),
          ),
        ),
        value: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "Value of the attribute. **Use only if the attribute's category is 'calculated' or 'global'**\n",
            ),
            v.metadata({ examples: ['COUNT[BLACKLISTED,BLACKLISTED,<,NOW()]'] }),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteContactsAttributesAttributeCategoryAttributeName: t.procedure
    .input(
      v.object({
        attributeCategory: v.picklist([
          'normal',
          'transactional',
          'category',
          'calculated',
          'global',
        ]),
        attributeName: v.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteContactsAttributesAttributeTypeMultipleChoiceAttributeMultipleChoiceAttributeOption:
    t.procedure
      .input(
        v.object({
          attributeType: v.literal('multiple-choice'),
          multipleChoiceAttribute: v.string(),
          multipleChoiceAttributeOption: v.string(),
        }),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postContactsBatch: t.procedure
    .input(
      v.partial(
        v.object({
          contacts: v.pipe(
            v.array(
              v.partial(
                v.object({
                  attributes: v.pipe(
                    v.record(v.string(), v.any()),
                    v.description(
                      'Pass the set of attributes to be updated. **These attributes must be present in your account**. To update existing email address of a contact with the new one please pass EMAIL in attribtes. For example, **{ "EMAIL":"newemail@domain.com", "FNAME":"Ellie", "LNAME":"Roger"}**. Keep in mind transactional attributes can be updated the same way as normal attributes. Mobile Number in **SMS** field should be passed with proper country code. For example: **{"SMS":"+91xxxxxxxxxx"} or {"SMS":"0091xxxxxxxxxx"}**\n',
                    ),
                    v.metadata({
                      examples: [{ EMAIL: 'newemail@domain.com', FNAME: 'Ellie', LNAME: 'Roger' }],
                    }),
                  ),
                  email: v.pipe(
                    v.pipe(v.string(), v.email()),
                    v.description(
                      'Email address of the user to be updated (For each operation only pass one of the supported contact identifiers. Email, id or sms)',
                    ),
                    v.metadata({ examples: ['elly@example.com'] }),
                  ),
                  emailBlacklisted: v.pipe(
                    v.boolean(),
                    v.description(
                      'Set/unset this field to blacklist/allow the contact for emails (emailBlacklisted = true)',
                    ),
                    v.metadata({ examples: [false] }),
                  ),
                  ext_id: v.pipe(
                    v.string(),
                    v.description('Pass your own Id to update ext_id of a contact.'),
                    v.metadata({ examples: ['UpdateExternalId'] }),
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
                      'id of the user to be updated (For each operation only pass one of the supported contact identifiers. Email, id or sms)',
                    ),
                    v.metadata({ examples: [31] }),
                  ),
                  listIds: v.pipe(
                    v.array(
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
                        v.description('Id of the list to add the contact to'),
                        v.metadata({ examples: [65] }),
                      ),
                    ),
                    v.description('Ids of the lists to add the contact to'),
                  ),
                  sms: v.pipe(
                    v.string(),
                    v.description(
                      'SMS of the user to be updated (For each operation only pass one of the supported contact identifiers. Email, id or sms)',
                    ),
                    v.metadata({ examples: ['+91xxxxxxxxxx'] }),
                  ),
                  smsBlacklisted: v.pipe(
                    v.boolean(),
                    v.description(
                      'Set/unset this field to blacklist/allow the contact for SMS (smsBlacklisted = true)',
                    ),
                    v.metadata({ examples: [true] }),
                  ),
                  smtpBlacklistSender: v.pipe(
                    v.array(v.pipe(v.string(), v.email())),
                    v.description(
                      'transactional email forbidden sender for contact. Use only for email Contact',
                    ),
                  ),
                  unlinkListIds: v.pipe(
                    v.array(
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
                        v.description('Id of the list to remove the contact from'),
                        v.metadata({ examples: [36] }),
                      ),
                    ),
                    v.description('Ids of the lists to remove the contact from'),
                  ),
                }),
              ),
            ),
            v.description('List of contacts to be updated'),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postContactsDoubleOptinConfirmation: t.procedure
    .input(
      v.object({
        attributes: v.optional(
          v.pipe(
            v.record(
              v.string(),
              v.union([v.number(), v.string(), v.boolean(), v.array(v.string())]),
            ),
            v.description(
              "Pass the set of attributes and their values. **These attributes must be present in your Brevo account**. For eg. **{'FNAME':'Elly', 'LNAME':'Roger', 'COUNTRIES': ['India','China']}**\n",
            ),
            v.metadata({
              examples: [{ COUNTRIES: ['India', 'China'], FNAME: 'Elly', LNAME: 'Roger' }],
            }),
          ),
        ),
        contactPixelTrackingConsent: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Consent of the DOI recipient for open (pixel) and click tracking in the double opt-in confirmation email, resolved by the sender at send time. Considered only if the per-contact pixel tracking consent feature is enabled for your account. Pass `true` if this recipient has consented to open and click tracking, in which case the open pixel and tracked links identify the recipient. Pass `false` to anonymise the open and click events (counted in aggregate statistics only). If it is not passed, the recipient is treated as unknown consent status and the email is still sent (the open and click are anonymised unless your account tracks unknown-consent contacts). A value other than `true`/`false` is rejected. Ignored when the feature is not enabled for your account.\n',
            ),
            v.metadata({ examples: [true] }),
          ),
        ),
        email: v.pipe(
          v.pipe(v.string(), v.email()),
          v.description(
            'Email address where the confirmation email will be sent. This email address will be the identifier for all other contact attributes.',
          ),
          v.metadata({ examples: ['elly@example.com'] }),
        ),
        excludeListIds: v.optional(
          v.pipe(
            v.array(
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
                v.description('Id of the list'),
                v.metadata({ examples: [36] }),
              ),
            ),
            v.description('Lists under user account where contact should not be added'),
          ),
        ),
        includeListIds: v.pipe(
          v.array(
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
              v.description('Id of the list'),
              v.metadata({ examples: [36] }),
            ),
          ),
          v.description('Lists under user account where contact should be added'),
        ),
        redirectionUrl: v.pipe(
          v.pipe(v.string(), v.url()),
          v.description(
            'URL of the web page that user will be redirected to after clicking on the double opt in URL. When editing your DOI template you can reference this URL by using the tag **{{ params.DOIurl }}**.\n',
          ),
          v.metadata({ examples: ['http://requestb.in/173lyyx1'] }),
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
          v.description('Id of the Double opt-in (DOI) template'),
          v.metadata({ examples: [2] }),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postContactsExport: t.procedure
    .input(
      v.object({
        customContactFilter: v.pipe(
          v.partial(
            v.object({
              actionForContacts: v.pipe(
                v.picklist(['allContacts', 'subscribed', 'unsubscribed', 'unsubscribedPerList']),
                v.description(
                  '**Mandatory if neither actionForEmailCampaigns nor actionForSmsCampaigns is passed.** This will export the contacts on the basis of the provided action, restricted to the contacts selected by the other filters below. * **allContacts** - Fetch all the selected contacts. * **subscribed & unsubscribed** - Fetch the subscribed / unsubscribed (blacklisted via any means) contacts among the selected contacts. * **unsubscribedPerList** - Fetch the contacts that are unsubscribed from the given listId only; this action requires listId.\n\nThe selection must be narrowed by at least one of **listId**, **segmentId**, **modifiedSince** or **createdSince**. Any of them can be combined with the action, so for example `unsubscribed` together with `modifiedSince` exports the contacts that are currently blocklisted and were modified after the given date-time, with no list or segment involved.\n',
                ),
              ),
              actionForEmailCampaigns: v.pipe(
                v.picklist([
                  'openers',
                  'nonOpeners',
                  'clickers',
                  'nonClickers',
                  'unsubscribed',
                  'hardBounces',
                  'softBounces',
                ]),
                v.description(
                  '**Mandatory if neither actionForContacts nor actionForSmsCampaigns is passed.** This will export the contacts on the basis of provided action applied on email campaigns. * **openers & nonOpeners** - emailCampaignId is mandatory. Fetch the list of readers / non-readers for a particular email campaign. * **clickers & nonClickers** - emailCampaignId is mandatory. Fetch the list of clickers / non-clickers for a particular email campaign. * **unsubscribed** - emailCampaignId is mandatory. Fetch the list of all unsubscribed (blacklisted via any means) contacts for a particular email campaign. * **hardBounces & softBounces** - emailCampaignId is optional. Fetch the list of hard bounces / soft bounces for a particular / all email campaign(s).\n',
                ),
              ),
              actionForSmsCampaigns: v.pipe(
                v.picklist(['hardBounces', 'softBounces', 'unsubscribed']),
                v.description(
                  '**Mandatory if neither actionForContacts nor actionForEmailCampaigns is passed.** This will export the contacts on the basis of provided action applied on sms campaigns. * **unsubscribed** - Fetch the list of all unsubscribed (blacklisted via any means) contacts for all / particular sms campaigns. * **hardBounces & softBounces** - Fetch the list of hard bounces / soft bounces for all / particular sms campaigns.\n',
                ),
              ),
              createdSince: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
                v.description(
                  'Considered only if **actionForContacts** is passed, ignored otherwise. Exports only the contacts created after the given date-time. The value must be a full RFC 3339 date-time: a date-only value such as `2026-10-01` is rejected, and so is a value without a timezone, so pass either the `Z` suffix or an explicit `+HH:MM` offset.\n',
                ),
                v.metadata({ examples: ['2026-10-01T00:00:00.000Z'] }),
              ),
              emailCampaignId: v.pipe(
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
                  'Considered only if **actionForEmailCampaigns** is passed, ignored otherwise. **Mandatory if action is one of the following - openers, nonOpeners, clickers, nonClickers, unsubscribed.** The id of the email campaign for which the corresponding action shall be applied in the filter.\n',
                ),
                v.metadata({ examples: [12] }),
              ),
              listId: v.pipe(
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
                  'ID of the list. Considered only if **actionForContacts** is passed. At least one of listId, segmentId, modifiedSince or createdSince must be provided; listId and segmentId cannot be used together.\n',
                ),
                v.metadata({ examples: [2] }),
              ),
              modifiedSince: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
                v.description(
                  "Considered only if **actionForContacts** is passed, ignored otherwise. Exports only the contacts modified after the given date-time. The value must be a full RFC 3339 date-time: a date-only value such as `2026-10-01` is rejected, and so is a value without a timezone, so pass either the `Z` suffix or an explicit `+HH:MM` offset. Note that a contact's modification date changes on any update, not only on a subscription change.\n",
                ),
                v.metadata({ examples: ['2026-10-01T00:00:00.000Z'] }),
              ),
              segmentId: v.pipe(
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
                  'ID of the segment. Considered only if **actionForContacts** is passed. At least one of listId, segmentId, modifiedSince or createdSince must be provided; listId and segmentId cannot be used together.\n',
                ),
                v.metadata({ examples: [2] }),
              ),
              smsCampaignId: v.pipe(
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
                  'Considered only if **actionForSmsCampaigns** is passed, ignored otherwise. The id of sms campaign for which the corresponding action shall be applied in the filter.\n',
                ),
                v.metadata({ examples: [12] }),
              ),
            }),
          ),
          v.description('Set the filter for the contacts to be exported.\n'),
        ),
        disableNotification: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'To avoid generating the email notification upon contact export, pass **true**',
          ),
          v.metadata({ examples: [false] }),
        ),
        exportAttributes: v.optional(
          v.pipe(
            v.array(v.pipe(v.string(), v.metadata({ examples: ['NAME'] }))),
            v.description(
              "List of all the attributes that you want to export. **These attributes must be present in your contact database. It is required if exportMandatoryAttributes is set false. ** For example: **['fname', 'lname', 'email']**\n",
            ),
          ),
        ),
        exportMandatoryAttributes: v.pipe(
          v.optional(v.boolean(), true),
          v.description('To export mandatory attributes like EMAIL, ADDED_TIME, MODIFIED_TIME'),
          v.metadata({ examples: [false] }),
        ),
        exportMetadata: v.optional(
          v.pipe(
            v.array(v.pipe(v.string(), v.metadata({ examples: ['_listIds'] }))),
            v.description(
              'Export metadata of contacts such as _listIds, ADDED_TIME, MODIFIED_TIME.',
            ),
          ),
        ),
        exportDateInUTC: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'Specifies whether the date fields createdAt, modifiedAt in the exported data should be returned in UTC format.',
          ),
          v.metadata({ examples: [true] }),
        ),
        exportSubscriptionStatus: v.optional(
          v.pipe(
            v.array(v.pipe(v.string(), v.metadata({ examples: ['email_marketing'] }))),
            v.description(
              'Export subscription status of contacts for email & sms marketting. Pass email_marketing to obtain the marketing email subscription status & sms_marketing to retrieve the marketing SMS status of the contact.',
            ),
          ),
        ),
        notifyUrl: v.optional(
          v.pipe(
            v.pipe(v.string(), v.url()),
            v.description(
              'Webhook that will be called once the export process is finished. For reference, https://help.brevo.com/hc/en-us/articles/360007666479',
            ),
            v.metadata({ examples: ['http://requestb.in/173lyyx1'] }),
          ),
        ),
      }),
    )
    .output(
      v.object({
        processId: v.pipe(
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
          v.description('Id of the process created'),
          v.metadata({ examples: [78] }),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getContactsFolders: t.procedure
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
            v.maxValue(50n),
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
        sort: v.optional(v.picklist(['asc', 'desc']), 'desc'),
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
            v.description('Number of folders available in your account'),
            v.metadata({ examples: [10] }),
          ),
          folders: v.array(GetFolderSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postContactsFolders: t.procedure
    .input(CreateUpdateFolderSchema)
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
  getContactsFoldersFolderId: t.procedure
    .input(
      v.object({
        folderId: v.pipe(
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
    .output(GetFolderSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putContactsFoldersFolderId: t.procedure
    .input(
      v.object({
        folderId: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description('Name of the folder'),
            v.metadata({ examples: ['Wordpress Contacts'] }),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteContactsFoldersFolderId: t.procedure
    .input(
      v.object({
        folderId: v.pipe(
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
  getContactsFoldersFolderIdLists: t.procedure
    .input(
      v.object({
        folderId: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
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
            v.maxValue(50n),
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
        sort: v.optional(v.picklist(['asc', 'desc']), 'desc'),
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
            v.description('Number of lists in the folder'),
            v.metadata({ examples: [6] }),
          ),
          lists: v.array(GetListSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postContactsImport: t.procedure
    .input(
      v.object({
        disableNotification: v.pipe(
          v.optional(v.boolean(), false),
          v.description('To disable email notification'),
          v.metadata({ examples: [false] }),
        ),
        emailBlacklist: v.pipe(
          v.optional(v.boolean(), false),
          v.description('To blacklist all the contacts for email'),
          v.metadata({ examples: [false] }),
        ),
        emptyContactsAttributes: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'To facilitate the choice to erase any attribute of the existing contacts with empty value. emptyContactsAttributes = true means the empty fields in your import will erase any attribute that currently contain data in Brevo, & emptyContactsAttributes = false means the empty fields will not affect your existing data ( **only available if `updateExistingContacts` set to true **)\n',
          ),
          v.metadata({ examples: [true] }),
        ),
        fileBody: v.optional(
          v.pipe(
            v.string(),
            v.description(
              '**Mandatory if fileUrl and jsonBody is not defined.** CSV content to be imported. Use semicolon to separate multiple attributes. **Maximum allowed file body size is 10MB** . However we recommend a safe limit of around 8 MB to avoid the issues caused due to increase of file body size while parsing. Please use fileUrl instead to import bigger files.\n',
            ),
            v.metadata({
              examples: [
                'NAME;SURNAME;EMAIL\nSmith;John;john.smith@example.com\nRoger;Ellie;ellie36@example.com',
              ],
            }),
          ),
        ),
        fileUrl: v.optional(
          v.pipe(
            v.pipe(v.string(), v.url()),
            v.description(
              '**Mandatory if fileBody and jsonBody is not defined.** URL of the file to be imported (**no local file**). Possible file formats: #### .txt, .csv, .json\n',
            ),
            v.metadata({ examples: ['https://importfile.domain.com'] }),
          ),
        ),
        jsonBody: v.optional(
          v.pipe(
            v.array(
              v.pipe(
                v.partial(
                  v.object({
                    attributes: v.pipe(v.any(), v.description('List of attributes to be imported')),
                    email: v.string(),
                  }),
                ),
                v.metadata({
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
              ),
            ),
            v.description(
              '**Mandatory if fileUrl and fileBody is not defined.** JSON content to be imported. **Maximum allowed json body size is 10MB** . However we recommend a safe limit of around 8 MB to avoid the issues caused due to increase of json body size while parsing. Please use fileUrl instead to import bigger files.\n',
            ),
          ),
        ),
        listIds: v.optional(
          v.pipe(
            v.array(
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
                v.description('List Id in which the contacts shall be imported'),
                v.metadata({ examples: [76] }),
              ),
            ),
            v.description(
              '**Mandatory if newList is not defined.** Ids of the lists in which the contacts shall be imported. For example, **[2, 4, 7]**.\n',
            ),
          ),
        ),
        consentGroupIds: v.optional(
          v.pipe(
            v.array(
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
                v.description('Consent group Id'),
                v.metadata({ examples: [1] }),
              ),
            ),
            v.description(
              '**Optional.** Ids of the consent groups to which all imported contacts will be added. Requires consent groups to be enabled for the organisation. For example, **[1, 3]**.\n',
            ),
          ),
        ),
        newList: v.optional(
          v.pipe(
            v.partial(
              v.object({
                folderId: v.pipe(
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
                    'Id of the folder where this new list shall be created. **Mandatory if listName is not empty**\n',
                  ),
                  v.metadata({ examples: [2] }),
                ),
                listName: v.pipe(
                  v.string(),
                  v.description(
                    'List with listName will be created first and users will be imported in it. **Mandatory if listIds is empty**.\n',
                  ),
                  v.metadata({ examples: ['ContactImport - 2017-05'] }),
                ),
              }),
            ),
            v.description(
              'To create a new list and import the contacts into it, pass the listName and an optional folderId.',
            ),
          ),
        ),
        notifyUrl: v.optional(
          v.pipe(
            v.pipe(v.string(), v.url()),
            v.description(
              'URL that will be called once the import process is finished. For reference, https://help.brevo.com/hc/en-us/articles/360007666479',
            ),
            v.metadata({ examples: ['http://requestb.in/173lyyx1'] }),
          ),
        ),
        smsBlacklist: v.pipe(
          v.optional(v.boolean(), false),
          v.description('To blacklist all the contacts for sms'),
          v.metadata({ examples: [false] }),
        ),
        updateExistingContacts: v.pipe(
          v.optional(v.boolean(), true),
          v.description('To facilitate the choice to update the existing contacts'),
          v.metadata({ examples: [true] }),
        ),
      }),
    )
    .output(
      v.object({
        processId: v.pipe(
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
          v.description('Id of the process created'),
          v.metadata({ examples: [78] }),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getContactsLists: t.procedure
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
            v.maxValue(50n),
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
        sort: v.optional(v.picklist(['asc', 'desc']), 'desc'),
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
            v.description('Number of lists in your account'),
            v.metadata({ examples: [150] }),
          ),
          lists: v.pipe(
            v.array(
              v.intersect([
                GetListSchema,
                v.object({
                  folderId: v.pipe(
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
                    v.description('ID of the folder'),
                    v.metadata({ examples: [2] }),
                  ),
                }),
              ]),
            ),
            v.description('Listing of all the lists available in your account'),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postContactsLists: t.procedure
    .input(
      v.object({
        folderId: v.pipe(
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
          v.description('Id of the parent folder in which this list is to be created'),
          v.metadata({ examples: [2] }),
        ),
        name: v.pipe(
          v.string(),
          v.description('Name of the list'),
          v.metadata({ examples: ['Magento Customer - ES'] }),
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
  getContactsListsListId: t.procedure
    .input(
      v.object({
        listId: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        startDate: v.optional(v.string()),
        endDate: v.optional(v.string()),
      }),
    )
    .output(
      v.intersect([
        GetListSchema,
        v.object({
          campaignStats: v.optional(
            v.array(
              v.object({
                campaignId: v.pipe(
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
                  v.description('ID of the campaign'),
                  v.metadata({ examples: [143] }),
                ),
                stats: GetCampaignStatsSchema,
              }),
            ),
          ),
          createdAt: v.pipe(
            v.string(),
            v.description('Creation UTC date-time of the list (YYYY-MM-DDTHH:mm:ss.SSSZ)'),
            v.metadata({ examples: ['2017-03-13T17:05:09Z'] }),
          ),
          dynamicList: v.optional(
            v.pipe(
              v.boolean(),
              v.description(
                'Status telling if the list is dynamic or not (true=dynamic, false=not dynamic)',
              ),
              v.metadata({ examples: [false] }),
            ),
          ),
          folderId: v.pipe(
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
            v.description('ID of the folder'),
            v.metadata({ examples: [2] }),
          ),
        }),
      ]),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putContactsListsListId: t.procedure
    .input(
      v.object({
        listId: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        folderId: v.optional(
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
              'Id of the folder in which the list is to be moved. Either of the two parameters (name, folderId) can be updated at a time.',
            ),
            v.metadata({ examples: [2] }),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Name of the list. Either of the two parameters (name, folderId) can be updated at a time.',
            ),
            v.metadata({ examples: ['Magento Customer - ES'] }),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteContactsListsListId: t.procedure
    .input(
      v.object({
        listId: v.pipe(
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
  getContactsListsListIdContacts: t.procedure
    .input(
      v.object({
        listId: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        modifiedSince: v.optional(v.string()),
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
            v.minValue(1n),
            v.maxValue(500n),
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
      }),
    )
    .output(GetContactsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postContactsListsListIdContactsAdd: t.procedure
    .input(
      v.object({
        listId: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        body: v.union([
          v.partial(
            v.object({
              emails: v.pipe(
                v.pipe(
                  v.array(
                    v.pipe(
                      v.pipe(v.string(), v.email()),
                      v.description('Email to add to a list'),
                      v.metadata({ examples: ['john.smith@contact.com'] }),
                    ),
                  ),
                  v.minLength(1),
                  v.maxLength(150),
                ),
                v.description(
                  'Emails to add to a list. You can pass a **maximum of 150 emails** for addition in one request. **_If you need to add the emails in bulk, please prefer /contacts/import api._**\n',
                ),
              ),
            }),
          ),
          v.partial(
            v.object({
              ids: v.pipe(
                v.pipe(
                  v.array(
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
                      v.description('ID to add to a list'),
                      v.metadata({ examples: [10] }),
                    ),
                  ),
                  v.minLength(1),
                  v.maxLength(150),
                ),
                v.description(
                  'IDs to add to a list. You can pass a **maximum of 150 IDs** for addition in one request. **_If you need to add the emails in bulk, please prefer /contacts/import api._**\n',
                ),
              ),
            }),
          ),
          v.partial(
            v.object({
              extIds: v.pipe(
                v.pipe(
                  v.array(
                    v.pipe(
                      v.string(),
                      v.description('EXT_ID to add to a list'),
                      v.metadata({ examples: ['ext132'] }),
                    ),
                  ),
                  v.minLength(1),
                  v.maxLength(150),
                ),
                v.description(
                  'EXT_ID attributes to add to a list. You can pass a **maximum of 150 EXT_ID attributes** for addition in one request. **_If you need to add the emails in bulk, please prefer /contacts/import api._**\n',
                ),
              ),
            }),
          ),
        ]),
      }),
    )
    .output(PostContactInfoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postContactsListsListIdContactsRemove: t.procedure
    .input(
      v.object({
        listId: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        body: v.union([
          v.partial(
            v.object({
              emails: v.pipe(
                v.pipe(
                  v.array(
                    v.pipe(
                      v.pipe(v.string(), v.email()),
                      v.description('Email to remove from a list'),
                      v.metadata({ examples: ['john.smith@contact.com'] }),
                    ),
                  ),
                  v.minLength(1),
                  v.maxLength(150),
                ),
                v.description(
                  "**Required if 'all' is false and 'ids', 'extIds' are empty.** Emails to remove from a list. You can pass a **maximum of 150 emails** for removal in one request.\n",
                ),
              ),
            }),
          ),
          v.partial(
            v.object({
              ids: v.pipe(
                v.pipe(
                  v.array(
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
                      v.description('ID to remove from a list'),
                      v.metadata({ examples: [10] }),
                    ),
                  ),
                  v.minLength(1),
                  v.maxLength(150),
                ),
                v.description(
                  "**Required if 'all' is false and 'emails', 'extIds' are empty.** IDs to remove from a list. You can pass a **maximum of 150 IDs** for removal in one request.\n",
                ),
              ),
            }),
          ),
          v.partial(
            v.object({
              all: v.pipe(
                v.boolean(),
                v.description(
                  "**Required if 'emails', 'extIds' and 'ids' are empty.** Remove all existing contacts from a list. A process will be created in this scenario. You can fetch the process details to know about the progress\n",
                ),
                v.metadata({ examples: [true] }),
              ),
            }),
          ),
          v.partial(
            v.object({
              extIds: v.pipe(
                v.pipe(
                  v.array(
                    v.pipe(
                      v.string(),
                      v.description('EXT_ID to remove from a list'),
                      v.metadata({ examples: ['ext132'] }),
                    ),
                  ),
                  v.minLength(1),
                  v.maxLength(150),
                ),
                v.description(
                  "**Required if 'all' is false, 'ids' and 'emails' are empty.** EXT_ID attributes to remove from a list. You can pass a **maximum of 150 EXT_ID attributes** for removal in one request.\n",
                ),
              ),
            }),
          ),
        ]),
      }),
    )
    .output(PostContactInfoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getContactsSegments: t.procedure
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
            v.maxValue(50n),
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
        sort: v.optional(v.picklist(['asc', 'desc']), 'desc'),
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
            v.description('Number of Segments in your account'),
            v.metadata({ examples: [10] }),
          ),
          segments: v.pipe(
            v.array(
              v.object({
                categoryName: v.pipe(
                  v.string(),
                  v.description('Name of the Segment Category'),
                  v.metadata({ examples: ['New Category'] }),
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
                  v.description('ID of the segment'),
                  v.metadata({ examples: [23] }),
                ),
                segmentName: v.pipe(
                  v.string(),
                  v.description('Name of the Segment'),
                  v.metadata({ examples: ['My Segment'] }),
                ),
                updatedAt: v.optional(
                  v.pipe(
                    v.string(),
                    v.description(
                      'Last update UTC date-time of the segment (YYYY-MM-DDTHH:mm:ss.SSSZ)',
                    ),
                    v.metadata({ examples: ['2017-03-13T17:05:09Z'] }),
                  ),
                ),
              }),
            ),
            v.description('Listing of all the segments available in your account'),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getContactsConsentGroups: t.procedure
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
            v.maxValue(50n),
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
            v.minValue(0n),
          ),
          0n,
        ),
        id: v.optional(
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
        name: v.optional(v.string()),
        signupMode: v.optional(v.picklist(['manual', 'automatic'])),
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
      v.object({
        id: v.pipe(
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
    .output(ConsentGroupSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putContactsConsentGroupsId: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        name: v.optional(
          v.pipe(v.string(), v.description('New name for the consent group (max 255 characters)')),
        ),
        description: v.optional(
          v.pipe(v.string(), v.description('New description (max 500 characters)')),
        ),
        signupMode: v.optional(
          v.pipe(v.picklist(['manual', 'automatic']), v.description('New signup mode')),
        ),
      }),
    )
    .output(ConsentGroupSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteContactsConsentGroupsId: t.procedure
    .input(
      v.object({
        id: v.pipe(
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
  getContactsIdentifier: t.procedure
    .input(
      v.object({
        identifier: v.union([v.string(), v.pipe(v.number(), v.integer())]),
        identifierType: v.optional(
          v.picklist([
            'email_id',
            'phone_id',
            'contact_id',
            'ext_id',
            'whatsapp_id',
            'landline_number_id',
          ]),
        ),
        startDate: v.optional(v.string()),
        endDate: v.optional(v.string()),
      }),
    )
    .output(
      v.intersect([
        GetContactDetailsSchema,
        v.object({
          statistics: v.pipe(
            v.partial(
              v.object({
                clicked: v.pipe(
                  v.array(
                    v.object({
                      campaignId: v.pipe(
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
                        v.description('ID of the campaign which generated the event'),
                        v.metadata({ examples: [3] }),
                      ),
                      links: v.pipe(
                        v.array(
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
                              v.description('Number of clicks on this link for the campaign'),
                              v.metadata({ examples: [1] }),
                            ),
                            eventTime: v.pipe(
                              v.string(),
                              v.description('UTC date-time of the event'),
                              v.metadata({ examples: ['2017-03-12T20:15:13Z'] }),
                            ),
                            ip: v.pipe(
                              v.string(),
                              v.description('IP from which the user has clicked on the link'),
                              v.metadata({ examples: ['165.87.3.15'] }),
                            ),
                            url: v.pipe(
                              v.string(),
                              v.description('URL of the clicked link'),
                              v.metadata({ examples: ['www.myshop.com'] }),
                            ),
                          }),
                        ),
                        v.description('Listing of the clicked links for the campaign'),
                      ),
                    }),
                  ),
                  v.description('Listing of the clicks generated by the contact'),
                ),
                complaints: v.pipe(
                  v.array(
                    v.object({
                      campaignId: v.pipe(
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
                        v.description('ID of the campaign which generated the event'),
                        v.metadata({ examples: [3] }),
                      ),
                      eventTime: v.pipe(
                        v.string(),
                        v.description('UTC date-time of the event'),
                        v.metadata({ examples: ['2017-03-12T20:15:13Z'] }),
                      ),
                    }),
                  ),
                  v.description('Listing of the complaints generated by the contact'),
                ),
                delivered: v.pipe(
                  v.array(
                    v.object({
                      campaignId: v.pipe(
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
                        v.description('ID of the campaign which generated the event'),
                        v.metadata({ examples: [3] }),
                      ),
                      eventTime: v.pipe(
                        v.string(),
                        v.description('UTC date-time of the event'),
                        v.metadata({ examples: ['2017-03-12T20:15:13Z'] }),
                      ),
                    }),
                  ),
                  v.description('Listing of the delivered campaign for the contact'),
                ),
                hardBounces: v.pipe(
                  v.array(
                    v.object({
                      campaignId: v.pipe(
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
                        v.description('ID of the campaign which generated the event'),
                        v.metadata({ examples: [3] }),
                      ),
                      eventTime: v.pipe(
                        v.string(),
                        v.description('UTC date-time of the event'),
                        v.metadata({ examples: ['2017-03-12T20:15:13Z'] }),
                      ),
                    }),
                  ),
                  v.description('Listing of the hard bounces generated by the contact'),
                ),
                messagesSent: v.pipe(
                  v.array(
                    v.object({
                      campaignId: v.pipe(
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
                        v.description('ID of the campaign which generated the event'),
                        v.metadata({ examples: [3] }),
                      ),
                      eventTime: v.pipe(
                        v.string(),
                        v.description('UTC date-time of the event'),
                        v.metadata({ examples: ['2017-03-12T20:15:13Z'] }),
                      ),
                    }),
                  ),
                  v.description('Listing of the sent campaign for the contact'),
                ),
                opened: v.pipe(
                  v.array(
                    v.object({
                      campaignId: v.pipe(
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
                        v.description('ID of the campaign which generated the event'),
                        v.metadata({ examples: [3] }),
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
                        v.description('Number of openings for the campaign'),
                        v.metadata({ examples: [1] }),
                      ),
                      eventTime: v.pipe(
                        v.string(),
                        v.description('UTC date-time of the event'),
                        v.metadata({ examples: ['2017-03-12T20:15:13Z'] }),
                      ),
                      ip: v.pipe(
                        v.string(),
                        v.description('IP from which the user has opened the email'),
                        v.metadata({ examples: ['165.87.3.15'] }),
                      ),
                    }),
                  ),
                  v.description('Listing of the openings generated by the contact'),
                ),
                softBounces: v.pipe(
                  v.array(
                    v.object({
                      campaignId: v.pipe(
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
                        v.description('ID of the campaign which generated the event'),
                        v.metadata({ examples: [3] }),
                      ),
                      eventTime: v.pipe(
                        v.string(),
                        v.description('UTC date-time of the event'),
                        v.metadata({ examples: ['2017-03-12T20:15:13Z'] }),
                      ),
                    }),
                  ),
                  v.description('Listing of the soft bounces generated by the contact'),
                ),
                transacAttributes: v.pipe(
                  v.array(v.partial(v.object({}))),
                  v.description('Listing of the transactional attributes for the contact'),
                ),
                unsubscriptions: v.pipe(
                  v.object({
                    adminUnsubscription: v.pipe(
                      v.array(
                        v.object({
                          eventTime: v.pipe(
                            v.string(),
                            v.description('UTC date-time of the event'),
                            v.metadata({ examples: ['2017-03-12T20:15:13Z'] }),
                          ),
                          ip: v.optional(
                            v.pipe(
                              v.string(),
                              v.description('IP from which the user has been unsubscribed'),
                              v.metadata({ examples: ['165.87.3.15'] }),
                            ),
                          ),
                        }),
                      ),
                      v.description('Contact has been unsubscribed from the administrator'),
                    ),
                    userUnsubscription: v.pipe(
                      v.array(
                        v.object({
                          campaignId: v.pipe(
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
                            v.description('ID of the campaign which generated the event'),
                            v.metadata({ examples: [3] }),
                          ),
                          eventTime: v.pipe(
                            v.string(),
                            v.description('UTC date-time of the event'),
                            v.metadata({ examples: ['2017-03-12T20:15:13Z'] }),
                          ),
                          ip: v.optional(
                            v.pipe(
                              v.string(),
                              v.description('IP from which the user has unsubscribed'),
                              v.metadata({ examples: ['165.87.3.15'] }),
                            ),
                          ),
                        }),
                      ),
                      v.description('Contact unsubscribe via unsubscription link in a campaign'),
                    ),
                  }),
                  v.description('Listing of the unsubscription for the contact'),
                ),
              }),
            ),
            v.description('Campaign statistics of the contact'),
          ),
        }),
      ]),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putContactsIdentifier: t.procedure
    .input(
      v.object({
        identifier: v.union([v.string(), v.pipe(v.number(), v.integer())]),
        identifierType: v.optional(
          v.picklist([
            'email_id',
            'contact_id',
            'ext_id',
            'phone_id',
            'whatsapp_id',
            'landline_number_id',
          ]),
        ),
        attributes: v.optional(
          v.pipe(
            v.record(
              v.string(),
              v.union([v.number(), v.string(), v.boolean(), v.array(v.string())]),
            ),
            v.description(
              'Pass the set of attributes to be updated. **These attributes must be present in your account**. To update existing email address of a contact with the new one please pass EMAIL in attributes. For example, **{ "EMAIL":"newemail@domain.com", "FNAME":"Ellie", "LNAME":"Roger", "COUNTRIES":["India","China"]}**. The attribute\'s parameter should be passed in capital letter while updating a contact. Values that don\'t match the attribute type (e.g. text or string in a date attribute) will be ignored .Keep in mind transactional attributes can be updated the same way as normal attributes. Mobile Number in **SMS** field should be passed with proper country code. For example: **{"SMS":"+91xxxxxxxxxx"} or {"SMS":"0091xxxxxxxxxx"}**\n',
            ),
            v.metadata({
              examples: [
                {
                  COUNTRIES: ['India', 'China'],
                  EMAIL: 'newemail@domain.com',
                  FNAME: 'Ellie',
                  LNAME: 'Roger',
                },
              ],
            }),
          ),
        ),
        emailBlacklisted: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Set/unset this field to blacklist/allow the contact for emails (emailBlacklisted = true)',
            ),
            v.metadata({ examples: [false] }),
          ),
        ),
        ext_id: v.optional(
          v.pipe(
            v.string(),
            v.description('Pass your own Id to update ext_id of a contact.'),
            v.metadata({ examples: ['updateExternalId'] }),
          ),
        ),
        listIds: v.optional(
          v.pipe(
            v.array(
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
                v.description('Id of the list to add the contact to'),
                v.metadata({ examples: [65] }),
              ),
            ),
            v.description('Ids of the lists to add the contact to'),
          ),
        ),
        smsBlacklisted: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Set/unset this field to blacklist/allow the contact for SMS (smsBlacklisted = true)',
            ),
            v.metadata({ examples: [true] }),
          ),
        ),
        smtpBlacklistSender: v.optional(
          v.pipe(
            v.array(v.pipe(v.string(), v.email())),
            v.description(
              'transactional email forbidden sender for contact. Use only for email Contact',
            ),
          ),
        ),
        unlinkListIds: v.optional(
          v.pipe(
            v.array(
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
                v.description('Id of the list to remove the contact from'),
                v.metadata({ examples: [36] }),
              ),
            ),
            v.description('Ids of the lists to remove the contact from'),
          ),
        ),
        forceMerge: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'When true, if the contact being updated shares an identifier (email, SMS, ext_id, whatsapp, landline) with an existing contact, the two contacts are force-merged. The contact with the most recent `last_modified` timestamp is retained; the other is deleted. When false (default), a 4xx error is returned on identifier conflict.',
          ),
          v.metadata({ examples: [true] }),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteContactsIdentifier: t.procedure
    .input(
      v.object({
        identifier: v.union([v.string(), v.pipe(v.number(), v.integer())]),
        identifierType: v.optional(
          v.picklist([
            'email_id',
            'contact_id',
            'ext_id',
            'phone_id',
            'whatsapp_id',
            'landline_number_id',
          ]),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getContactsIdentifierCampaignStats: t.procedure
    .input(
      v.object({
        identifier: v.union([v.string(), v.pipe(v.number(), v.integer())]),
        startDate: v.optional(v.string()),
        endDate: v.optional(v.string()),
      }),
    )
    .output(
      v.pipe(
        v.partial(
          v.object({
            clicked: v.array(
              v.object({
                campaignId: v.pipe(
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
                  v.description('ID of the campaign which generated the event'),
                  v.metadata({ examples: [3] }),
                ),
                links: v.array(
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
                      v.description('Number of clicks on this link for the campaign'),
                      v.metadata({ examples: [1] }),
                    ),
                    eventTime: v.pipe(
                      v.string(),
                      v.description('UTC date-time of the event'),
                      v.metadata({ examples: ['2017-03-12T20:15:13Z'] }),
                    ),
                    ip: v.pipe(
                      v.string(),
                      v.description('IP from which the user has clicked on the link'),
                      v.metadata({ examples: ['165.87.3.15'] }),
                    ),
                    url: v.pipe(
                      v.string(),
                      v.description('URL of the clicked link'),
                      v.metadata({ examples: ['www.myshop.com'] }),
                    ),
                  }),
                ),
              }),
            ),
            complaints: v.array(
              v.object({
                campaignId: v.pipe(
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
                  v.description('ID of the campaign which generated the event'),
                  v.metadata({ examples: [3] }),
                ),
                eventTime: v.pipe(
                  v.string(),
                  v.description('UTC date-time of the event'),
                  v.metadata({ examples: ['2017-03-12T20:15:13Z'] }),
                ),
              }),
            ),
            delivered: v.array(
              v.object({
                campaignId: v.pipe(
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
                  v.description('ID of the campaign which generated the event'),
                  v.metadata({ examples: [3] }),
                ),
                eventTime: v.pipe(
                  v.string(),
                  v.description('UTC date-time of the event'),
                  v.metadata({ examples: ['2017-03-12T20:15:13Z'] }),
                ),
              }),
            ),
            hardBounces: v.array(
              v.object({
                campaignId: v.pipe(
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
                  v.description('ID of the campaign which generated the event'),
                  v.metadata({ examples: [3] }),
                ),
                eventTime: v.pipe(
                  v.string(),
                  v.description('UTC date-time of the event'),
                  v.metadata({ examples: ['2017-03-12T20:15:13Z'] }),
                ),
              }),
            ),
            messagesSent: v.array(
              v.object({
                campaignId: v.pipe(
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
                  v.description('ID of the campaign which generated the event'),
                  v.metadata({ examples: [3] }),
                ),
                eventTime: v.pipe(
                  v.string(),
                  v.description('UTC date-time of the event'),
                  v.metadata({ examples: ['2017-03-12T20:15:13Z'] }),
                ),
              }),
            ),
            opened: v.array(
              v.object({
                campaignId: v.pipe(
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
                  v.description('ID of the campaign which generated the event'),
                  v.metadata({ examples: [3] }),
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
                  v.description('Number of openings of the campaign'),
                  v.metadata({ examples: [3] }),
                ),
                eventTime: v.pipe(
                  v.string(),
                  v.description('UTC date-time of the event'),
                  v.metadata({ examples: ['2017-03-12T20:15:13Z'] }),
                ),
                ip: v.pipe(
                  v.string(),
                  v.description('IP from which the user has opened the campaign'),
                  v.metadata({ examples: ['165.87.3.15'] }),
                ),
              }),
            ),
            softBounces: v.array(
              v.object({
                campaignId: v.pipe(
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
                  v.description('ID of the campaign which generated the event'),
                  v.metadata({ examples: [3] }),
                ),
                eventTime: v.pipe(
                  v.string(),
                  v.description('UTC date-time of the event'),
                  v.metadata({ examples: ['2017-03-12T20:15:13Z'] }),
                ),
              }),
            ),
            transacAttributes: v.array(
              v.object({
                orderDate: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                    ),
                  ),
                  v.description('Date of the order'),
                  v.metadata({ examples: ['2017-03-12'] }),
                ),
                orderId: v.pipe(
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
                  v.description('ID of the order'),
                  v.metadata({ examples: [248] }),
                ),
                orderPrice: v.pipe(
                  v.pipe(
                    v.number(),
                    v.minValue(-3.4028234663852886e38),
                    v.maxValue(3.4028234663852886e38),
                  ),
                  v.description('Price of the order'),
                  v.metadata({ examples: [24.99] }),
                ),
              }),
            ),
            unsubscriptions: v.object({
              adminUnsubscription: v.pipe(
                v.array(
                  v.object({
                    eventTime: v.pipe(
                      v.string(),
                      v.description('UTC date-time of the event'),
                      v.metadata({ examples: ['2017-03-12T20:15:13Z'] }),
                    ),
                    ip: v.optional(
                      v.pipe(
                        v.string(),
                        v.description('IP from which the user has been unsubscribed'),
                        v.metadata({ examples: ['165.87.3.15'] }),
                      ),
                    ),
                  }),
                ),
                v.description('Contact has been unsubscribed from the administrator'),
              ),
              userUnsubscription: v.pipe(
                v.array(
                  v.object({
                    campaignId: v.pipe(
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
                      v.description('ID of the campaign which generated the event'),
                      v.metadata({ examples: [3] }),
                    ),
                    eventTime: v.pipe(
                      v.string(),
                      v.description('UTC date-time of the event'),
                      v.metadata({ examples: ['2017-03-12T20:15:13Z'] }),
                    ),
                    ip: v.optional(
                      v.pipe(
                        v.string(),
                        v.description('IP from which the user has unsubscribed'),
                        v.metadata({ examples: ['165.87.3.15'] }),
                      ),
                    ),
                  }),
                ),
                v.description('Contact has unsubscribed via the unsubscription link in the email'),
              ),
            }),
          }),
        ),
        v.description('Campaign Statistics for the contact'),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
