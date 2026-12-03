import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  ActivitiesFilterSchema,
  ActivityAttendeeSchema,
  AddressSchema,
  BankAccountSchema,
  CompaniesFilterSchema,
  CompaniesSortSchema,
  ContactsFilterSchema,
  ContactsSortSchema,
  CreateActivityResponseSchema,
  CreateCompanyResponseSchema,
  CreateContactResponseSchema,
  CreateLeadResponseSchema,
  CreateNoteResponseSchema,
  CreateOpportunityResponseSchema,
  CreatePipelineResponseSchema,
  CreateUserResponseSchema,
  CurrencySchema,
  CustomFieldSchema,
  DeleteActivityResponseSchema,
  DeleteCompanyResponseSchema,
  DeleteContactResponseSchema,
  DeleteLeadResponseSchema,
  DeleteNoteResponseSchema,
  DeleteOpportunityResponseSchema,
  DeletePipelineResponseSchema,
  DeleteUserResponseSchema,
  EmailSchema,
  FirstNameSchema,
  GetActivitiesResponseSchema,
  GetActivityResponseSchema,
  GetCompaniesResponseSchema,
  GetCompanyResponseSchema,
  GetContactResponseSchema,
  GetContactsResponseSchema,
  GetLeadResponseSchema,
  GetLeadsResponseSchema,
  GetNoteResponseSchema,
  GetNotesResponseSchema,
  GetOpportunitiesResponseSchema,
  GetOpportunityResponseSchema,
  GetPipelineResponseSchema,
  GetPipelinesResponseSchema,
  GetUserResponseSchema,
  GetUsersResponseSchema,
  LastNameSchema,
  LeadsFilterSchema,
  LeadsSortSchema,
  OpportunitiesFilterSchema,
  OpportunitiesSortSchema,
  PhoneNumberSchema,
  SocialLinkSchema,
  TagsSchema,
  UpdateActivityResponseSchema,
  UpdateCompanyResponseSchema,
  UpdateContactResponseSchema,
  UpdateLeadResponseSchema,
  UpdateNoteResponseSchema,
  UpdateOpportunityResponseSchema,
  UpdatePipelineResponseSchema,
  UpdateUserResponseSchema,
  WebsiteSchema,
} from '../components'

