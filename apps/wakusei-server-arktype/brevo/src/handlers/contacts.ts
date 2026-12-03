import { os } from '@orpc/server'
import { type } from 'arktype'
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

export const getContacts = os
  .route({
    method: 'GET',
    path: '/contacts',
    tags: ['Contacts'],
    summary: 'Get all the contacts',
    description:
      'Retrieve all contacts from your Brevo account with support for pagination, filtering, and sorting. Results default to 50 contacts per page (maximum 1000) sorted in descending order of creation, and can be filtered by modification date, creation date, contact IDs (up to 20), list IDs, segment ID, or contact attributes using the equals operator. Note that either listIds or segmentId can be passed but not both simultaneously.',
    successDescription: 'All contacts listed',
  })
  .input(
    type({
      'limit?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
        .narrow((data, ctx) => data <= 1000n || ctx.mustBe('at most 1000')),
      'offset?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'modifiedSince?': type('string'),
      'createdSince?': type('string'),
      'sort?': type("'asc' | 'desc'"),
      'ids?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type(
            type('string')
              .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              ),
          ).array(),
        ).and(type('unknown[] <= 20')),
      ),
      'segmentId?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
      'listIds?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string')
            .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
        ).array(),
      ),
      'filter?': type('string'),
    }),
  )
  .output(GetContactsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postContacts = os
  .route({
    method: 'POST',
    path: '/contacts',
    tags: ['Contacts'],
    summary: 'Create a contact',
    description:
      '<Note>Follow this format when passing a "SMS" phone number as an attribute.\nAccepted Number Formats 91xxxxxxxxxx +91xxxxxxxxxx 0091xxxxxxxxxx</Note>\nCreates new contacts on Brevo. Contacts can be created by passing either - <br><br> 1. email address of the contact (email_id),  <br> 2. phone number of the contact (to be passed as "SMS" field in "attributes" along with proper country code), For example- {"SMS":"+91xxxxxxxxxx"} or {"SMS":"0091xxxxxxxxxx"} <br> 3. ext_id <br>',
    successStatus: 201,
    successDescription: 'Contact created',
  })
  .input(
    type({
      'attributes?': type({ '[string]': 'number | string | boolean | string[]' }).describe(
        'Pass the set of attributes and their values. The attribute\'s parameter should be passed in capital letter while creating a contact. Values that don\'t match the attribute type (e.g. text or string in a date attribute) will be ignored. **These attributes must be present in your Brevo account**. For eg: **{"FNAME":"Elly", "LNAME":"Roger", "COUNTRIES": ["India","China"]}**\n',
      ),
      'email?': type('string.email').describe(
        'Email address of the user. **Mandatory if "ext_id"  & "SMS" field is not passed.**\n',
      ),
      'emailBlacklisted?': type('boolean').describe(
        'Set this field to blacklist the contact for emails (emailBlacklisted = true)',
      ),
      'ext_id?': type('string').describe('Pass your own Id to create a contact.'),
      'listIds?': type(
        type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('Id of the list to add the contact to'),
      )
        .array()
        .describe('Ids of the lists to add the contact to'),
      'smsBlacklisted?': type('boolean').describe(
        'Set this field to blacklist the contact for SMS (smsBlacklisted = true)',
      ),
      'smtpBlacklistSender?': type('string.email[]').describe(
        'transactional email forbidden sender for contact. Use only for email Contact ( only available if updateEnabled = true )',
      ),
      'updateEnabled?': type('boolean').describe(
        'Facilitate to update the existing contact in the same request (updateEnabled = true)',
      ),
      'forceMerge?': type('boolean').describe(
        'When true, if the contact being created shares an identifier (email, SMS, ext_id, whatsapp, landline) with an existing contact, the two contacts are force-merged. The contact with the most recent `last_modified` timestamp is retained; the other is deleted. When false (default), a 4xx error is returned on identifier conflict.',
      ),
      'getId?': type('boolean').describe(
        'When true, the response returns the `id` of the surviving contact after merge.',
      ),
    }),
  )
  .output(
    type({
      'id?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('ID of the contact when a new contact is created'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getContactsAttributes = os
  .route({
    method: 'GET',
    path: '/contacts/attributes',
    tags: ['Contacts'],
    summary: 'List all attributes',
    description:
      'Retrieve all contact attributes defined in your Brevo account, grouped by category (normal, transactional, category, calculated, global). Each attribute includes its name, type, and category, along with enumeration values for category-type attributes and options for multiple-choice-type attributes.',
    successDescription: 'Attributes listed',
  })
  .output(
    type({
      attributes: type(
        type({
          'calculatedValue?': type('string').describe('Calculated value formula'),
          category: type(
            "'normal' | 'transactional' | 'category' | 'calculated' | 'global'",
          ).describe('Category of the attribute'),
          'enumeration?': type(
            type({
              label: type('string').describe('Label of the "category" type attribute'),
              value: type('bigint | number.integer')
                .or(/^-?\d+$/)
                .pipe((data) => BigInt(data))
                .narrow(
                  (data, ctx) =>
                    (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                    ctx.mustBe('an int64'),
                )
                .describe(
                  'Numeric ID of the "category" type attribute value. Set to 0 when the raw value cannot be converted to an integer (for example non-numeric values such as "en" or "fr"). Refer to `valueStr` for the original string representation.',
                ),
              valueStr: type('string').describe(
                'String representation of the "category" type attribute value. Always contains the original value as stored. Use this field when the attribute value is non-numeric (e.g. "en", "fr") or when you need the exact string form alongside the numeric `value`.',
              ),
            }),
          )
            .array()
            .describe('Parameter only available for "category" type attributes.'),
          'multiCategoryOptions?': type(
            type('string').describe('Options of the "multiple-choice" type attribute'),
          )
            .array()
            .describe('Parameter only available for "multiple-choice" type attributes.'),
          name: type('string').describe('Name of the attribute'),
          'type?': type(
            "'text' | 'date' | 'float' | 'id' | 'boolean' | 'multiple-choice' | 'user'",
          ).describe('Type of the attribute'),
        }),
      )
        .array()
        .describe('Listing of available contact attributes in your account'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postContactsAttributesAttributeCategoryAttributeName = os
  .route({
    method: 'POST',
    path: '/contacts/attributes/{attributeCategory}/{attributeName}',
    tags: ['Contacts'],
    summary: 'Create contact attribute',
    description:
      'Create a new contact attribute under the specified category and name. The required body properties depend on the category: use "type" for normal, transactional, or category attributes; use "value" for calculated or global attributes; use "enumeration" for category attributes; and use "multiCategoryOptions" for normal multiple-choice attributes. None of the category or multicategory option values can exceed 200 characters.',
    successStatus: 201,
    successDescription: 'Attribute created',
  })
  .input(
    type({
      attributeCategory: type("'normal' | 'transactional' | 'category' | 'calculated' | 'global'"),
      attributeName: type('string'),
      'enumeration?': type(
        type({
          label: type('string').describe('Label of the value'),
          value: type('number.integer').describe('Id of the value'),
        }),
      )
        .array()
        .describe(
          'List of values and labels that the attribute can take. **Use only if the attribute\'s category is "category"**. None of the category options can exceed max 200 characters. For example: **[{"value":1, "label":"male"}, {"value":2, "label":"female"}]**\n',
        ),
      'isRecurring?': type('boolean').describe(
        "Type of the attribute. **Use only if the attribute's category is 'calculated' or 'global'**\n",
      ),
      'multiCategoryOptions?': type('string[]').describe(
        'List of options you want to add for multiple-choice attribute. **Use only if the attribute\'s category is "normal" and attribute\'s type is "multiple-choice". None of the multicategory options can exceed max 200 characters.** For example: **["USA","INDIA"]**\n',
      ),
      'type?': type(
        "'text' | 'date' | 'float' | 'boolean' | 'id' | 'category' | 'multiple-choice' | 'user'",
      ).describe(
        "Type of the attribute. **Use only if the attribute's category is 'normal', 'category' or 'transactional'** Type **user and multiple-choice** is only available if the category is **normal** attribute Type **id** is only available if the category is **transactional** attribute Type **category** is only available if the category is **category** attribute\n",
      ),
      'value?': type('string').describe(
        "Value of the attribute. **Use only if the attribute's category is 'calculated' or 'global'**\n",
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putContactsAttributesAttributeCategoryAttributeName = os
  .route({
    method: 'PUT',
    path: '/contacts/attributes/{attributeCategory}/{attributeName}',
    tags: ['Contacts'],
    summary: 'Update contact attribute',
    description:
      'Update an existing contact attribute identified by its category and name. For category-type attributes, you can update the enumeration values; for calculated or global attributes, update the computed value formula; and for normal multiple-choice attributes, update the multicategory options. None of the category or multicategory option values can exceed 200 characters.',
    successStatus: 204,
    successDescription: 'Attribute updated',
  })
  .input(
    type({
      attributeCategory: type("'category' | 'calculated' | 'global' | 'normal'"),
      attributeName: type('string'),
      'enumeration?': type(
        type({
          label: type('string').describe('Label of the value'),
          value: type('number.integer').describe('Id of the value'),
        }),
      )
        .array()
        .describe(
          'List of the values and labels that the attribute can take. **Use only if the attribute\'s category is "category"** None of the category options can exceed max 200 characters. For example, **[{"value":1, "label":"male"}, {"value":2, "label":"female"}]**\n',
        ),
      'multiCategoryOptions?': type('string[]').describe(
        'Use this option to add multiple-choice attributes options only if the attribute\'s category is "normal". **This option is specifically designed for updating multiple-choice attributes. None of the multicategory options can exceed max 200 characters.**. For example: **["USA","INDIA"]**\n',
      ),
      'value?': type('string').describe(
        "Value of the attribute to update. **Use only if the attribute's category is 'calculated' or 'global'**\n",
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteContactsAttributesAttributeCategoryAttributeName = os
  .route({
    method: 'DELETE',
    path: '/contacts/attributes/{attributeCategory}/{attributeName}',
    tags: ['Contacts'],
    summary: 'Delete an attribute',
    description:
      'Permanently delete an existing contact attribute by its category and name. The attribute must exist in the specified category (normal, transactional, category, calculated, or global), otherwise a 404 error is returned.',
    successStatus: 204,
    successDescription: 'Attribute deleted',
  })
  .input(
    type({
      attributeCategory: type("'normal' | 'transactional' | 'category' | 'calculated' | 'global'"),
      attributeName: type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteContactsAttributesAttributeTypeMultipleChoiceAttributeMultipleChoiceAttributeOption =
  os
    .route({
      method: 'DELETE',
      path: '/contacts/attributes/{attributeType}/{multipleChoiceAttribute}/{multipleChoiceAttributeOption}',
      tags: ['Contacts'],
      summary: 'Delete a multiple-choice attribute option',
      description:
        'Delete a specific option from an existing multiple-choice contact attribute. The attribute type must be "multiple-choice", and both the attribute name and the option to delete must already exist in your account.',
      successStatus: 204,
      successDescription: 'Multiple-Choice Attribute Option Deleted Successfully.',
    })
    .input(
      type({
        attributeType: type("'multiple-choice'"),
        multipleChoiceAttribute: type('string'),
        multipleChoiceAttributeOption: type('string'),
      }),
    )
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postContactsBatch = os
  .route({
    method: 'POST',
    path: '/contacts/batch',
    tags: ['Contacts'],
    summary: 'Update multiple contacts',
    description:
      'Update multiple contacts in a single API call by passing an array of contact objects. Each contact in the array must be identified by one of: email, id, or sms (only one identifier per contact). You can update attributes, blacklist status, list memberships, ext_id, and transactional email forbidden senders for each contact in the batch.',
    successStatus: 204,
    successDescription: 'All contacts updated',
  })
  .input(
    type({
      'contacts?': type(
        type({
          'attributes?': type({ '[string]': 'unknown' }).describe(
            'Pass the set of attributes to be updated. **These attributes must be present in your account**. To update existing email address of a contact with the new one please pass EMAIL in attribtes. For example, **{ "EMAIL":"newemail@domain.com", "FNAME":"Ellie", "LNAME":"Roger"}**. Keep in mind transactional attributes can be updated the same way as normal attributes. Mobile Number in **SMS** field should be passed with proper country code. For example: **{"SMS":"+91xxxxxxxxxx"} or {"SMS":"0091xxxxxxxxxx"}**\n',
          ),
          'email?': type('string.email').describe(
            'Email address of the user to be updated (For each operation only pass one of the supported contact identifiers. Email, id or sms)',
          ),
          'emailBlacklisted?': type('boolean').describe(
            'Set/unset this field to blacklist/allow the contact for emails (emailBlacklisted = true)',
          ),
          'ext_id?': type('string').describe('Pass your own Id to update ext_id of a contact.'),
          'id?': type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe(
              'id of the user to be updated (For each operation only pass one of the supported contact identifiers. Email, id or sms)',
            ),
          'listIds?': type(
            type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe('Id of the list to add the contact to'),
          )
            .array()
            .describe('Ids of the lists to add the contact to'),
          'sms?': type('string').describe(
            'SMS of the user to be updated (For each operation only pass one of the supported contact identifiers. Email, id or sms)',
          ),
          'smsBlacklisted?': type('boolean').describe(
            'Set/unset this field to blacklist/allow the contact for SMS (smsBlacklisted = true)',
          ),
          'smtpBlacklistSender?': type('string.email[]').describe(
            'transactional email forbidden sender for contact. Use only for email Contact',
          ),
          'unlinkListIds?': type(
            type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe('Id of the list to remove the contact from'),
          )
            .array()
            .describe('Ids of the lists to remove the contact from'),
        }),
      )
        .array()
        .describe('List of contacts to be updated'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postContactsDoubleOptinConfirmation = os
  .route({
    method: 'POST',
    path: '/contacts/doubleOptinConfirmation',
    tags: ['Contacts'],
    summary: 'Create Contact via DOI (Double-Opt-In) Flow',
    description:
      '<Note title="How to use attributes param?">attributes param in this endpoint is an object containing key-value pairs where values can be either a string, integer, array, or boolean. You can create key-value pairs with these four datatypes. When a value is an array, it should be an array of strings.</Note>',
    successStatus: 201,
    successDescription: 'DOI Contact created',
  })
  .input(
    type({
      'attributes?': type({ '[string]': 'number | string | boolean | string[]' }).describe(
        "Pass the set of attributes and their values. **These attributes must be present in your Brevo account**. For eg. **{'FNAME':'Elly', 'LNAME':'Roger', 'COUNTRIES': ['India','China']}**\n",
      ),
      'contactPixelTrackingConsent?': type('boolean').describe(
        'Consent of the DOI recipient for open (pixel) and click tracking in the double opt-in confirmation email, resolved by the sender at send time. Considered only if the per-contact pixel tracking consent feature is enabled for your account. Pass `true` if this recipient has consented to open and click tracking, in which case the open pixel and tracked links identify the recipient. Pass `false` to anonymise the open and click events (counted in aggregate statistics only). If it is not passed, the recipient is treated as unknown consent status and the email is still sent (the open and click are anonymised unless your account tracks unknown-consent contacts). A value other than `true`/`false` is rejected. Ignored when the feature is not enabled for your account.\n',
      ),
      email: type('string.email').describe(
        'Email address where the confirmation email will be sent. This email address will be the identifier for all other contact attributes.',
      ),
      'excludeListIds?': type(
        type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('Id of the list'),
      )
        .array()
        .describe('Lists under user account where contact should not be added'),
      includeListIds: type(
        type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('Id of the list'),
      )
        .array()
        .describe('Lists under user account where contact should be added'),
      redirectionUrl: type('string.url').describe(
        'URL of the web page that user will be redirected to after clicking on the double opt in URL. When editing your DOI template you can reference this URL by using the tag **{{ params.DOIurl }}**.\n',
      ),
      templateId: type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('Id of the Double opt-in (DOI) template'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postContactsExport = os
  .route({
    method: 'POST',
    path: '/contacts/export',
    tags: ['Contacts'],
    summary: 'Export contacts',
    description:
      'It returns the background process ID which on completion calls the notify URL that you have set in the input. File will be available in csv.\n\nWhen no contact matches the filter, no export process is created: the endpoint answers `200` with an empty object instead of `202` with a processId. A recurring export should treat that as "nothing to do" rather than as a failure, and must not assume a processId is always present.',
    successStatus: 202,
    successDescription: 'process id created',
  })
  .input(
    type({
      customContactFilter: type({
        'actionForContacts?': type(
          "'allContacts' | 'subscribed' | 'unsubscribed' | 'unsubscribedPerList'",
        ).describe(
          '**Mandatory if neither actionForEmailCampaigns nor actionForSmsCampaigns is passed.** This will export the contacts on the basis of the provided action, restricted to the contacts selected by the other filters below. * **allContacts** - Fetch all the selected contacts. * **subscribed & unsubscribed** - Fetch the subscribed / unsubscribed (blacklisted via any means) contacts among the selected contacts. * **unsubscribedPerList** - Fetch the contacts that are unsubscribed from the given listId only; this action requires listId.\n\nThe selection must be narrowed by at least one of **listId**, **segmentId**, **modifiedSince** or **createdSince**. Any of them can be combined with the action, so for example `unsubscribed` together with `modifiedSince` exports the contacts that are currently blocklisted and were modified after the given date-time, with no list or segment involved.\n',
        ),
        'actionForEmailCampaigns?': type(
          "'openers' | 'nonOpeners' | 'clickers' | 'nonClickers' | 'unsubscribed' | 'hardBounces' | 'softBounces'",
        ).describe(
          '**Mandatory if neither actionForContacts nor actionForSmsCampaigns is passed.** This will export the contacts on the basis of provided action applied on email campaigns. * **openers & nonOpeners** - emailCampaignId is mandatory. Fetch the list of readers / non-readers for a particular email campaign. * **clickers & nonClickers** - emailCampaignId is mandatory. Fetch the list of clickers / non-clickers for a particular email campaign. * **unsubscribed** - emailCampaignId is mandatory. Fetch the list of all unsubscribed (blacklisted via any means) contacts for a particular email campaign. * **hardBounces & softBounces** - emailCampaignId is optional. Fetch the list of hard bounces / soft bounces for a particular / all email campaign(s).\n',
        ),
        'actionForSmsCampaigns?': type("'hardBounces' | 'softBounces' | 'unsubscribed'").describe(
          '**Mandatory if neither actionForContacts nor actionForEmailCampaigns is passed.** This will export the contacts on the basis of provided action applied on sms campaigns. * **unsubscribed** - Fetch the list of all unsubscribed (blacklisted via any means) contacts for all / particular sms campaigns. * **hardBounces & softBounces** - Fetch the list of hard bounces / soft bounces for all / particular sms campaigns.\n',
        ),
        'createdSince?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          'Considered only if **actionForContacts** is passed, ignored otherwise. Exports only the contacts created after the given date-time. The value must be a full RFC 3339 date-time: a date-only value such as `2026-10-01` is rejected, and so is a value without a timezone, so pass either the `Z` suffix or an explicit `+HH:MM` offset.\n',
        ),
        'emailCampaignId?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'Considered only if **actionForEmailCampaigns** is passed, ignored otherwise. **Mandatory if action is one of the following - openers, nonOpeners, clickers, nonClickers, unsubscribed.** The id of the email campaign for which the corresponding action shall be applied in the filter.\n',
          ),
        'listId?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'ID of the list. Considered only if **actionForContacts** is passed. At least one of listId, segmentId, modifiedSince or createdSince must be provided; listId and segmentId cannot be used together.\n',
          ),
        'modifiedSince?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          "Considered only if **actionForContacts** is passed, ignored otherwise. Exports only the contacts modified after the given date-time. The value must be a full RFC 3339 date-time: a date-only value such as `2026-10-01` is rejected, and so is a value without a timezone, so pass either the `Z` suffix or an explicit `+HH:MM` offset. Note that a contact's modification date changes on any update, not only on a subscription change.\n",
        ),
        'segmentId?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'ID of the segment. Considered only if **actionForContacts** is passed. At least one of listId, segmentId, modifiedSince or createdSince must be provided; listId and segmentId cannot be used together.\n',
          ),
        'smsCampaignId?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'Considered only if **actionForSmsCampaigns** is passed, ignored otherwise. The id of sms campaign for which the corresponding action shall be applied in the filter.\n',
          ),
      }).describe('Set the filter for the contacts to be exported.\n'),
      'disableNotification?': type('boolean').describe(
        'To avoid generating the email notification upon contact export, pass **true**',
      ),
      'exportAttributes?': type('string[]').describe(
        "List of all the attributes that you want to export. **These attributes must be present in your contact database. It is required if exportMandatoryAttributes is set false. ** For example: **['fname', 'lname', 'email']**\n",
      ),
      'exportMandatoryAttributes?': type('boolean').describe(
        'To export mandatory attributes like EMAIL, ADDED_TIME, MODIFIED_TIME',
      ),
      'exportMetadata?': type('string[]').describe(
        'Export metadata of contacts such as _listIds, ADDED_TIME, MODIFIED_TIME.',
      ),
      'exportDateInUTC?': type('boolean').describe(
        'Specifies whether the date fields createdAt, modifiedAt in the exported data should be returned in UTC format.',
      ),
      'exportSubscriptionStatus?': type('string[]').describe(
        'Export subscription status of contacts for email & sms marketting. Pass email_marketing to obtain the marketing email subscription status & sms_marketing to retrieve the marketing SMS status of the contact.',
      ),
      'notifyUrl?': type('string.url').describe(
        'Webhook that will be called once the export process is finished. For reference, https://help.brevo.com/hc/en-us/articles/360007666479',
      ),
    }),
  )
  .output(
    type({
      processId: type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('Id of the process created'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getContactsFolders = os
  .route({
    method: 'GET',
    path: '/contacts/folders',
    tags: ['Contacts'],
    summary: 'Get all folders',
    description:
      "<Note>Ongoing changes for this endpoint\nWe're dropping support for the response attributes totalSubscribers and totalBlacklisted.\nThese are non breaking changes.\nThe default value for the attributes will be 0.\nThe uniqueSubscribers field is deprecated</Note>",
    successDescription: 'Folders informations',
  })
  .input(
    type({
      'limit?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
        .narrow((data, ctx) => data <= 50n || ctx.mustBe('at most 50')),
      'offset?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'sort?': type("'asc' | 'desc'"),
    }),
  )
  .output(
    type({
      'count?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('Number of folders available in your account'),
      'folders?': type(GetFolderSchema).array(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postContactsFolders = os
  .route({
    method: 'POST',
    path: '/contacts/folders',
    tags: ['Contacts'],
    summary: 'Create a folder',
    description:
      'Create a new folder to organize your contact lists. Folders serve as containers for grouping related lists together. The folder name is required and must be provided in the request body.',
    successStatus: 201,
    successDescription: 'successfully created',
  })
  .input(CreateUpdateFolderSchema)
  .output(
    type({
      id: type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('ID of the object created'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getContactsFoldersFolderId = os
  .route({
    method: 'GET',
    path: '/contacts/folders/{folderId}',
    tags: ['Contacts'],
    summary: "Returns a folder's details",
    description:
      "<Note>Ongoing changes for this endpoint.\nWe're dropping support for the response attributes totalSubscribers and totalBlacklisted.\nThese are non breaking changes. The default value for the attributes will be 0.</Note>",
    successDescription: 'Folder details',
  })
  .input(
    type({
      folderId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    }),
  )
  .output(GetFolderSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putContactsFoldersFolderId = os
  .route({
    method: 'PUT',
    path: '/contacts/folders/{folderId}',
    tags: ['Contacts'],
    summary: 'Update a folder',
    description:
      'Update the name of an existing folder identified by its ID. The new folder name must be provided in the request body. Returns a 404 error if the folder ID does not exist.',
    successStatus: 204,
    successDescription: 'Folder updated',
  })
  .input(
    type({
      folderId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'name?': type('string').describe('Name of the folder'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteContactsFoldersFolderId = os
  .route({
    method: 'DELETE',
    path: '/contacts/folders/{folderId}',
    tags: ['Contacts'],
    summary: 'Delete a folder (and all its lists)',
    description:
      'Permanently delete a folder identified by its ID. Deleting a folder will also delete all the contact lists contained within it. This action cannot be undone.',
    successStatus: 204,
    successDescription: 'Folder deleted',
  })
  .input(
    type({
      folderId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getContactsFoldersFolderIdLists = os
  .route({
    method: 'GET',
    path: '/contacts/folders/{folderId}/lists',
    tags: ['Contacts'],
    summary: 'Get lists in a folder',
    description:
      "<Note>Ongoing changes for this endpoint.\nWe're dropping support for the response attributes totalSubscribers and totalBlacklisted.\nThese are non breaking changes. The default value for the attributes will be 0.</Note>",
    successDescription: "Folder's Lists details",
  })
  .input(
    type({
      folderId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'limit?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
        .narrow((data, ctx) => data <= 50n || ctx.mustBe('at most 50')),
      'offset?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'sort?': type("'asc' | 'desc'"),
    }),
  )
  .output(
    type({
      'count?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('Number of lists in the folder'),
      'lists?': type(GetListSchema).array(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postContactsImport = os
  .route({
    method: 'POST',
    path: '/contacts/import',
    tags: ['Contacts'],
    summary: 'Import contacts',
    description:
      "It returns the background process ID which on completion calls the notify URL that you have set in the input. **Note**: - Any contact attribute that doesn't exist in your account will be ignored at import end.\n",
    successStatus: 202,
    successDescription: 'process id created',
  })
  .input(
    type({
      'disableNotification?': type('boolean').describe('To disable email notification'),
      'emailBlacklist?': type('boolean').describe('To blacklist all the contacts for email'),
      'emptyContactsAttributes?': type('boolean').describe(
        'To facilitate the choice to erase any attribute of the existing contacts with empty value. emptyContactsAttributes = true means the empty fields in your import will erase any attribute that currently contain data in Brevo, & emptyContactsAttributes = false means the empty fields will not affect your existing data ( **only available if `updateExistingContacts` set to true **)\n',
      ),
      'fileBody?': type('string').describe(
        '**Mandatory if fileUrl and jsonBody is not defined.** CSV content to be imported. Use semicolon to separate multiple attributes. **Maximum allowed file body size is 10MB** . However we recommend a safe limit of around 8 MB to avoid the issues caused due to increase of file body size while parsing. Please use fileUrl instead to import bigger files.\n',
      ),
      'fileUrl?': type('string.url').describe(
        '**Mandatory if fileBody and jsonBody is not defined.** URL of the file to be imported (**no local file**). Possible file formats: #### .txt, .csv, .json\n',
      ),
      'jsonBody?': type(
        type({
          'attributes?': type('unknown').describe('List of attributes to be imported'),
          'email?': 'string',
        }),
      )
        .array()
        .describe(
          '**Mandatory if fileUrl and fileBody is not defined.** JSON content to be imported. **Maximum allowed json body size is 10MB** . However we recommend a safe limit of around 8 MB to avoid the issues caused due to increase of json body size while parsing. Please use fileUrl instead to import bigger files.\n',
        ),
      'listIds?': type(
        type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('List Id in which the contacts shall be imported'),
      )
        .array()
        .describe(
          '**Mandatory if newList is not defined.** Ids of the lists in which the contacts shall be imported. For example, **[2, 4, 7]**.\n',
        ),
      'consentGroupIds?': type(
        type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('Consent group Id'),
      )
        .array()
        .describe(
          '**Optional.** Ids of the consent groups to which all imported contacts will be added. Requires consent groups to be enabled for the organisation. For example, **[1, 3]**.\n',
        ),
      'newList?': type({
        'folderId?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'Id of the folder where this new list shall be created. **Mandatory if listName is not empty**\n',
          ),
        'listName?': type('string').describe(
          'List with listName will be created first and users will be imported in it. **Mandatory if listIds is empty**.\n',
        ),
      }).describe(
        'To create a new list and import the contacts into it, pass the listName and an optional folderId.',
      ),
      'notifyUrl?': type('string.url').describe(
        'URL that will be called once the import process is finished. For reference, https://help.brevo.com/hc/en-us/articles/360007666479',
      ),
      'smsBlacklist?': type('boolean').describe('To blacklist all the contacts for sms'),
      'updateExistingContacts?': type('boolean').describe(
        'To facilitate the choice to update the existing contacts',
      ),
    }),
  )
  .output(
    type({
      processId: type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('Id of the process created'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getContactsLists = os
  .route({
    method: 'GET',
    path: '/contacts/lists',
    tags: ['Contacts'],
    summary: 'Get all the lists',
    description:
      "<Note>Ongoing changes for this endpoint.\nWe're dropping support for the response attributes totalSubscribers and totalBlacklisted.\nThese are non breaking changes. The default value for the attributes will be 0.</Note>",
    successDescription: 'Lists informations',
  })
  .input(
    type({
      'limit?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
        .narrow((data, ctx) => data <= 50n || ctx.mustBe('at most 50')),
      'offset?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'sort?': type("'asc' | 'desc'"),
    }),
  )
  .output(
    type({
      'count?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('Number of lists in your account'),
      'lists?': type(
        type(GetListSchema).and(
          type({
            folderId: type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe('ID of the folder'),
          }),
        ),
      )
        .array()
        .describe('Listing of all the lists available in your account'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postContactsLists = os
  .route({
    method: 'POST',
    path: '/contacts/lists',
    tags: ['Contacts'],
    summary: 'Create a list',
    description:
      'Create a new contact list inside a specified folder. Both the list name and the parent folder ID are required. The newly created list will be empty and ready to receive contacts via the add contacts endpoint.',
    successStatus: 201,
    successDescription: 'successfully created',
  })
  .input(
    type({
      folderId: type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('Id of the parent folder in which this list is to be created'),
      name: type('string').describe('Name of the list'),
    }),
  )
  .output(
    type({
      id: type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('ID of the object created'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getContactsListsListId = os
  .route({
    method: 'GET',
    path: '/contacts/lists/{listId}',
    tags: ['Contacts'],
    summary: "Get a list's details",
    description:
      'Retrieve the details of a specific contact list by its ID, including its name, folder ID, creation date, subscriber counts, and campaign statistics. You can optionally filter campaign statistics by providing startDate and endDate parameters (both must be used together in YYYY-MM-DD format).',
    successDescription: 'List informations',
  })
  .input(
    type({
      listId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'startDate?': type('string'),
      'endDate?': type('string'),
    }),
  )
  .output(
    type(GetListSchema).and(
      type({
        'campaignStats?': type(
          type({
            campaignId: type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe('ID of the campaign'),
            stats: GetCampaignStatsSchema,
          }),
        ).array(),
        createdAt: type('string').describe(
          'Creation UTC date-time of the list (YYYY-MM-DDTHH:mm:ss.SSSZ)',
        ),
        'dynamicList?': type('boolean').describe(
          'Status telling if the list is dynamic or not (true=dynamic, false=not dynamic)',
        ),
        folderId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('ID of the folder'),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putContactsListsListId = os
  .route({
    method: 'PUT',
    path: '/contacts/lists/{listId}',
    tags: ['Contacts'],
    summary: 'Update a list',
    description:
      'Update an existing contact list identified by its ID. You can update the list name, move it to a different folder by providing a new folderId, or both. Only one of the two parameters (name, folderId) needs to be provided per request.',
    successStatus: 204,
    successDescription: 'List updated',
  })
  .input(
    type({
      listId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'folderId?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe(
          'Id of the folder in which the list is to be moved. Either of the two parameters (name, folderId) can be updated at a time.',
        ),
      'name?': type('string').describe(
        'Name of the list. Either of the two parameters (name, folderId) can be updated at a time.',
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteContactsListsListId = os
  .route({
    method: 'DELETE',
    path: '/contacts/lists/{listId}',
    tags: ['Contacts'],
    summary: 'Delete a list',
    description:
      'Permanently delete a contact list identified by its ID. The contacts in the list are not deleted; they are only removed from this list. Returns a 404 error if the list ID does not exist.',
    successStatus: 204,
    successDescription: 'List deleted',
  })
  .input(
    type({
      listId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getContactsListsListIdContacts = os
  .route({
    method: 'GET',
    path: '/contacts/lists/{listId}/contacts',
    tags: ['Contacts'],
    summary: 'Get contacts in a list',
    description:
      'Retrieve all contacts belonging to a specific list, identified by its list ID. Results are paginated with a default of 50 contacts per page (maximum 500) and sorted in descending order of creation. You can optionally filter contacts by their modification date using the modifiedSince parameter.',
    successDescription: 'Contact informations',
  })
  .input(
    type({
      listId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'modifiedSince?': type('string'),
      'limit?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
        .narrow((data, ctx) => data <= 500n || ctx.mustBe('at most 500')),
      'offset?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'sort?': type("'asc' | 'desc'"),
    }),
  )
  .output(GetContactsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postContactsListsListIdContactsAdd = os
  .route({
    method: 'POST',
    path: '/contacts/lists/{listId}/contacts/add',
    tags: ['Contacts'],
    summary: 'Add existing contacts to a list',
    successStatus: 201,
    successDescription:
      'All contacts have been added successfully to the list with details of failed ones',
  })
  .input(
    type({
      listId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    }),
  )
  .output(PostContactInfoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postContactsListsListIdContactsRemove = os
  .route({
    method: 'POST',
    path: '/contacts/lists/{listId}/contacts/remove',
    tags: ['Contacts'],
    summary: 'Delete a contact from a list',
    successStatus: 201,
    successDescription:
      'All contacts have been removed successfully from the list with details of failed ones',
  })
  .input(
    type({
      listId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    }),
  )
  .output(PostContactInfoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getContactsSegments = os
  .route({
    method: 'GET',
    path: '/contacts/segments',
    tags: ['Contacts'],
    summary: 'Get all the segments',
    description:
      'Retrieve all contact segments defined in your Brevo account with support for pagination and sorting. Results default to 10 segments per page (maximum 50) sorted in descending order of creation. Each segment includes its ID, name, category name, and last update timestamp.',
    successDescription: 'Segments informations',
  })
  .input(
    type({
      'limit?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
        .narrow((data, ctx) => data <= 50n || ctx.mustBe('at most 50')),
      'offset?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'sort?': type("'asc' | 'desc'"),
    }),
  )
  .output(
    type({
      'count?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('Number of Segments in your account'),
      'segments?': type(
        type({
          categoryName: type('string').describe('Name of the Segment Category'),
          id: type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe('ID of the segment'),
          segmentName: type('string').describe('Name of the Segment'),
          'updatedAt?': type('string').describe(
            'Last update UTC date-time of the segment (YYYY-MM-DDTHH:mm:ss.SSSZ)',
          ),
        }),
      )
        .array()
        .describe('Listing of all the segments available in your account'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getContactsConsentGroups = os
  .route({
    method: 'GET',
    path: '/contacts/consent-groups',
    tags: ['ConsentGroups'],
    summary: 'List all consent groups',
    description:
      'Returns a paginated list of consent groups for the account.\n\n<Note>This endpoint is only available when the Consent Groups feature is enabled for your account. Returns `403` if the feature is not activated.</Note>',
    successDescription: 'Paginated list of consent groups',
  })
  .input(
    type({
      'limit?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
        .narrow((data, ctx) => data <= 50n || ctx.mustBe('at most 50')),
      'offset?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
      'id?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'name?': type('string'),
      'signupMode?': type("'manual' | 'automatic'"),
    }),
  )
  .output(ConsentGroupsListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postContactsConsentGroups = os
  .route({
    method: 'POST',
    path: '/contacts/consent-groups',
    tags: ['ConsentGroups'],
    summary: 'Create a consent group',
    description:
      'Creates a new consent group for the account.\n\n<Note>This endpoint is only available when the Consent Groups feature is enabled for your account.</Note>',
    successStatus: 201,
    successDescription: 'Consent group created successfully',
  })
  .input(CreateConsentGroupRequestSchema)
  .output(ConsentGroupSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getContactsConsentGroupsId = os
  .route({
    method: 'GET',
    path: '/contacts/consent-groups/{id}',
    tags: ['ConsentGroups'],
    summary: 'Get a consent group',
    description:
      'Returns a single consent group by ID for the account.\n\n<Note>This endpoint is only available when the Consent Groups feature is enabled for your account.</Note>',
    successDescription: 'Consent group details',
  })
  .input(
    type({
      id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    }),
  )
  .output(ConsentGroupSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putContactsConsentGroupsId = os
  .route({
    method: 'PUT',
    path: '/contacts/consent-groups/{id}',
    tags: ['ConsentGroups'],
    summary: 'Update a consent group',
    description:
      'Updates name, description, or signupMode of a consent group. At least one field must be provided.\n\n<Note>This endpoint is only available when the Consent Groups feature is enabled for your account.</Note>',
    successDescription: 'Updated consent group',
  })
  .input(
    type({
      id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'name?': type('string').describe('New name for the consent group (max 255 characters)'),
      'description?': type('string').describe('New description (max 500 characters)'),
      'signupMode?': type("'manual' | 'automatic'").describe('New signup mode'),
    }),
  )
  .output(ConsentGroupSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteContactsConsentGroupsId = os
  .route({
    method: 'DELETE',
    path: '/contacts/consent-groups/{id}',
    tags: ['ConsentGroups'],
    summary: 'Delete a consent group',
    description:
      'Deletes a consent group by ID and removes it from all associated contacts.\n\n<Note>This endpoint is only available when the Consent Groups feature is enabled for your account.</Note>',
    successStatus: 204,
    successDescription: 'Consent group deleted successfully',
  })
  .input(
    type({
      id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getContactsIdentifier = os
  .route({
    method: 'GET',
    path: '/contacts/{identifier}',
    tags: ['Contacts'],
    summary: "Get a contact's details",
    description:
      '<Note>Follow this format when passing a "SMS" phone number as an attribute.\nAccepted Number Formats 91xxxxxxxxxx +91xxxxxxxxxx 0091xxxxxxxxxx</Note>\nThere are 2 ways to get a contact <br><br> Option 1- https://api.brevo.com/v3/contacts/{identifier} <br><br> Option 2- https://api.brevo.com/v3/contacts/{identifier}?identifierType={} <br> <br> Option 1 only works if identifierType is email_id (for EMAIL), phone_id (for SMS) or contact_id (for ID of the contact),where you can directly pass the value of EMAIL, SMS and ID of the contact.   <br><br> Option 2 works for all identifierType, use email_id for EMAIL attribute, phone_id for SMS attribute, contact_id for ID of the contact, ext_id for EXT_ID attribute, whatsapp_id for WHATSAPP attribute, landline_number_id for LANDLINE_NUMBER attribute <br><br>Along with the contact details, this endpoint will show the statistics of contact for the recent 90 days by default. To fetch the earlier statistics, please use Get contact campaign stats ``https://developers.brevo.com/reference/contacts-7#getcontactstats`` endpoint with the appropriate date ranges.',
    successDescription: 'Contact informations',
  })
  .input(
    type({
      identifier: type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type('string'),
          type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'identifierType?': type(
        "'email_id' | 'phone_id' | 'contact_id' | 'ext_id' | 'whatsapp_id' | 'landline_number_id'",
      ),
      'startDate?': type('string'),
      'endDate?': type('string'),
    }),
  )
  .output(
    type(GetContactDetailsSchema).and(
      type({
        statistics: type({
          'clicked?': type(
            type({
              campaignId: type('bigint | number.integer')
                .or(/^-?\d+$/)
                .pipe((data) => BigInt(data))
                .narrow(
                  (data, ctx) =>
                    (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                    ctx.mustBe('an int64'),
                )
                .describe('ID of the campaign which generated the event'),
              links: type(
                type({
                  count: type('bigint | number.integer')
                    .or(/^-?\d+$/)
                    .pipe((data) => BigInt(data))
                    .narrow(
                      (data, ctx) =>
                        (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                        ctx.mustBe('an int64'),
                    )
                    .describe('Number of clicks on this link for the campaign'),
                  eventTime: type('string').describe('UTC date-time of the event'),
                  ip: type('string').describe('IP from which the user has clicked on the link'),
                  url: type('string').describe('URL of the clicked link'),
                }),
              )
                .array()
                .describe('Listing of the clicked links for the campaign'),
            }),
          )
            .array()
            .describe('Listing of the clicks generated by the contact'),
          'complaints?': type(
            type({
              campaignId: type('bigint | number.integer')
                .or(/^-?\d+$/)
                .pipe((data) => BigInt(data))
                .narrow(
                  (data, ctx) =>
                    (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                    ctx.mustBe('an int64'),
                )
                .describe('ID of the campaign which generated the event'),
              eventTime: type('string').describe('UTC date-time of the event'),
            }),
          )
            .array()
            .describe('Listing of the complaints generated by the contact'),
          'delivered?': type(
            type({
              campaignId: type('bigint | number.integer')
                .or(/^-?\d+$/)
                .pipe((data) => BigInt(data))
                .narrow(
                  (data, ctx) =>
                    (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                    ctx.mustBe('an int64'),
                )
                .describe('ID of the campaign which generated the event'),
              eventTime: type('string').describe('UTC date-time of the event'),
            }),
          )
            .array()
            .describe('Listing of the delivered campaign for the contact'),
          'hardBounces?': type(
            type({
              campaignId: type('bigint | number.integer')
                .or(/^-?\d+$/)
                .pipe((data) => BigInt(data))
                .narrow(
                  (data, ctx) =>
                    (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                    ctx.mustBe('an int64'),
                )
                .describe('ID of the campaign which generated the event'),
              eventTime: type('string').describe('UTC date-time of the event'),
            }),
          )
            .array()
            .describe('Listing of the hard bounces generated by the contact'),
          'messagesSent?': type(
            type({
              campaignId: type('bigint | number.integer')
                .or(/^-?\d+$/)
                .pipe((data) => BigInt(data))
                .narrow(
                  (data, ctx) =>
                    (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                    ctx.mustBe('an int64'),
                )
                .describe('ID of the campaign which generated the event'),
              eventTime: type('string').describe('UTC date-time of the event'),
            }),
          )
            .array()
            .describe('Listing of the sent campaign for the contact'),
          'opened?': type(
            type({
              campaignId: type('bigint | number.integer')
                .or(/^-?\d+$/)
                .pipe((data) => BigInt(data))
                .narrow(
                  (data, ctx) =>
                    (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                    ctx.mustBe('an int64'),
                )
                .describe('ID of the campaign which generated the event'),
              count: type('bigint | number.integer')
                .or(/^-?\d+$/)
                .pipe((data) => BigInt(data))
                .narrow(
                  (data, ctx) =>
                    (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                    ctx.mustBe('an int64'),
                )
                .describe('Number of openings for the campaign'),
              eventTime: type('string').describe('UTC date-time of the event'),
              ip: type('string').describe('IP from which the user has opened the email'),
            }),
          )
            .array()
            .describe('Listing of the openings generated by the contact'),
          'softBounces?': type(
            type({
              campaignId: type('bigint | number.integer')
                .or(/^-?\d+$/)
                .pipe((data) => BigInt(data))
                .narrow(
                  (data, ctx) =>
                    (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                    ctx.mustBe('an int64'),
                )
                .describe('ID of the campaign which generated the event'),
              eventTime: type('string').describe('UTC date-time of the event'),
            }),
          )
            .array()
            .describe('Listing of the soft bounces generated by the contact'),
          'transacAttributes?': type(type({}))
            .array()
            .describe('Listing of the transactional attributes for the contact'),
          'unsubscriptions?': type({
            adminUnsubscription: type(
              type({
                eventTime: type('string').describe('UTC date-time of the event'),
                'ip?': type('string').describe('IP from which the user has been unsubscribed'),
              }),
            )
              .array()
              .describe('Contact has been unsubscribed from the administrator'),
            userUnsubscription: type(
              type({
                campaignId: type('bigint | number.integer')
                  .or(/^-?\d+$/)
                  .pipe((data) => BigInt(data))
                  .narrow(
                    (data, ctx) =>
                      (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                      ctx.mustBe('an int64'),
                  )
                  .describe('ID of the campaign which generated the event'),
                eventTime: type('string').describe('UTC date-time of the event'),
                'ip?': type('string').describe('IP from which the user has unsubscribed'),
              }),
            )
              .array()
              .describe('Contact unsubscribe via unsubscription link in a campaign'),
          }).describe('Listing of the unsubscription for the contact'),
        }).describe('Campaign statistics of the contact'),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putContactsIdentifier = os
  .route({
    method: 'PUT',
    path: '/contacts/{identifier}',
    tags: ['Contacts'],
    summary: 'Update a contact',
    description:
      '<Note>Follow this format when passing a "SMS" phone number as an attribute.\nAccepted Number Formats 91xxxxxxxxxx +91xxxxxxxxxx 0091xxxxxxxxxx</Note>\nThere are 2 ways to update a contact <br><br> Option 1- https://api.brevo.com/v3/contacts/{identifier} <br><br> Option 2- https://api.brevo.com/v3/contacts/{identifier}?identifierType={} <br> <br> Option 1 only works if identifierType is email_id (for EMAIL) or contact_id (for ID of the contact),where you can directly pass the value of EMAIL and ID of the contact.   <br><br> Option 2 works for all identifierType, use email_id for EMAIL attribute, contact_id for ID of the contact, ext_id for EXT_ID attribute, phone_id for SMS attribute, whatsapp_id for WHATSAPP attribute, landline_number_id for LANDLINE_NUMBER attribute',
    successStatus: 204,
    successDescription: 'Contact updated',
  })
  .input(
    type({
      identifier: type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type('string'),
          type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'identifierType?': type(
        "'email_id' | 'contact_id' | 'ext_id' | 'phone_id' | 'whatsapp_id' | 'landline_number_id'",
      ),
      'attributes?': type({ '[string]': 'number | string | boolean | string[]' }).describe(
        'Pass the set of attributes to be updated. **These attributes must be present in your account**. To update existing email address of a contact with the new one please pass EMAIL in attributes. For example, **{ "EMAIL":"newemail@domain.com", "FNAME":"Ellie", "LNAME":"Roger", "COUNTRIES":["India","China"]}**. The attribute\'s parameter should be passed in capital letter while updating a contact. Values that don\'t match the attribute type (e.g. text or string in a date attribute) will be ignored .Keep in mind transactional attributes can be updated the same way as normal attributes. Mobile Number in **SMS** field should be passed with proper country code. For example: **{"SMS":"+91xxxxxxxxxx"} or {"SMS":"0091xxxxxxxxxx"}**\n',
      ),
      'emailBlacklisted?': type('boolean').describe(
        'Set/unset this field to blacklist/allow the contact for emails (emailBlacklisted = true)',
      ),
      'ext_id?': type('string').describe('Pass your own Id to update ext_id of a contact.'),
      'listIds?': type(
        type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('Id of the list to add the contact to'),
      )
        .array()
        .describe('Ids of the lists to add the contact to'),
      'smsBlacklisted?': type('boolean').describe(
        'Set/unset this field to blacklist/allow the contact for SMS (smsBlacklisted = true)',
      ),
      'smtpBlacklistSender?': type('string.email[]').describe(
        'transactional email forbidden sender for contact. Use only for email Contact',
      ),
      'unlinkListIds?': type(
        type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('Id of the list to remove the contact from'),
      )
        .array()
        .describe('Ids of the lists to remove the contact from'),
      'forceMerge?': type('boolean').describe(
        'When true, if the contact being updated shares an identifier (email, SMS, ext_id, whatsapp, landline) with an existing contact, the two contacts are force-merged. The contact with the most recent `last_modified` timestamp is retained; the other is deleted. When false (default), a 4xx error is returned on identifier conflict.',
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteContactsIdentifier = os
  .route({
    method: 'DELETE',
    path: '/contacts/{identifier}',
    tags: ['Contacts'],
    summary: 'Delete a contact',
    description:
      'There are 2 ways to delete a contact <br><br> Option 1- https://api.brevo.com/v3/contacts/{identifier} <br><br> Option 2- https://api.brevo.com/v3/contacts/{identifier}?identifierType={} <br> <br> Option 1 only works if identifierType is email_id (for EMAIL) or contact_id (for ID of the contact),where you can directly pass the value of EMAIL and ID of the contact.   <br><br> Option 2 works for all identifierType, use email_id for EMAIL attribute, contact_id for ID of the contact, ext_id for EXT_ID attribute, phone_id for SMS attribute, whatsapp_id for WHATSAPP attribute, landline_number_id for LANDLINE_NUMBER attribute.',
    successStatus: 204,
    successDescription: 'Contact deleted',
  })
  .input(
    type({
      identifier: type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type('string'),
          type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'identifierType?': type(
        "'email_id' | 'contact_id' | 'ext_id' | 'phone_id' | 'whatsapp_id' | 'landline_number_id'",
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getContactsIdentifierCampaignStats = os
  .route({
    method: 'GET',
    path: '/contacts/{identifier}/campaignStats',
    tags: ['Contacts'],
    summary: "Get email campaigns' statistics for a contact",
    description:
      'Retrieve email campaign statistics for a specific contact identified by email address or numeric ID. Statistics include messages sent, opens, clicks, hard/soft bounces, deliveries, unsubscriptions, complaints, and transactional attributes. By default, data covers the last 90 days; use startDate and endDate parameters (YYYY-MM-DD) to specify a custom range with a maximum span of 90 days.',
    successDescription: 'Contact campaign statistics informations',
  })
  .input(
    type({
      identifier: type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type('string'),
          type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'startDate?': type('string'),
      'endDate?': type('string'),
    }),
  )
  .output(
    type({
      'clicked?': type(
        type({
          campaignId: type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe('ID of the campaign which generated the event'),
          links: type(
            type({
              count: type('bigint | number.integer')
                .or(/^-?\d+$/)
                .pipe((data) => BigInt(data))
                .narrow(
                  (data, ctx) =>
                    (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                    ctx.mustBe('an int64'),
                )
                .describe('Number of clicks on this link for the campaign'),
              eventTime: type('string').describe('UTC date-time of the event'),
              ip: type('string').describe('IP from which the user has clicked on the link'),
              url: type('string').describe('URL of the clicked link'),
            }),
          ).array(),
        }),
      ).array(),
      'complaints?': type(
        type({
          campaignId: type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe('ID of the campaign which generated the event'),
          eventTime: type('string').describe('UTC date-time of the event'),
        }),
      ).array(),
      'delivered?': type(
        type({
          campaignId: type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe('ID of the campaign which generated the event'),
          eventTime: type('string').describe('UTC date-time of the event'),
        }),
      ).array(),
      'hardBounces?': type(
        type({
          campaignId: type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe('ID of the campaign which generated the event'),
          eventTime: type('string').describe('UTC date-time of the event'),
        }),
      ).array(),
      'messagesSent?': type(
        type({
          campaignId: type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe('ID of the campaign which generated the event'),
          eventTime: type('string').describe('UTC date-time of the event'),
        }),
      ).array(),
      'opened?': type(
        type({
          campaignId: type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe('ID of the campaign which generated the event'),
          count: type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe('Number of openings of the campaign'),
          eventTime: type('string').describe('UTC date-time of the event'),
          ip: type('string').describe('IP from which the user has opened the campaign'),
        }),
      ).array(),
      'softBounces?': type(
        type({
          campaignId: type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe('ID of the campaign which generated the event'),
          eventTime: type('string').describe('UTC date-time of the event'),
        }),
      ).array(),
      'transacAttributes?': type(
        type({
          orderDate: type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ).describe('Date of the order'),
          orderId: type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe('ID of the order'),
          orderPrice: type('number')
            .atLeast(-3.4028234663852886e38)
            .atMost(3.4028234663852886e38)
            .describe('Price of the order'),
        }),
      ).array(),
      'unsubscriptions?': type({
        adminUnsubscription: type(
          type({
            eventTime: type('string').describe('UTC date-time of the event'),
            'ip?': type('string').describe('IP from which the user has been unsubscribed'),
          }),
        )
          .array()
          .describe('Contact has been unsubscribed from the administrator'),
        userUnsubscription: type(
          type({
            campaignId: type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe('ID of the campaign which generated the event'),
            eventTime: type('string').describe('UTC date-time of the event'),
            'ip?': type('string').describe('IP from which the user has unsubscribed'),
          }),
        )
          .array()
          .describe('Contact has unsubscribed via the unsubscription link in the email'),
      }),
    }).describe('Campaign Statistics for the contact'),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