export const getCrmActivities = os
  .route({
    method: 'GET',
    path: '/crm/activities',
    tags: ['Activities'],
    summary: 'List activities',
    description: 'List activities',
    successDescription: 'Activities',
  })
  .input(
    type({
      'raw?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'cursor?': type('string | null'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 200'),
      'filter?': ActivitiesFilterSchema,
      'fields?': type('string | null'),
    }),
  )
  .output(GetActivitiesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCrmActivities = os
  .route({
    method: 'POST',
    path: '/crm/activities',
    tags: ['Activities'],
    summary: 'Create activity',
    description: 'Create activity',
    successStatus: 201,
    successDescription: 'Activity created',
  })
  .input(
    type({
      'raw?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'account_id?': type('string | null'),
      'activity_date?': type('string | null'),
      'activity_datetime?': type('string | null'),
      'all_day_event?': type('boolean'),
      'archived?': type('boolean'),
      'asset_id?': type('string | null'),
      'attendees?': type(ActivityAttendeeSchema).array(),
      'campaign_id?': type('string | null'),
      'case_id?': type('string | null'),
      'child?': type('boolean'),
      'company_id?': type('string | null'),
      'contact_id?': type('string | null'),
      'contract_id?': type('string | null'),
      'created_at?': type('string'),
      'created_by?': type('string | null'),
      'custom_fields?': type(CustomFieldSchema).array(),
      'custom_object_id?': type('string | null'),
      'deleted?': type('boolean'),
      'description?': type('string | null'),
      'done?': type('boolean').describe('Whether the Activity is done or not'),
      'downstream_id?': type('string | null').describe('The third-party API ID of original entity'),
      'duration_minutes?': type('number.integer | null'),
      'duration_seconds?': type('number.integer >= 0 | null'),
      'end_date?': type('string | null'),
      'end_datetime?': type('string | null'),
      'event_sub_type?': type('string | null'),
      'group_event?': type('boolean'),
      'group_event_type?': type('string | null'),
      'id?': type('string'),
      'lead_id?': type('string | null'),
      'location?': type('string | null'),
      'location_address?': AddressSchema,
      'note?': type('string | null'),
      'opportunity_id?': type('string | null'),
      'owner_id?': type('string | null'),
      'private?': type('boolean'),
      'product_id?': type('string | null'),
      'recurrent?': type('boolean'),
      'reminder_datetime?': type('string | null'),
      'reminder_set?': type('boolean | null'),
      'show_as?': type("'free' | 'busy'"),
      'solution_id?': type('string | null'),
      'start_datetime?': type('string | null'),
      'title?': type('string | null'),
      type: type(
        "'call' | 'meeting' | 'email' | 'note' | 'task' | 'deadline' | 'send-letter' | 'send-quote' | 'other'",
      ),
      'updated_at?': type('string'),
      'updated_by?': type('string | null'),
      'user_id?': type('string | null'),
      'video_conference_id?': type('string'),
      'video_conference_url?': type('string'),
    }),
  )
  .output(CreateActivityResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCrmActivitiesId = os
  .route({
    method: 'GET',
    path: '/crm/activities/{id}',
    tags: ['Activities'],
    summary: 'Get activity',
    description: 'Get activity',
    successDescription: 'Activity',
  })
  .input(
    type({
      id: type('string'),
      'raw?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'fields?': type('string | null'),
    }),
  )
  .output(GetActivityResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteCrmActivitiesId = os
  .route({
    method: 'DELETE',
    path: '/crm/activities/{id}',
    tags: ['Activities'],
    summary: 'Delete activity',
    description: 'Delete activity',
    successDescription: 'Activity deleted',
  })
  .input(
    type({
      id: type('string'),
      'raw?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(DeleteActivityResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchCrmActivitiesId = os
  .route({
    method: 'PATCH',
    path: '/crm/activities/{id}',
    tags: ['Activities'],
    summary: 'Update activity',
    description: 'Update activity',
    successDescription: 'Activity updated',
  })
  .input(
    type({
      id: type('string'),
      'raw?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'account_id?': type('string | null'),
      'activity_date?': type('string | null'),
      'activity_datetime?': type('string | null'),
      'all_day_event?': type('boolean'),
      'archived?': type('boolean'),
      'asset_id?': type('string | null'),
      'attendees?': type(ActivityAttendeeSchema).array(),
      'campaign_id?': type('string | null'),
      'case_id?': type('string | null'),
      'child?': type('boolean'),
      'company_id?': type('string | null'),
      'contact_id?': type('string | null'),
      'contract_id?': type('string | null'),
      'created_at?': type('string'),
      'created_by?': type('string | null'),
      'custom_fields?': type(CustomFieldSchema).array(),
      'custom_object_id?': type('string | null'),
      'deleted?': type('boolean'),
      'description?': type('string | null'),
      'done?': type('boolean').describe('Whether the Activity is done or not'),
      'downstream_id?': type('string | null').describe('The third-party API ID of original entity'),
      'duration_minutes?': type('number.integer | null'),
      'duration_seconds?': type('number.integer >= 0 | null'),
      'end_date?': type('string | null'),
      'end_datetime?': type('string | null'),
      'event_sub_type?': type('string | null'),
      'group_event?': type('boolean'),
      'group_event_type?': type('string | null'),
      'lead_id?': type('string | null'),
      'location?': type('string | null'),
      'location_address?': AddressSchema,
      'note?': type('string | null'),
      'opportunity_id?': type('string | null'),
      'owner_id?': type('string | null'),
      'private?': type('boolean'),
      'product_id?': type('string | null'),
      'recurrent?': type('boolean'),
      'reminder_datetime?': type('string | null'),
      'reminder_set?': type('boolean | null'),
      'show_as?': type("'free' | 'busy'"),
      'solution_id?': type('string | null'),
      'start_datetime?': type('string | null'),
      'title?': type('string | null'),
      type: type(
        "'call' | 'meeting' | 'email' | 'note' | 'task' | 'deadline' | 'send-letter' | 'send-quote' | 'other'",
      ),
      'updated_at?': type('string'),
      'updated_by?': type('string | null'),
      'user_id?': type('string | null'),
      'video_conference_id?': type('string'),
      'video_conference_url?': type('string'),
    }),
  )
  .output(UpdateActivityResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCrmCompanies = os
  .route({
    method: 'GET',
    path: '/crm/companies',
    tags: ['Companies'],
    summary: 'List companies',
    description: 'List companies',
    successDescription: 'Companies',
  })
  .input(
    type({
      'raw?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'cursor?': type('string | null'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 200'),
      'filter?': CompaniesFilterSchema,
      'sort?': CompaniesSortSchema,
      'fields?': type('string | null'),
    }),
  )
  .output(GetCompaniesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCrmCompanies = os
  .route({
    method: 'POST',
    path: '/crm/companies',
    tags: ['Companies'],
    summary: 'Create company',
    description: 'Create company',
    successStatus: 201,
    successDescription: 'Company created',
  })
  .input(
    type({
      'raw?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'abn_branch?': type('string | null').describe(
        'An ABN Branch (also known as a GST Branch) is used if part of your business needs to account for GST separately from its parent entity.',
      ),
      'abn_or_tfn?': type('string | null').describe(
        'An ABN is necessary for operating a business, while a TFN (Tax File Number) is required for any person working in Australia.',
      ),
      'acn?': type('string | null').describe(
        'The Australian Company Number (ACN) is a nine digit number with the last digit being a check digit calculated using a modified modulus 10 calculation. ASIC has adopted a convention of always printing and displaying the ACN in the format XXX XXX XXX; three blocks of three characters, each block separated by a blank.',
      ),
      'addresses?': type(AddressSchema).array(),
      'annual_revenue?': type('string | null').describe('Annual revenue'),
      'bank_accounts?': type(BankAccountSchema).array(),
      'birthday?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      )
        .or('null')
        .describe('The date of birth of the person.'),
      'created_at?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'created_by?': type('string | null'),
      'currency?': CurrencySchema,
      'custom_fields?': type(CustomFieldSchema).array(),
      'deleted?': type('boolean'),
      'description?': type('string | null'),
      'emails?': type(EmailSchema).array(),
      'fax?': type('string | null'),
      'first_name?': FirstNameSchema,
      'id?': type('string'),
      'image?': type('string | null'),
      'industry?': type('string | null').describe('Industry'),
      'interaction_count?': type('number.integer | null'),
      'last_activity_at?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      'last_name?': LastNameSchema,
      name: type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      'number_of_employees?': type('string | null').describe('Number of employees'),
      'owner_id?': type('string'),
      'ownership?': type('string | null').describe('Ownership'),
      'parent_id?': type('string').describe('Parent ID'),
      'payee_number?': type('string | null'),
      'phone_numbers?': type(PhoneNumberSchema).array(),
      'read_only?': type('boolean | null'),
      'row_type?': type({ 'id?': 'string', 'name?': 'string' }),
      'sales_tax_number?': type('string | null'),
      'salutation?': type('string | null').describe(
        "A formal salutation for the person. For example, 'Mr', 'Mrs'",
      ),
      'social_links?': type(SocialLinkSchema).array(),
      'status?': type('string | null'),
      'tags?': TagsSchema,
      'updated_at?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'updated_by?': type('string | null'),
      'vat_number?': type('string | null').describe('VAT number'),
      'websites?': type(WebsiteSchema).array(),
    }),
  )
  .output(CreateCompanyResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCrmCompaniesId = os
  .route({
    method: 'GET',
    path: '/crm/companies/{id}',
    tags: ['Companies'],
    summary: 'Get company',
    description: 'Get company',
    successDescription: 'Company',
  })
  .input(
    type({
      id: type('string'),
      'raw?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'fields?': type('string | null'),
    }),
  )
  .output(GetCompanyResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteCrmCompaniesId = os
  .route({
    method: 'DELETE',
    path: '/crm/companies/{id}',
    tags: ['Companies'],
    summary: 'Delete company',
    description: 'Delete company',
    successDescription: 'Company deleted',
  })
  .input(
    type({
      id: type('string'),
      'raw?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(DeleteCompanyResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchCrmCompaniesId = os
  .route({
    method: 'PATCH',
    path: '/crm/companies/{id}',
    tags: ['Companies'],
    summary: 'Update company',
    description: 'Update company',
    successDescription: 'Company updated',
  })
  .input(
    type({
      id: type('string'),
      'raw?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'abn_branch?': type('string | null').describe(
        'An ABN Branch (also known as a GST Branch) is used if part of your business needs to account for GST separately from its parent entity.',
      ),
      'abn_or_tfn?': type('string | null').describe(
        'An ABN is necessary for operating a business, while a TFN (Tax File Number) is required for any person working in Australia.',
      ),
      'acn?': type('string | null').describe(
        'The Australian Company Number (ACN) is a nine digit number with the last digit being a check digit calculated using a modified modulus 10 calculation. ASIC has adopted a convention of always printing and displaying the ACN in the format XXX XXX XXX; three blocks of three characters, each block separated by a blank.',
      ),
      'addresses?': type(AddressSchema).array(),
      'annual_revenue?': type('string | null').describe('Annual revenue'),
      'bank_accounts?': type(BankAccountSchema).array(),
      'birthday?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      )
        .or('null')
        .describe('The date of birth of the person.'),
      'created_at?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'created_by?': type('string | null'),
      'currency?': CurrencySchema,
      'custom_fields?': type(CustomFieldSchema).array(),
      'deleted?': type('boolean'),
      'description?': type('string | null'),
      'emails?': type(EmailSchema).array(),
      'fax?': type('string | null'),
      'first_name?': FirstNameSchema,
      'image?': type('string | null'),
      'industry?': type('string | null').describe('Industry'),
      'interaction_count?': type('number.integer | null'),
      'last_activity_at?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      'last_name?': LastNameSchema,
      name: type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      'number_of_employees?': type('string | null').describe('Number of employees'),
      'owner_id?': type('string'),
      'ownership?': type('string | null').describe('Ownership'),
      'parent_id?': type('string').describe('Parent ID'),
      'payee_number?': type('string | null'),
      'phone_numbers?': type(PhoneNumberSchema).array(),
      'read_only?': type('boolean | null'),
      'row_type?': type({ 'id?': 'string', 'name?': 'string' }),
      'sales_tax_number?': type('string | null'),
      'salutation?': type('string | null').describe(
        "A formal salutation for the person. For example, 'Mr', 'Mrs'",
      ),
      'social_links?': type(SocialLinkSchema).array(),
      'status?': type('string | null'),
      'tags?': TagsSchema,
      'updated_at?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'updated_by?': type('string | null'),
      'vat_number?': type('string | null').describe('VAT number'),
      'websites?': type(WebsiteSchema).array(),
    }),
  )
  .output(UpdateCompanyResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCrmContacts = os
  .route({
    method: 'GET',
    path: '/crm/contacts',
    tags: ['Contacts'],
    summary: 'List contacts',
    description: 'List contacts',
    successDescription: 'Contacts',
  })
  .input(
    type({
      'raw?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'cursor?': type('string | null'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 200'),
      'filter?': ContactsFilterSchema,
      'sort?': ContactsSortSchema,
      'fields?': type('string | null'),
    }),
  )
  .output(GetContactsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCrmContacts = os
  .route({
    method: 'POST',
    path: '/crm/contacts',
    tags: ['Contacts'],
    summary: 'Create contact',
    description: 'Create contact',
    successStatus: 201,
    successDescription: 'Contact created',
  })
  .input(
    type({
      'raw?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'active?': type('boolean | null'),
      'addresses?': type(AddressSchema).array(),
      'birthday?': type('string | null'),
      'company_id?': type('string | null'),
      'company_name?': type('string | null'),
      'created_at?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'current_balance?': type('number | null'),
      'custom_fields?': type(CustomFieldSchema).array(),
      'department?': type('string | null'),
      'description?': type('string | null'),
      'email_domain?': type('string | null'),
      'emails?': type(EmailSchema).array(),
      'fax?': type('string | null'),
      'first_call_at?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      'first_email_at?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      'first_name?': type('string | null'),
      'gender?': type("'male' | 'female' | 'unisex' | null"),
      'id?': type('string'),
      'image?': type('string | null'),
      'language?': type('string | null').describe(
        'language code according to ISO 639-1. For the United States - EN',
      ),
      'last_activity_at?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      'last_name?': type('string | null'),
      'lead_id?': type('string | null'),
      'lead_source?': type('string | null'),
      'middle_name?': type('string | null'),
      name: type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      'owner_id?': type('string | null'),
      'phone_numbers?': type(PhoneNumberSchema).array(),
      'photo_url?': type('string | null').describe('The URL of the photo of a person.'),
      'prefix?': type('string | null'),
      'social_links?': type(SocialLinkSchema).array(),
      'status?': type('string | null'),
      'suffix?': type('string | null'),
      'tags?': TagsSchema,
      'title?': type('string | null'),
      'type?': type("'customer' | 'supplier' | 'employee' | 'personal' | null"),
      'updated_at?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'websites?': type(WebsiteSchema).array(),
    }),
  )
  .output(CreateContactResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCrmContactsId = os
  .route({
    method: 'GET',
    path: '/crm/contacts/{id}',
    tags: ['Contacts'],
    summary: 'Get contact',
    description: 'Get contact',
    successDescription: 'Contact',
  })
  .input(
    type({
      id: type('string'),
      'raw?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'fields?': type('string | null'),
    }),
  )
  .output(GetContactResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteCrmContactsId = os
  .route({
    method: 'DELETE',
    path: '/crm/contacts/{id}',
    tags: ['Contacts'],
    summary: 'Delete contact',
    description: 'Delete contact',
    successDescription: 'Contact deleted',
  })
  .input(
    type({
      id: type('string'),
      'raw?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(DeleteContactResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchCrmContactsId = os
  .route({
    method: 'PATCH',
    path: '/crm/contacts/{id}',
    tags: ['Contacts'],
    summary: 'Update contact',
    description: 'Update contact',
    successDescription: 'Contact updated',
  })
  .input(
    type({
      id: type('string'),
      'raw?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'active?': type('boolean | null'),
      'addresses?': type(AddressSchema).array(),
      'birthday?': type('string | null'),
      'company_id?': type('string | null'),
      'company_name?': type('string | null'),
      'created_at?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'current_balance?': type('number | null'),
      'custom_fields?': type(CustomFieldSchema).array(),
      'department?': type('string | null'),
      'description?': type('string | null'),
      'email_domain?': type('string | null'),
      'emails?': type(EmailSchema).array(),
      'fax?': type('string | null'),
      'first_call_at?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      'first_email_at?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      'first_name?': type('string | null'),
      'gender?': type("'male' | 'female' | 'unisex' | null"),
      'image?': type('string | null'),
      'language?': type('string | null').describe(
        'language code according to ISO 639-1. For the United States - EN',
      ),
      'last_activity_at?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      'last_name?': type('string | null'),
      'lead_id?': type('string | null'),
      'lead_source?': type('string | null'),
      'middle_name?': type('string | null'),
      name: type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      'owner_id?': type('string | null'),
      'phone_numbers?': type(PhoneNumberSchema).array(),
      'photo_url?': type('string | null').describe('The URL of the photo of a person.'),
      'prefix?': type('string | null'),
      'social_links?': type(SocialLinkSchema).array(),
      'status?': type('string | null'),
      'suffix?': type('string | null'),
      'tags?': TagsSchema,
      'title?': type('string | null'),
      'type?': type("'customer' | 'supplier' | 'employee' | 'personal' | null"),
      'updated_at?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'websites?': type(WebsiteSchema).array(),
    }),
  )
  .output(UpdateContactResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCrmLeads = os
  .route({
    method: 'GET',
    path: '/crm/leads',
    tags: ['Leads'],
    summary: 'List leads',
    description: 'List leads',
    successDescription: 'Leads',
  })
  .input(
    type({
      'raw?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'cursor?': type('string | null'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 200'),
      'filter?': LeadsFilterSchema,
      'sort?': LeadsSortSchema,
      'fields?': type('string | null'),
    }),
  )
  .output(GetLeadsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCrmLeads = os
  .route({
    method: 'POST',
    path: '/crm/leads',
    tags: ['Leads'],
    summary: 'Create lead',
    description: 'Create lead',
    successStatus: 201,
    successDescription: 'Lead created',
  })
  .input(
    type({
      'raw?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'addresses?': type(AddressSchema).array(),
      'company_id?': type('string | null'),
      company_name: type('string | null'),
      'contact_id?': type('string | null'),
      'created_at?': type('string'),
      'currency?': CurrencySchema,
      'custom_fields?': type(CustomFieldSchema).array(),
      'description?': type('string | null'),
      'emails?': type(EmailSchema).array(),
      'fax?': type('string | null'),
      'first_name?': type('string | null'),
      'id?': type('string'),
      'language?': type('string | null').describe(
        'language code according to ISO 639-1. For the United States - EN',
      ),
      'last_name?': type('string | null'),
      'lead_source?': type('string | null'),
      'monetary_amount?': type('number | null'),
      name: type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      'owner_id?': type('string'),
      'phone_numbers?': type(PhoneNumberSchema).array(),
      'prefix?': type('string | null'),
      'social_links?': type(SocialLinkSchema).array(),
      'status?': type('string | null'),
      'tags?': TagsSchema,
      'title?': type('string | null'),
      'updated_at?': type('string'),
      'websites?': type(WebsiteSchema).array(),
    }),
  )
  .output(CreateLeadResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCrmLeadsId = os
  .route({
    method: 'GET',
    path: '/crm/leads/{id}',
    tags: ['Leads'],
    summary: 'Get lead',
    description: 'Get lead',
    successDescription: 'Lead',
  })
  .input(
    type({
      id: type('string'),
      'raw?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'fields?': type('string | null'),
    }),
  )
  .output(GetLeadResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteCrmLeadsId = os
  .route({
    method: 'DELETE',
    path: '/crm/leads/{id}',
    tags: ['Leads'],
    summary: 'Delete lead',
    description: 'Delete lead',
    successDescription: 'Lead deleted',
  })
  .input(
    type({
      id: type('string'),
      'raw?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(DeleteLeadResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchCrmLeadsId = os
  .route({
    method: 'PATCH',
    path: '/crm/leads/{id}',
    tags: ['Leads'],
    summary: 'Update lead',
    description: 'Update lead',
    successDescription: 'Lead updated',
  })
  .input(
    type({
      id: type('string'),
      'raw?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'addresses?': type(AddressSchema).array(),
      'company_id?': type('string | null'),
      company_name: type('string | null'),
      'contact_id?': type('string | null'),
      'created_at?': type('string'),
      'currency?': CurrencySchema,
      'custom_fields?': type(CustomFieldSchema).array(),
      'description?': type('string | null'),
      'emails?': type(EmailSchema).array(),
      'fax?': type('string | null'),
      'first_name?': type('string | null'),
      'language?': type('string | null').describe(
        'language code according to ISO 639-1. For the United States - EN',
      ),
      'last_name?': type('string | null'),
      'lead_source?': type('string | null'),
      'monetary_amount?': type('number | null'),
      name: type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      'owner_id?': type('string'),
      'phone_numbers?': type(PhoneNumberSchema).array(),
      'prefix?': type('string | null'),
      'social_links?': type(SocialLinkSchema).array(),
      'status?': type('string | null'),
      'tags?': TagsSchema,
      'title?': type('string | null'),
      'updated_at?': type('string'),
      'websites?': type(WebsiteSchema).array(),
    }),
  )
  .output(UpdateLeadResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCrmNotes = os
  .route({
    method: 'GET',
    path: '/crm/notes',
    tags: ['Notes'],
    summary: 'List notes',
    description: 'List notes',
    successDescription: 'Notes',
  })
  .input(
    type({
      'raw?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'cursor?': type('string | null'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 200'),
      'fields?': type('string | null'),
    }),
  )
  .output(GetNotesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCrmNotes = os
  .route({
    method: 'POST',
    path: '/crm/notes',
    tags: ['Notes'],
    summary: 'Create note',
    description: 'Create note',
    successStatus: 201,
    successDescription: 'Note created',
  })
  .input(
    type({
      'raw?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'active?': type('boolean | null'),
      'company_id?': type('string | null'),
      'contact_id?': type('string | null'),
      'content?': type('string'),
      'created_at?': type('string'),
      'created_by?': type('string | null'),
      'id?': type('string'),
      'lead_id?': type('string | null'),
      'opportunity_id?': type('string | null'),
      'owner_id?': type('string'),
      'title?': type('string'),
      'updated_at?': type('string'),
      'updated_by?': type('string | null'),
    }),
  )
  .output(CreateNoteResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCrmNotesId = os
  .route({
    method: 'GET',
    path: '/crm/notes/{id}',
    tags: ['Notes'],
    summary: 'Get note',
    description: 'Get note',
    successDescription: 'Note',
  })
  .input(
    type({
      id: type('string'),
      'raw?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'fields?': type('string | null'),
    }),
  )
  .output(GetNoteResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteCrmNotesId = os
  .route({
    method: 'DELETE',
    path: '/crm/notes/{id}',
    tags: ['Notes'],
    summary: 'Delete note',
    description: 'Delete note',
    successDescription: 'Note deleted',
  })
  .input(
    type({
      id: type('string'),
      'raw?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(DeleteNoteResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchCrmNotesId = os
  .route({
    method: 'PATCH',
    path: '/crm/notes/{id}',
    tags: ['Notes'],
    summary: 'Update note',
    description: 'Update note',
    successDescription: 'Note updated',
  })
  .input(
    type({
      id: type('string'),
      'raw?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'active?': type('boolean | null'),
      'company_id?': type('string | null'),
      'contact_id?': type('string | null'),
      'content?': type('string'),
      'created_at?': type('string'),
      'created_by?': type('string | null'),
      'lead_id?': type('string | null'),
      'opportunity_id?': type('string | null'),
      'owner_id?': type('string'),
      'title?': type('string'),
      'updated_at?': type('string'),
      'updated_by?': type('string | null'),
    }),
  )
  .output(UpdateNoteResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCrmOpportunities = os
  .route({
    method: 'GET',
    path: '/crm/opportunities',
    tags: ['Opportunities'],
    summary: 'List opportunities',
    description: 'List opportunities',
    successDescription: 'Opportunities',
  })
  .input(
    type({
      'raw?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'cursor?': type('string | null'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 200'),
      'filter?': OpportunitiesFilterSchema,
      'sort?': OpportunitiesSortSchema,
      'fields?': type('string | null'),
    }),
  )
  .output(GetOpportunitiesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCrmOpportunities = os
  .route({
    method: 'POST',
    path: '/crm/opportunities',
    tags: ['Opportunities'],
    summary: 'Create opportunity',
    description: 'Create opportunity',
    successStatus: 201,
    successDescription: 'Opportunity created',
  })
  .input(
    type({
      'raw?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'close_date?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      )
        .or('null')
        .describe(
          'The actual closing date for the opportunity. If close_date is null, the opportunity is not closed yet.',
        ),
      'company_id?': type('string | null').describe(
        'The unique identifier of the company associated with the opportunity.',
      ),
      'company_name?': type('string | null').describe(
        'The name of the company associated with the opportunity.',
      ),
      'contact_id?': type('string | null').describe(
        'The unique identifier of the contact associated with the opportunity.',
      ),
      'contact_ids?': type('string[]').describe(
        'An array of unique identifiers of all contacts associated with the opportunity.',
      ),
      'created_at?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('The date and time when the opportunity was created.'),
      'created_by?': type('string | null').describe(
        'The unique identifier of the user who created the opportunity.',
      ),
      'currency?': CurrencySchema,
      'custom_fields?': type(CustomFieldSchema).array(),
      'date_last_contacted?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      )
        .or('null')
        .describe('The date and time when the opportunity was last contacted.'),
      'date_lead_created?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      )
        .or('null')
        .describe('The date and time when the lead associated with the opportunity was created.'),
      'date_stage_changed?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      )
        .or('null')
        .describe('The date and time when the stage of the opportunity was last changed.'),
      'deleted?': type('boolean').describe('Indicates whether the opportunity has been deleted.'),
      'description?': type('string | null').describe('A description of the opportunity.'),
      'expected_revenue?': type('number | null').describe(
        'The expected revenue from the opportunity',
      ),
      'id?': type('string').describe('A unique identifier for the opportunity.'),
      'interaction_count?': type('number | null').describe(
        'The number of interactions with the opportunity.',
      ),
      'last_activity_at?': type('string | null').describe(
        'The date and time of the last activity associated with the opportunity.',
      ),
      'lead_id?': type('string | null').describe(
        'The unique identifier of the lead associated with the opportunity.',
      ),
      'lead_source?': type('string | null').describe(
        'The source of the lead associated with the opportunity.',
      ),
      'loss_reason?': type('string | null').describe('The reason why the opportunity was lost.'),
      'loss_reason_id?': type('string | null').describe(
        'The unique identifier of the reason why the opportunity was lost.',
      ),
      'monetary_amount?': type('number | null').describe(
        'The monetary value associated with the opportunity',
      ),
      'owner_id?': type('string | null').describe(
        'The unique identifier of the user who owns the opportunity.',
      ),
      'pipeline_id?': type('string | null').describe(
        'The unique identifier of the pipeline associated with the opportunity',
      ),
      'pipeline_stage_id?': type('string | null').describe(
        'The unique identifier of the stage in the pipeline associated with the opportunity.',
      ),
      primary_contact_id: type('string | null').describe(
        'The unique identifier of the primary contact associated with the opportunity.',
      ),
      'priority?': type('string | null').describe('The priority level of the opportunity.'),
      'source_id?': type('string | null').describe(
        'The unique identifier of the source of the opportunity.',
      ),
      'stage_last_changed_at?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      )
        .or('null')
        .describe('The date and time when the stage of the opportunity was last changed.'),
      'status?': type('string | null').describe('The current status of the opportunity.'),
      'status_id?': type('string | null').describe(
        'The unique identifier of the current status of the opportunity.',
      ),
      'tags?': TagsSchema,
      title: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .describe('The title or name of the opportunity.'),
      'type?': type('string | null').describe('The type of the opportunity'),
      'updated_at?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('The date and time when the opportunity was last updated.'),
      'updated_by?': type('string | null').describe(
        'The unique identifier of the user who last updated the opportunity.',
      ),
      'win_probability?': type('number | null').describe(
        'The probability of winning the opportunity, expressed as a percentage.',
      ),
      'won_reason?': type('string | null').describe('The reason why the opportunity was won.'),
      'won_reason_id?': type('string | null').describe(
        'The unique identifier of the reason why the opportunity was won.',
      ),
    }),
  )
  .output(CreateOpportunityResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCrmOpportunitiesId = os
  .route({
    method: 'GET',
    path: '/crm/opportunities/{id}',
    tags: ['Opportunities'],
    summary: 'Get opportunity',
    description: 'Get opportunity',
    successDescription: 'Opportunity',
  })
  .input(
    type({
      id: type('string'),
      'raw?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'fields?': type('string | null'),
    }),
  )
  .output(GetOpportunityResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteCrmOpportunitiesId = os
  .route({
    method: 'DELETE',
    path: '/crm/opportunities/{id}',
    tags: ['Opportunities'],
    summary: 'Delete opportunity',
    description: 'Delete opportunity',
    successDescription: 'Opportunity deleted',
  })
  .input(
    type({
      id: type('string'),
      'raw?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(DeleteOpportunityResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchCrmOpportunitiesId = os
  .route({
    method: 'PATCH',
    path: '/crm/opportunities/{id}',
    tags: ['Opportunities'],
    summary: 'Update opportunity',
    description: 'Update opportunity',
    successDescription: 'Opportunity updated',
  })
  .input(
    type({
      id: type('string'),
      'raw?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'close_date?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      )
        .or('null')
        .describe(
          'The actual closing date for the opportunity. If close_date is null, the opportunity is not closed yet.',
        ),
      'company_id?': type('string | null').describe(
        'The unique identifier of the company associated with the opportunity.',
      ),
      'company_name?': type('string | null').describe(
        'The name of the company associated with the opportunity.',
      ),
      'contact_id?': type('string | null').describe(
        'The unique identifier of the contact associated with the opportunity.',
      ),
      'contact_ids?': type('string[]').describe(
        'An array of unique identifiers of all contacts associated with the opportunity.',
      ),
      'created_at?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('The date and time when the opportunity was created.'),
      'created_by?': type('string | null').describe(
        'The unique identifier of the user who created the opportunity.',
      ),
      'currency?': CurrencySchema,
      'custom_fields?': type(CustomFieldSchema).array(),
      'date_last_contacted?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      )
        .or('null')
        .describe('The date and time when the opportunity was last contacted.'),
      'date_lead_created?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      )
        .or('null')
        .describe('The date and time when the lead associated with the opportunity was created.'),
      'date_stage_changed?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      )
        .or('null')
        .describe('The date and time when the stage of the opportunity was last changed.'),
      'deleted?': type('boolean').describe('Indicates whether the opportunity has been deleted.'),
      'description?': type('string | null').describe('A description of the opportunity.'),
      'expected_revenue?': type('number | null').describe(
        'The expected revenue from the opportunity',
      ),
      'interaction_count?': type('number | null').describe(
        'The number of interactions with the opportunity.',
      ),
      'last_activity_at?': type('string | null').describe(
        'The date and time of the last activity associated with the opportunity.',
      ),
      'lead_id?': type('string | null').describe(
        'The unique identifier of the lead associated with the opportunity.',
      ),
      'lead_source?': type('string | null').describe(
        'The source of the lead associated with the opportunity.',
      ),
      'loss_reason?': type('string | null').describe('The reason why the opportunity was lost.'),
      'loss_reason_id?': type('string | null').describe(
        'The unique identifier of the reason why the opportunity was lost.',
      ),
      'monetary_amount?': type('number | null').describe(
        'The monetary value associated with the opportunity',
      ),
      'owner_id?': type('string | null').describe(
        'The unique identifier of the user who owns the opportunity.',
      ),
      'pipeline_id?': type('string | null').describe(
        'The unique identifier of the pipeline associated with the opportunity',
      ),
      'pipeline_stage_id?': type('string | null').describe(
        'The unique identifier of the stage in the pipeline associated with the opportunity.',
      ),
      primary_contact_id: type('string | null').describe(
        'The unique identifier of the primary contact associated with the opportunity.',
      ),
      'priority?': type('string | null').describe('The priority level of the opportunity.'),
      'source_id?': type('string | null').describe(
        'The unique identifier of the source of the opportunity.',
      ),
      'stage_last_changed_at?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      )
        .or('null')
        .describe('The date and time when the stage of the opportunity was last changed.'),
      'status?': type('string | null').describe('The current status of the opportunity.'),
      'status_id?': type('string | null').describe(
        'The unique identifier of the current status of the opportunity.',
      ),
      'tags?': TagsSchema,
      title: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .describe('The title or name of the opportunity.'),
      'type?': type('string | null').describe('The type of the opportunity'),
      'updated_at?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('The date and time when the opportunity was last updated.'),
      'updated_by?': type('string | null').describe(
        'The unique identifier of the user who last updated the opportunity.',
      ),
      'win_probability?': type('number | null').describe(
        'The probability of winning the opportunity, expressed as a percentage.',
      ),
      'won_reason?': type('string | null').describe('The reason why the opportunity was won.'),
      'won_reason_id?': type('string | null').describe(
        'The unique identifier of the reason why the opportunity was won.',
      ),
    }),
  )
  .output(UpdateOpportunityResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCrmPipelines = os
  .route({
    method: 'GET',
    path: '/crm/pipelines',
    tags: ['Pipelines'],
    summary: 'List pipelines',
    description: 'List pipelines',
    successDescription: 'Pipelines',
  })
  .input(
    type({
      'raw?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'cursor?': type('string | null'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 200'),
      'fields?': type('string | null'),
    }),
  )
  .output(GetPipelinesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCrmPipelines = os
  .route({
    method: 'POST',
    path: '/crm/pipelines',
    tags: ['Pipelines'],
    summary: 'Create pipeline',
    description: 'Create pipeline',
    successStatus: 201,
    successDescription: 'Pipeline created',
  })
  .input(
    type({
      'raw?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'active?': type('boolean'),
      'archived?': type('boolean'),
      'created_at?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('The date and time when the object was created.'),
      'currency?': CurrencySchema,
      'display_order?': type('number.integer'),
      'id?': type('string'),
      name: type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      'stages?': type(
        type({
          'display_order?': 'number.integer',
          'id?': 'string',
          'name?': 'string',
          'value?': 'string',
          'win_probability?': type('number.integer').describe(
            'The expected probability of winning an Opportunity in this Pipeline Stage. Valid values are [0-100].',
          ),
          '+': 'reject',
        }),
      ).array(),
      'updated_at?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      )
        .or('null')
        .describe('The date and time when the object was last updated.'),
      'win_probability_enabled?': type('boolean'),
    }),
  )
  .output(CreatePipelineResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCrmPipelinesId = os
  .route({
    method: 'GET',
    path: '/crm/pipelines/{id}',
    tags: ['Pipelines'],
    summary: 'Get pipeline',
    description: 'Get pipeline',
    successDescription: 'Pipeline',
  })
  .input(
    type({
      id: type('string'),
      'raw?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'fields?': type('string | null'),
    }),
  )
  .output(GetPipelineResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteCrmPipelinesId = os
  .route({
    method: 'DELETE',
    path: '/crm/pipelines/{id}',
    tags: ['Pipelines'],
    summary: 'Delete pipeline',
    description: 'Delete pipeline',
    successDescription: 'Pipeline deleted',
  })
  .input(
    type({
      id: type('string'),
      'raw?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(DeletePipelineResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchCrmPipelinesId = os
  .route({
    method: 'PATCH',
    path: '/crm/pipelines/{id}',
    tags: ['Pipelines'],
    summary: 'Update pipeline',
    description: 'Update pipeline',
    successDescription: 'Pipeline updated',
  })
  .input(
    type({
      id: type('string'),
      'raw?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'active?': type('boolean'),
      'archived?': type('boolean'),
      'created_at?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('The date and time when the object was created.'),
      'currency?': CurrencySchema,
      'display_order?': type('number.integer'),
      name: type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      'stages?': type(
        type({
          'display_order?': 'number.integer',
          'id?': 'string',
          'name?': 'string',
          'value?': 'string',
          'win_probability?': type('number.integer').describe(
            'The expected probability of winning an Opportunity in this Pipeline Stage. Valid values are [0-100].',
          ),
          '+': 'reject',
        }),
      ).array(),
      'updated_at?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      )
        .or('null')
        .describe('The date and time when the object was last updated.'),
      'win_probability_enabled?': type('boolean'),
    }),
  )
  .output(UpdatePipelineResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCrmUsers = os
  .route({
    method: 'GET',
    path: '/crm/users',
    tags: ['Users'],
    summary: 'List users',
    description: 'List users',
    successDescription: 'Users',
  })
  .input(
    type({
      'raw?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'cursor?': type('string | null'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 200'),
      'fields?': type('string | null'),
    }),
  )
  .output(GetUsersResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCrmUsers = os
  .route({
    method: 'POST',
    path: '/crm/users',
    tags: ['Users'],
    summary: 'Create user',
    description: 'Create user',
    successStatus: 201,
    successDescription: 'User created',
  })
  .input(
    type({
      'raw?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'addresses?': type(AddressSchema).array(),
      'company_name?': type('string | null').describe('The name of the company.'),
      'created_at?': type('string'),
      'department?': type('string | null').describe(
        'The department the person is currently in. [Deprecated](https://developers.apideck.com/changelog) in favor of the dedicated department_id and department_name field.',
      ),
      'description?': type('string | null').describe('A description of the object.'),
      'division?': type('string | null').describe(
        'The division the person is currently in. Usually a collection of departments or teams or regions.',
      ),
      emails: type(EmailSchema).array(),
      'employee_number?': type('string | null').describe(
        'An Employee Number, Employee ID or Employee Code, is a unique number that has been assigned to each individual staff member within a company.',
      ),
      'first_name?': FirstNameSchema,
      'id?': type('string'),
      'image?': type('string | null'),
      'language?': type('string | null').describe(
        'language code according to ISO 639-1. For the United States - EN',
      ),
      'last_name?': LastNameSchema,
      'parent_id?': type('string | null'),
      'password?': type('string'),
      'phone_numbers?': type(PhoneNumberSchema).array(),
      'status?': type('string | null'),
      'title?': type('string | null').describe('The job title of the person.'),
      'updated_at?': type('string'),
      'username?': type('string | null'),
    }),
  )
  .output(CreateUserResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCrmUsersId = os
  .route({
    method: 'GET',
    path: '/crm/users/{id}',
    tags: ['Users'],
    summary: 'Get user',
    description: 'Get user',
    successDescription: 'User',
  })
  .input(
    type({
      id: type('string'),
      'raw?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'fields?': type('string | null'),
    }),
  )
  .output(GetUserResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteCrmUsersId = os
  .route({
    method: 'DELETE',
    path: '/crm/users/{id}',
    tags: ['Users'],
    summary: 'Delete user',
    description: 'Delete user',
    successDescription: 'User deleted',
  })
  .input(
    type({
      id: type('string'),
      'raw?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(DeleteUserResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchCrmUsersId = os
  .route({
    method: 'PATCH',
    path: '/crm/users/{id}',
    tags: ['Users'],
    summary: 'Update user',
    description: 'Update user',
    successDescription: 'User updated',
  })
  .input(
    type({
      id: type('string'),
      'raw?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'addresses?': type(AddressSchema).array(),
      'company_name?': type('string | null').describe('The name of the company.'),
      'created_at?': type('string'),
      'department?': type('string | null').describe(
        'The department the person is currently in. [Deprecated](https://developers.apideck.com/changelog) in favor of the dedicated department_id and department_name field.',
      ),
      'description?': type('string | null').describe('A description of the object.'),
      'division?': type('string | null').describe(
        'The division the person is currently in. Usually a collection of departments or teams or regions.',
      ),
      emails: type(EmailSchema).array(),
      'employee_number?': type('string | null').describe(
        'An Employee Number, Employee ID or Employee Code, is a unique number that has been assigned to each individual staff member within a company.',
      ),
      'first_name?': FirstNameSchema,
      'image?': type('string | null'),
      'language?': type('string | null').describe(
        'language code according to ISO 639-1. For the United States - EN',
      ),
      'last_name?': LastNameSchema,
      'parent_id?': type('string | null'),
      'password?': type('string'),
      'phone_numbers?': type(PhoneNumberSchema).array(),
      'status?': type('string | null'),
      'title?': type('string | null').describe('The job title of the person.'),
      'updated_at?': type('string'),
      'username?': type('string | null'),
    }),
  )
  .output(UpdateUserResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
