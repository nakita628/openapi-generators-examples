import { oc } from '@orpc/contract'
import * as v from 'valibot'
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
} from './components'

export const contract = {
  getCrmActivities: oc
    .route({
      method: 'GET',
      path: '/crm/activities',
      tags: ['Activities'],
      summary: 'List activities',
      description: 'List activities',
      successDescription: 'Activities',
    })
    .input(
      v.object({
        raw: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        cursor: v.optional(v.nullable(v.string())),
        limit: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 200 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(200),
              ),
              '20',
            ),
            v.metadata({ default: 20 }),
          ),
        ),
        filter: v.optional(ActivitiesFilterSchema),
        fields: v.optional(v.nullable(v.string())),
      }),
    )
    .output(GetActivitiesResponseSchema),
  postCrmActivities: oc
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
      v.object({
        raw: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        account_id: v.optional(v.pipe(v.nullable(v.string()), v.metadata({ examples: ['12345'] }))),
        activity_date: v.optional(
          v.pipe(v.nullable(v.string()), v.metadata({ examples: ['2021-05-01'] })),
        ),
        activity_datetime: v.optional(
          v.pipe(v.nullable(v.string()), v.metadata({ examples: ['2021-05-01T12:00:00.000Z'] })),
        ),
        all_day_event: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [false] }))),
        archived: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [false] }))),
        asset_id: v.optional(v.pipe(v.nullable(v.string()), v.metadata({ examples: ['12345'] }))),
        attendees: v.optional(v.array(ActivityAttendeeSchema)),
        campaign_id: v.optional(
          v.pipe(v.nullable(v.string()), v.metadata({ examples: ['12345'] })),
        ),
        case_id: v.optional(v.pipe(v.nullable(v.string()), v.metadata({ examples: ['12345'] }))),
        child: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [false] }))),
        company_id: v.optional(v.pipe(v.nullable(v.string()), v.metadata({ examples: ['12345'] }))),
        contact_id: v.optional(v.pipe(v.nullable(v.string()), v.metadata({ examples: ['12345'] }))),
        contract_id: v.optional(
          v.pipe(v.nullable(v.string()), v.metadata({ examples: ['12345'] })),
        ),
        created_at: v.optional(
          v.pipe(
            v.string(),
            v.metadata({ examples: ['2020-09-30T07:43:32.000Z'], readOnly: true }),
          ),
        ),
        created_by: v.optional(
          v.pipe(v.nullable(v.string()), v.metadata({ examples: ['12345'], readOnly: true })),
        ),
        custom_fields: v.optional(v.array(CustomFieldSchema)),
        custom_object_id: v.optional(
          v.pipe(v.nullable(v.string()), v.metadata({ examples: ['12345'] })),
        ),
        deleted: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [false] }))),
        description: v.optional(
          v.pipe(v.nullable(v.string()), v.metadata({ examples: ['More info about the meeting'] })),
        ),
        done: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Whether the Activity is done or not'),
            v.metadata({ examples: [false] }),
          ),
        ),
        downstream_id: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('The third-party API ID of original entity'),
            v.metadata({ examples: ['12345'], readOnly: true }),
          ),
        ),
        duration_minutes: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.number(), v.integer())),
            v.metadata({ examples: [30], readOnly: true }),
          ),
        ),
        duration_seconds: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0))),
            v.metadata({ examples: [1800] }),
          ),
        ),
        end_date: v.optional(
          v.pipe(v.nullable(v.string()), v.metadata({ examples: ['2021-05-01'] })),
        ),
        end_datetime: v.optional(
          v.pipe(v.nullable(v.string()), v.metadata({ examples: ['2021-05-01T12:30:00.000Z'] })),
        ),
        event_sub_type: v.optional(
          v.pipe(v.nullable(v.string()), v.metadata({ examples: ['debrief'] })),
        ),
        group_event: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [true] }))),
        group_event_type: v.optional(
          v.pipe(v.nullable(v.string()), v.metadata({ examples: ['Proposed'] })),
        ),
        id: v.optional(v.pipe(v.string(), v.metadata({ examples: ['12345'], readOnly: true }))),
        lead_id: v.optional(v.pipe(v.nullable(v.string()), v.metadata({ examples: ['12345'] }))),
        location: v.optional(v.pipe(v.nullable(v.string()), v.metadata({ examples: ['Space'] }))),
        location_address: v.optional(AddressSchema),
        note: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.metadata({ examples: ['An internal note about the meeting'] }),
          ),
        ),
        opportunity_id: v.optional(
          v.pipe(v.nullable(v.string()), v.metadata({ examples: ['12345'] })),
        ),
        owner_id: v.optional(v.pipe(v.nullable(v.string()), v.metadata({ examples: ['12345'] }))),
        private: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [true] }))),
        product_id: v.optional(v.pipe(v.nullable(v.string()), v.metadata({ examples: ['12345'] }))),
        recurrent: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [false] }))),
        reminder_datetime: v.optional(
          v.pipe(v.nullable(v.string()), v.metadata({ examples: ['2021-05-01T17:00:00.000Z'] })),
        ),
        reminder_set: v.optional(
          v.pipe(v.nullable(v.boolean()), v.metadata({ examples: [false] })),
        ),
        show_as: v.optional(
          v.pipe(v.picklist(['free', 'busy']), v.metadata({ examples: ['busy'] })),
        ),
        solution_id: v.optional(
          v.pipe(v.nullable(v.string()), v.metadata({ examples: ['12345'] })),
        ),
        start_datetime: v.optional(
          v.pipe(v.nullable(v.string()), v.metadata({ examples: ['2021-05-01T12:00:00.000Z'] })),
        ),
        title: v.optional(v.pipe(v.nullable(v.string()), v.metadata({ examples: ['Meeting'] }))),
        type: v.pipe(
          v.picklist([
            'call',
            'meeting',
            'email',
            'note',
            'task',
            'deadline',
            'send-letter',
            'send-quote',
            'other',
          ]),
          v.metadata({ examples: ['meeting'] }),
        ),
        updated_at: v.optional(
          v.pipe(
            v.string(),
            v.metadata({ examples: ['2020-09-30T07:43:32.000Z'], readOnly: true }),
          ),
        ),
        updated_by: v.optional(
          v.pipe(v.nullable(v.string()), v.metadata({ examples: ['12345'], readOnly: true })),
        ),
        user_id: v.optional(v.pipe(v.nullable(v.string()), v.metadata({ examples: ['12345'] }))),
        video_conference_id: v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['zoom:88120759396'] })),
        ),
        video_conference_url: v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['https://us02web.zoom.us/j/88120759396'] })),
        ),
      }),
    )
    .output(CreateActivityResponseSchema),
  getCrmActivitiesId: oc
    .route({
      method: 'GET',
      path: '/crm/activities/{id}',
      tags: ['Activities'],
      summary: 'Get activity',
      description: 'Get activity',
      successDescription: 'Activity',
    })
    .input(
      v.object({
        id: v.string(),
        raw: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        fields: v.optional(v.nullable(v.string())),
      }),
    )
    .output(GetActivityResponseSchema),
  deleteCrmActivitiesId: oc
    .route({
      method: 'DELETE',
      path: '/crm/activities/{id}',
      tags: ['Activities'],
      summary: 'Delete activity',
      description: 'Delete activity',
      successDescription: 'Activity deleted',
    })
    .input(
      v.object({
        id: v.string(),
        raw: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
      }),
    )
    .output(DeleteActivityResponseSchema),
  patchCrmActivitiesId: oc
    .route({
      method: 'PATCH',
      path: '/crm/activities/{id}',
      tags: ['Activities'],
      summary: 'Update activity',
      description: 'Update activity',
      successDescription: 'Activity updated',
    })
    .input(
      v.object({
        id: v.string(),
        raw: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        account_id: v.optional(v.pipe(v.nullable(v.string()), v.metadata({ examples: ['12345'] }))),
        activity_date: v.optional(
          v.pipe(v.nullable(v.string()), v.metadata({ examples: ['2021-05-01'] })),
        ),
        activity_datetime: v.optional(
          v.pipe(v.nullable(v.string()), v.metadata({ examples: ['2021-05-01T12:00:00.000Z'] })),
        ),
        all_day_event: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [false] }))),
        archived: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [false] }))),
        asset_id: v.optional(v.pipe(v.nullable(v.string()), v.metadata({ examples: ['12345'] }))),
        attendees: v.optional(v.array(ActivityAttendeeSchema)),
        campaign_id: v.optional(
          v.pipe(v.nullable(v.string()), v.metadata({ examples: ['12345'] })),
        ),
        case_id: v.optional(v.pipe(v.nullable(v.string()), v.metadata({ examples: ['12345'] }))),
        child: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [false] }))),
        company_id: v.optional(v.pipe(v.nullable(v.string()), v.metadata({ examples: ['12345'] }))),
        contact_id: v.optional(v.pipe(v.nullable(v.string()), v.metadata({ examples: ['12345'] }))),
        contract_id: v.optional(
          v.pipe(v.nullable(v.string()), v.metadata({ examples: ['12345'] })),
        ),
        created_at: v.optional(
          v.pipe(
            v.string(),
            v.metadata({ examples: ['2020-09-30T07:43:32.000Z'], readOnly: true }),
          ),
        ),
        created_by: v.optional(
          v.pipe(v.nullable(v.string()), v.metadata({ examples: ['12345'], readOnly: true })),
        ),
        custom_fields: v.optional(v.array(CustomFieldSchema)),
        custom_object_id: v.optional(
          v.pipe(v.nullable(v.string()), v.metadata({ examples: ['12345'] })),
        ),
        deleted: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [false] }))),
        description: v.optional(
          v.pipe(v.nullable(v.string()), v.metadata({ examples: ['More info about the meeting'] })),
        ),
        done: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Whether the Activity is done or not'),
            v.metadata({ examples: [false] }),
          ),
        ),
        downstream_id: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('The third-party API ID of original entity'),
            v.metadata({ examples: ['12345'], readOnly: true }),
          ),
        ),
        duration_minutes: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.number(), v.integer())),
            v.metadata({ examples: [30], readOnly: true }),
          ),
        ),
        duration_seconds: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0))),
            v.metadata({ examples: [1800] }),
          ),
        ),
        end_date: v.optional(
          v.pipe(v.nullable(v.string()), v.metadata({ examples: ['2021-05-01'] })),
        ),
        end_datetime: v.optional(
          v.pipe(v.nullable(v.string()), v.metadata({ examples: ['2021-05-01T12:30:00.000Z'] })),
        ),
        event_sub_type: v.optional(
          v.pipe(v.nullable(v.string()), v.metadata({ examples: ['debrief'] })),
        ),
        group_event: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [true] }))),
        group_event_type: v.optional(
          v.pipe(v.nullable(v.string()), v.metadata({ examples: ['Proposed'] })),
        ),
        lead_id: v.optional(v.pipe(v.nullable(v.string()), v.metadata({ examples: ['12345'] }))),
        location: v.optional(v.pipe(v.nullable(v.string()), v.metadata({ examples: ['Space'] }))),
        location_address: v.optional(AddressSchema),
        note: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.metadata({ examples: ['An internal note about the meeting'] }),
          ),
        ),
        opportunity_id: v.optional(
          v.pipe(v.nullable(v.string()), v.metadata({ examples: ['12345'] })),
        ),
        owner_id: v.optional(v.pipe(v.nullable(v.string()), v.metadata({ examples: ['12345'] }))),
        private: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [true] }))),
        product_id: v.optional(v.pipe(v.nullable(v.string()), v.metadata({ examples: ['12345'] }))),
        recurrent: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [false] }))),
        reminder_datetime: v.optional(
          v.pipe(v.nullable(v.string()), v.metadata({ examples: ['2021-05-01T17:00:00.000Z'] })),
        ),
        reminder_set: v.optional(
          v.pipe(v.nullable(v.boolean()), v.metadata({ examples: [false] })),
        ),
        show_as: v.optional(
          v.pipe(v.picklist(['free', 'busy']), v.metadata({ examples: ['busy'] })),
        ),
        solution_id: v.optional(
          v.pipe(v.nullable(v.string()), v.metadata({ examples: ['12345'] })),
        ),
        start_datetime: v.optional(
          v.pipe(v.nullable(v.string()), v.metadata({ examples: ['2021-05-01T12:00:00.000Z'] })),
        ),
        title: v.optional(v.pipe(v.nullable(v.string()), v.metadata({ examples: ['Meeting'] }))),
        type: v.pipe(
          v.picklist([
            'call',
            'meeting',
            'email',
            'note',
            'task',
            'deadline',
            'send-letter',
            'send-quote',
            'other',
          ]),
          v.metadata({ examples: ['meeting'] }),
        ),
        updated_at: v.optional(
          v.pipe(
            v.string(),
            v.metadata({ examples: ['2020-09-30T07:43:32.000Z'], readOnly: true }),
          ),
        ),
        updated_by: v.optional(
          v.pipe(v.nullable(v.string()), v.metadata({ examples: ['12345'], readOnly: true })),
        ),
        user_id: v.optional(v.pipe(v.nullable(v.string()), v.metadata({ examples: ['12345'] }))),
        video_conference_id: v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['zoom:88120759396'] })),
        ),
        video_conference_url: v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['https://us02web.zoom.us/j/88120759396'] })),
        ),
      }),
    )
    .output(UpdateActivityResponseSchema),
  getCrmCompanies: oc
    .route({
      method: 'GET',
      path: '/crm/companies',
      tags: ['Companies'],
      summary: 'List companies',
      description: 'List companies',
      successDescription: 'Companies',
    })
    .input(
      v.object({
        raw: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        cursor: v.optional(v.nullable(v.string())),
        limit: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 200 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(200),
              ),
              '20',
            ),
            v.metadata({ default: 20 }),
          ),
        ),
        filter: v.optional(CompaniesFilterSchema),
        sort: v.optional(CompaniesSortSchema),
        fields: v.optional(v.nullable(v.string())),
      }),
    )
    .output(GetCompaniesResponseSchema),
  postCrmCompanies: oc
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
      v.object({
        raw: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        abn_branch: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'An ABN Branch (also known as a GST Branch) is used if part of your business needs to account for GST separately from its parent entity.',
            ),
            v.metadata({ examples: ['123'] }),
          ),
        ),
        abn_or_tfn: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'An ABN is necessary for operating a business, while a TFN (Tax File Number) is required for any person working in Australia.',
            ),
            v.metadata({ examples: ['46 115 614 695'] }),
          ),
        ),
        acn: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'The Australian Company Number (ACN) is a nine digit number with the last digit being a check digit calculated using a modified modulus 10 calculation. ASIC has adopted a convention of always printing and displaying the ACN in the format XXX XXX XXX; three blocks of three characters, each block separated by a blank.',
            ),
            v.metadata({ examples: ['XXX XXX XXX'] }),
          ),
        ),
        addresses: v.optional(v.array(AddressSchema)),
        annual_revenue: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('Annual revenue'),
            v.metadata({ examples: ['+$35m'] }),
          ),
        ),
        bank_accounts: v.optional(v.array(BankAccountSchema)),
        birthday: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                ),
              ),
            ),
            v.description('The date of birth of the person.'),
            v.metadata({ examples: ['2000-08-12'] }),
          ),
        ),
        created_at: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.metadata({ examples: ['2020-09-30T07:43:32.000Z'], readOnly: true }),
          ),
        ),
        created_by: v.optional(
          v.pipe(v.nullable(v.string()), v.metadata({ examples: ['12345'], readOnly: true })),
        ),
        currency: v.optional(CurrencySchema),
        custom_fields: v.optional(v.array(CustomFieldSchema)),
        deleted: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [false], readOnly: true }))),
        description: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.metadata({
              examples: [
                'Space Exploration Technologies Corp. is an American aerospace manufacturer, space transportation services and communications company headquartered in Hawthorne, California.',
              ],
            }),
          ),
        ),
        emails: v.optional(v.array(EmailSchema)),
        fax: v.optional(v.pipe(v.nullable(v.string()), v.metadata({ examples: ['+12129876543'] }))),
        first_name: v.optional(FirstNameSchema),
        id: v.optional(v.pipe(v.string(), v.metadata({ examples: ['12345'], readOnly: true }))),
        image: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.metadata({ examples: ['https://www.spacex.com/static/images/share.jpg'] }),
          ),
        ),
        industry: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('Industry'),
            v.metadata({ examples: ['Apparel'] }),
          ),
        ),
        interaction_count: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.number(), v.integer())),
            v.metadata({ examples: [1], readOnly: true }),
          ),
        ),
        last_activity_at: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.metadata({ examples: ['2020-09-30T07:43:32.000Z'], readOnly: true }),
          ),
        ),
        last_name: v.optional(LastNameSchema),
        name: v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.metadata({ examples: ['SpaceX'] })),
        number_of_employees: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('Number of employees'),
            v.metadata({ examples: ['500-1000'] }),
          ),
        ),
        owner_id: v.optional(v.pipe(v.string(), v.metadata({ examples: ['12345'] }))),
        ownership: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('Ownership'),
            v.metadata({ examples: ['Public'] }),
          ),
        ),
        parent_id: v.optional(
          v.pipe(
            v.string(),
            v.description('Parent ID'),
            v.metadata({ examples: ['22345'], readOnly: true }),
          ),
        ),
        payee_number: v.optional(
          v.pipe(v.nullable(v.string()), v.metadata({ examples: ['78932EN'] })),
        ),
        phone_numbers: v.optional(v.array(PhoneNumberSchema)),
        read_only: v.optional(v.pipe(v.nullable(v.boolean()), v.metadata({ examples: [false] }))),
        row_type: v.optional(
          v.partial(
            v.object({
              id: v.pipe(v.string(), v.metadata({ examples: ['12345'] })),
              name: v.pipe(v.string(), v.metadata({ examples: ['Customer Account'] })),
            }),
          ),
        ),
        sales_tax_number: v.optional(
          v.pipe(v.nullable(v.string()), v.metadata({ examples: ['12456EN'] })),
        ),
        salutation: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description("A formal salutation for the person. For example, 'Mr', 'Mrs'"),
            v.metadata({ examples: ['Mr'] }),
          ),
        ),
        social_links: v.optional(v.array(SocialLinkSchema)),
        status: v.optional(v.pipe(v.nullable(v.string()), v.metadata({ examples: ['Open'] }))),
        tags: v.optional(TagsSchema),
        updated_at: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.metadata({ examples: ['2020-09-30T07:43:32.000Z'], readOnly: true }),
          ),
        ),
        updated_by: v.optional(
          v.pipe(v.nullable(v.string()), v.metadata({ examples: ['12345'], readOnly: true })),
        ),
        vat_number: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('VAT number'),
            v.metadata({ examples: ['BE0689615164'] }),
          ),
        ),
        websites: v.optional(v.array(WebsiteSchema)),
      }),
    )
    .output(CreateCompanyResponseSchema),
  getCrmCompaniesId: oc
    .route({
      method: 'GET',
      path: '/crm/companies/{id}',
      tags: ['Companies'],
      summary: 'Get company',
      description: 'Get company',
      successDescription: 'Company',
    })
    .input(
      v.object({
        id: v.string(),
        raw: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        fields: v.optional(v.nullable(v.string())),
      }),
    )
    .output(GetCompanyResponseSchema),
  deleteCrmCompaniesId: oc
    .route({
      method: 'DELETE',
      path: '/crm/companies/{id}',
      tags: ['Companies'],
      summary: 'Delete company',
      description: 'Delete company',
      successDescription: 'Company deleted',
    })
    .input(
      v.object({
        id: v.string(),
        raw: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
      }),
    )
    .output(DeleteCompanyResponseSchema),
  patchCrmCompaniesId: oc
    .route({
      method: 'PATCH',
      path: '/crm/companies/{id}',
      tags: ['Companies'],
      summary: 'Update company',
      description: 'Update company',
      successDescription: 'Company updated',
    })
    .input(
      v.object({
        id: v.string(),
        raw: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        abn_branch: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'An ABN Branch (also known as a GST Branch) is used if part of your business needs to account for GST separately from its parent entity.',
            ),
            v.metadata({ examples: ['123'] }),
          ),
        ),
        abn_or_tfn: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'An ABN is necessary for operating a business, while a TFN (Tax File Number) is required for any person working in Australia.',
            ),
            v.metadata({ examples: ['46 115 614 695'] }),
          ),
        ),
        acn: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'The Australian Company Number (ACN) is a nine digit number with the last digit being a check digit calculated using a modified modulus 10 calculation. ASIC has adopted a convention of always printing and displaying the ACN in the format XXX XXX XXX; three blocks of three characters, each block separated by a blank.',
            ),
            v.metadata({ examples: ['XXX XXX XXX'] }),
          ),
        ),
        addresses: v.optional(v.array(AddressSchema)),
        annual_revenue: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('Annual revenue'),
            v.metadata({ examples: ['+$35m'] }),
          ),
        ),
        bank_accounts: v.optional(v.array(BankAccountSchema)),
        birthday: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                ),
              ),
            ),
            v.description('The date of birth of the person.'),
            v.metadata({ examples: ['2000-08-12'] }),
          ),
        ),
        created_at: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.metadata({ examples: ['2020-09-30T07:43:32.000Z'], readOnly: true }),
          ),
        ),
        created_by: v.optional(
          v.pipe(v.nullable(v.string()), v.metadata({ examples: ['12345'], readOnly: true })),
        ),
        currency: v.optional(CurrencySchema),
        custom_fields: v.optional(v.array(CustomFieldSchema)),
        deleted: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [false], readOnly: true }))),
        description: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.metadata({
              examples: [
                'Space Exploration Technologies Corp. is an American aerospace manufacturer, space transportation services and communications company headquartered in Hawthorne, California.',
              ],
            }),
          ),
        ),
        emails: v.optional(v.array(EmailSchema)),
        fax: v.optional(v.pipe(v.nullable(v.string()), v.metadata({ examples: ['+12129876543'] }))),
        first_name: v.optional(FirstNameSchema),
        image: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.metadata({ examples: ['https://www.spacex.com/static/images/share.jpg'] }),
          ),
        ),
        industry: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('Industry'),
            v.metadata({ examples: ['Apparel'] }),
          ),
        ),
        interaction_count: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.number(), v.integer())),
            v.metadata({ examples: [1], readOnly: true }),
          ),
        ),
        last_activity_at: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.metadata({ examples: ['2020-09-30T07:43:32.000Z'], readOnly: true }),
          ),
        ),
        last_name: v.optional(LastNameSchema),
        name: v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.metadata({ examples: ['SpaceX'] })),
        number_of_employees: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('Number of employees'),
            v.metadata({ examples: ['500-1000'] }),
          ),
        ),
        owner_id: v.optional(v.pipe(v.string(), v.metadata({ examples: ['12345'] }))),
        ownership: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('Ownership'),
            v.metadata({ examples: ['Public'] }),
          ),
        ),
        parent_id: v.optional(
          v.pipe(
            v.string(),
            v.description('Parent ID'),
            v.metadata({ examples: ['22345'], readOnly: true }),
          ),
        ),
        payee_number: v.optional(
          v.pipe(v.nullable(v.string()), v.metadata({ examples: ['78932EN'] })),
        ),
        phone_numbers: v.optional(v.array(PhoneNumberSchema)),
        read_only: v.optional(v.pipe(v.nullable(v.boolean()), v.metadata({ examples: [false] }))),
        row_type: v.optional(
          v.partial(
            v.object({
              id: v.pipe(v.string(), v.metadata({ examples: ['12345'] })),
              name: v.pipe(v.string(), v.metadata({ examples: ['Customer Account'] })),
            }),
          ),
        ),
        sales_tax_number: v.optional(
          v.pipe(v.nullable(v.string()), v.metadata({ examples: ['12456EN'] })),
        ),
        salutation: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description("A formal salutation for the person. For example, 'Mr', 'Mrs'"),
            v.metadata({ examples: ['Mr'] }),
          ),
        ),
        social_links: v.optional(v.array(SocialLinkSchema)),
        status: v.optional(v.pipe(v.nullable(v.string()), v.metadata({ examples: ['Open'] }))),
        tags: v.optional(TagsSchema),
        updated_at: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.metadata({ examples: ['2020-09-30T07:43:32.000Z'], readOnly: true }),
          ),
        ),
        updated_by: v.optional(
          v.pipe(v.nullable(v.string()), v.metadata({ examples: ['12345'], readOnly: true })),
        ),
        vat_number: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('VAT number'),
            v.metadata({ examples: ['BE0689615164'] }),
          ),
        ),
        websites: v.optional(v.array(WebsiteSchema)),
      }),
    )
    .output(UpdateCompanyResponseSchema),
  getCrmContacts: oc
    .route({
      method: 'GET',
      path: '/crm/contacts',
      tags: ['Contacts'],
      summary: 'List contacts',
      description: 'List contacts',
      successDescription: 'Contacts',
    })
    .input(
      v.object({
        raw: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        cursor: v.optional(v.nullable(v.string())),
        limit: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 200 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(200),
              ),
              '20',
            ),
            v.metadata({ default: 20 }),
          ),
        ),
        filter: v.optional(ContactsFilterSchema),
        sort: v.optional(ContactsSortSchema),
        fields: v.optional(v.nullable(v.string())),
      }),
    )
    .output(GetContactsResponseSchema),
  postCrmContacts: oc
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
      v.object({
        raw: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        active: v.optional(v.pipe(v.nullable(v.boolean()), v.metadata({ examples: [true] }))),
        addresses: v.optional(v.array(AddressSchema)),
        birthday: v.optional(
          v.pipe(v.nullable(v.string()), v.metadata({ examples: ['2000-08-12'] })),
        ),
        company_id: v.optional(v.pipe(v.nullable(v.string()), v.metadata({ examples: ['23456'] }))),
        company_name: v.optional(
          v.pipe(v.nullable(v.string()), v.metadata({ examples: ['23456'] })),
        ),
        created_at: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.metadata({ examples: ['2017-08-12T20:43:21.291Z'], readOnly: true }),
          ),
        ),
        current_balance: v.optional(
          v.pipe(v.nullable(v.number()), v.metadata({ examples: [10.5] })),
        ),
        custom_fields: v.optional(v.array(CustomFieldSchema)),
        department: v.optional(
          v.pipe(v.nullable(v.string()), v.metadata({ examples: ['Engineering'] })),
        ),
        description: v.optional(
          v.pipe(v.nullable(v.string()), v.metadata({ examples: ['Internal champion'] })),
        ),
        email_domain: v.optional(
          v.pipe(v.nullable(v.string()), v.metadata({ examples: ['gmail.com'] })),
        ),
        emails: v.optional(v.array(EmailSchema)),
        fax: v.optional(v.pipe(v.nullable(v.string()), v.metadata({ examples: ['+12129876543'] }))),
        first_call_at: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.metadata({ examples: ['2020-09-30T07:43:32.000Z'], readOnly: true }),
          ),
        ),
        first_email_at: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.metadata({ examples: ['2020-09-30T07:43:32.000Z'], readOnly: true }),
          ),
        ),
        first_name: v.optional(v.pipe(v.nullable(v.string()), v.metadata({ examples: ['Elon'] }))),
        gender: v.optional(
          v.pipe(
            v.nullable(v.picklist(['male', 'female', 'unisex'])),
            v.metadata({ examples: ['female'] }),
          ),
        ),
        id: v.optional(v.pipe(v.string(), v.metadata({ examples: ['12345'], readOnly: true }))),
        image: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.metadata({ examples: ['https://unavatar.io/elon-musk'], deprecated: true }),
          ),
        ),
        language: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('language code according to ISO 639-1. For the United States - EN'),
            v.metadata({ examples: ['EN'] }),
          ),
        ),
        last_activity_at: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.metadata({ examples: ['2020-09-30T07:43:32.000Z'], readOnly: true }),
          ),
        ),
        last_name: v.optional(v.pipe(v.nullable(v.string()), v.metadata({ examples: ['Musk'] }))),
        lead_id: v.optional(v.pipe(v.nullable(v.string()), v.metadata({ examples: ['34567'] }))),
        lead_source: v.optional(
          v.pipe(v.nullable(v.string()), v.metadata({ examples: ['Cold Call'] })),
        ),
        middle_name: v.optional(v.pipe(v.nullable(v.string()), v.metadata({ examples: ['D.'] }))),
        name: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1)),
          v.metadata({ examples: ['Elon Musk'] }),
        ),
        owner_id: v.optional(v.pipe(v.nullable(v.string()), v.metadata({ examples: ['54321'] }))),
        phone_numbers: v.optional(v.array(PhoneNumberSchema)),
        photo_url: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('The URL of the photo of a person.'),
            v.metadata({ examples: ['https://unavatar.io/elon-musk'] }),
          ),
        ),
        prefix: v.optional(v.pipe(v.nullable(v.string()), v.metadata({ examples: ['Mr.'] }))),
        social_links: v.optional(v.array(SocialLinkSchema)),
        status: v.optional(v.pipe(v.nullable(v.string()), v.metadata({ examples: ['open'] }))),
        suffix: v.optional(v.pipe(v.nullable(v.string()), v.metadata({ examples: ['PhD'] }))),
        tags: v.optional(TagsSchema),
        title: v.optional(v.pipe(v.nullable(v.string()), v.metadata({ examples: ['CEO'] }))),
        type: v.optional(
          v.pipe(
            v.nullable(v.picklist(['customer', 'supplier', 'employee', 'personal'])),
            v.metadata({ examples: ['personal'] }),
          ),
        ),
        updated_at: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.metadata({ examples: ['2017-08-12T20:43:21.291Z'], readOnly: true }),
          ),
        ),
        websites: v.optional(v.array(WebsiteSchema)),
      }),
    )
    .output(CreateContactResponseSchema),
  getCrmContactsId: oc
    .route({
      method: 'GET',
      path: '/crm/contacts/{id}',
      tags: ['Contacts'],
      summary: 'Get contact',
      description: 'Get contact',
      successDescription: 'Contact',
    })
    .input(
      v.object({
        id: v.string(),
        raw: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        fields: v.optional(v.nullable(v.string())),
      }),
    )
    .output(GetContactResponseSchema),
  deleteCrmContactsId: oc
    .route({
      method: 'DELETE',
      path: '/crm/contacts/{id}',
      tags: ['Contacts'],
      summary: 'Delete contact',
      description: 'Delete contact',
      successDescription: 'Contact deleted',
    })
    .input(
      v.object({
        id: v.string(),
        raw: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
      }),
    )
    .output(DeleteContactResponseSchema),
  patchCrmContactsId: oc
    .route({
      method: 'PATCH',
      path: '/crm/contacts/{id}',
      tags: ['Contacts'],
      summary: 'Update contact',
      description: 'Update contact',
      successDescription: 'Contact updated',
    })
    .input(
      v.object({
        id: v.string(),
        raw: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        active: v.optional(v.pipe(v.nullable(v.boolean()), v.metadata({ examples: [true] }))),
        addresses: v.optional(v.array(AddressSchema)),
        birthday: v.optional(
          v.pipe(v.nullable(v.string()), v.metadata({ examples: ['2000-08-12'] })),
        ),
        company_id: v.optional(v.pipe(v.nullable(v.string()), v.metadata({ examples: ['23456'] }))),
        company_name: v.optional(
          v.pipe(v.nullable(v.string()), v.metadata({ examples: ['23456'] })),
        ),
        created_at: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.metadata({ examples: ['2017-08-12T20:43:21.291Z'], readOnly: true }),
          ),
        ),
        current_balance: v.optional(
          v.pipe(v.nullable(v.number()), v.metadata({ examples: [10.5] })),
        ),
        custom_fields: v.optional(v.array(CustomFieldSchema)),
        department: v.optional(
          v.pipe(v.nullable(v.string()), v.metadata({ examples: ['Engineering'] })),
        ),
        description: v.optional(
          v.pipe(v.nullable(v.string()), v.metadata({ examples: ['Internal champion'] })),
        ),
        email_domain: v.optional(
          v.pipe(v.nullable(v.string()), v.metadata({ examples: ['gmail.com'] })),
        ),
        emails: v.optional(v.array(EmailSchema)),
        fax: v.optional(v.pipe(v.nullable(v.string()), v.metadata({ examples: ['+12129876543'] }))),
        first_call_at: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.metadata({ examples: ['2020-09-30T07:43:32.000Z'], readOnly: true }),
          ),
        ),
        first_email_at: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.metadata({ examples: ['2020-09-30T07:43:32.000Z'], readOnly: true }),
          ),
        ),
        first_name: v.optional(v.pipe(v.nullable(v.string()), v.metadata({ examples: ['Elon'] }))),
        gender: v.optional(
          v.pipe(
            v.nullable(v.picklist(['male', 'female', 'unisex'])),
            v.metadata({ examples: ['female'] }),
          ),
        ),
        image: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.metadata({ examples: ['https://unavatar.io/elon-musk'], deprecated: true }),
          ),
        ),
        language: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('language code according to ISO 639-1. For the United States - EN'),
            v.metadata({ examples: ['EN'] }),
          ),
        ),
        last_activity_at: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.metadata({ examples: ['2020-09-30T07:43:32.000Z'], readOnly: true }),
          ),
        ),
        last_name: v.optional(v.pipe(v.nullable(v.string()), v.metadata({ examples: ['Musk'] }))),
        lead_id: v.optional(v.pipe(v.nullable(v.string()), v.metadata({ examples: ['34567'] }))),
        lead_source: v.optional(
          v.pipe(v.nullable(v.string()), v.metadata({ examples: ['Cold Call'] })),
        ),
        middle_name: v.optional(v.pipe(v.nullable(v.string()), v.metadata({ examples: ['D.'] }))),
        name: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1)),
          v.metadata({ examples: ['Elon Musk'] }),
        ),
        owner_id: v.optional(v.pipe(v.nullable(v.string()), v.metadata({ examples: ['54321'] }))),
        phone_numbers: v.optional(v.array(PhoneNumberSchema)),
        photo_url: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('The URL of the photo of a person.'),
            v.metadata({ examples: ['https://unavatar.io/elon-musk'] }),
          ),
        ),
        prefix: v.optional(v.pipe(v.nullable(v.string()), v.metadata({ examples: ['Mr.'] }))),
        social_links: v.optional(v.array(SocialLinkSchema)),
        status: v.optional(v.pipe(v.nullable(v.string()), v.metadata({ examples: ['open'] }))),
        suffix: v.optional(v.pipe(v.nullable(v.string()), v.metadata({ examples: ['PhD'] }))),
        tags: v.optional(TagsSchema),
        title: v.optional(v.pipe(v.nullable(v.string()), v.metadata({ examples: ['CEO'] }))),
        type: v.optional(
          v.pipe(
            v.nullable(v.picklist(['customer', 'supplier', 'employee', 'personal'])),
            v.metadata({ examples: ['personal'] }),
          ),
        ),
        updated_at: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.metadata({ examples: ['2017-08-12T20:43:21.291Z'], readOnly: true }),
          ),
        ),
        websites: v.optional(v.array(WebsiteSchema)),
      }),
    )
    .output(UpdateContactResponseSchema),
  getCrmLeads: oc
    .route({
      method: 'GET',
      path: '/crm/leads',
      tags: ['Leads'],
      summary: 'List leads',
      description: 'List leads',
      successDescription: 'Leads',
    })
    .input(
      v.object({
        raw: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        cursor: v.optional(v.nullable(v.string())),
        limit: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 200 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(200),
              ),
              '20',
            ),
            v.metadata({ default: 20 }),
          ),
        ),
        filter: v.optional(LeadsFilterSchema),
        sort: v.optional(LeadsSortSchema),
        fields: v.optional(v.nullable(v.string())),
      }),
    )
    .output(GetLeadsResponseSchema),
  postCrmLeads: oc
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
      v.object({
        raw: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        addresses: v.optional(v.array(AddressSchema)),
        company_id: v.optional(v.pipe(v.nullable(v.string()), v.metadata({ examples: ['2'] }))),
        company_name: v.pipe(v.nullable(v.string()), v.metadata({ examples: ['Spacex'] })),
        contact_id: v.optional(v.pipe(v.nullable(v.string()), v.metadata({ examples: ['2'] }))),
        created_at: v.optional(
          v.pipe(
            v.string(),
            v.metadata({ examples: ['2020-09-30T07:43:32.000Z'], readOnly: true }),
          ),
        ),
        currency: v.optional(CurrencySchema),
        custom_fields: v.optional(v.array(CustomFieldSchema)),
        description: v.optional(
          v.pipe(v.nullable(v.string()), v.metadata({ examples: ['A thinker'] })),
        ),
        emails: v.optional(v.array(EmailSchema)),
        fax: v.optional(v.pipe(v.nullable(v.string()), v.metadata({ examples: ['+12129876543'] }))),
        first_name: v.optional(v.pipe(v.nullable(v.string()), v.metadata({ examples: ['Elon'] }))),
        id: v.optional(v.pipe(v.string(), v.metadata({ examples: ['12345'], readOnly: true }))),
        language: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('language code according to ISO 639-1. For the United States - EN'),
            v.metadata({ examples: ['EN'] }),
          ),
        ),
        last_name: v.optional(v.pipe(v.nullable(v.string()), v.metadata({ examples: ['Musk'] }))),
        lead_source: v.optional(
          v.pipe(v.nullable(v.string()), v.metadata({ examples: ['Cold Call'] })),
        ),
        monetary_amount: v.optional(
          v.pipe(v.nullable(v.number()), v.metadata({ examples: [75000] })),
        ),
        name: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1)),
          v.metadata({ examples: ['Elon Musk'] }),
        ),
        owner_id: v.optional(v.pipe(v.string(), v.metadata({ examples: ['54321'] }))),
        phone_numbers: v.optional(v.array(PhoneNumberSchema)),
        prefix: v.optional(v.pipe(v.nullable(v.string()), v.metadata({ examples: ['Sir'] }))),
        social_links: v.optional(v.array(SocialLinkSchema)),
        status: v.optional(v.pipe(v.nullable(v.string()), v.metadata({ examples: ['New'] }))),
        tags: v.optional(TagsSchema),
        title: v.optional(v.pipe(v.nullable(v.string()), v.metadata({ examples: ['CEO'] }))),
        updated_at: v.optional(
          v.pipe(
            v.string(),
            v.metadata({ examples: ['2020-09-30T07:43:32.000Z'], readOnly: true }),
          ),
        ),
        websites: v.optional(v.array(WebsiteSchema)),
      }),
    )
    .output(CreateLeadResponseSchema),
  getCrmLeadsId: oc
    .route({
      method: 'GET',
      path: '/crm/leads/{id}',
      tags: ['Leads'],
      summary: 'Get lead',
      description: 'Get lead',
      successDescription: 'Lead',
    })
    .input(
      v.object({
        id: v.string(),
        raw: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        fields: v.optional(v.nullable(v.string())),
      }),
    )
    .output(GetLeadResponseSchema),
  deleteCrmLeadsId: oc
    .route({
      method: 'DELETE',
      path: '/crm/leads/{id}',
      tags: ['Leads'],
      summary: 'Delete lead',
      description: 'Delete lead',
      successDescription: 'Lead deleted',
    })
    .input(
      v.object({
        id: v.string(),
        raw: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
      }),
    )
    .output(DeleteLeadResponseSchema),
  patchCrmLeadsId: oc
    .route({
      method: 'PATCH',
      path: '/crm/leads/{id}',
      tags: ['Leads'],
      summary: 'Update lead',
      description: 'Update lead',
      successDescription: 'Lead updated',
    })
    .input(
      v.object({
        id: v.string(),
        raw: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        addresses: v.optional(v.array(AddressSchema)),
        company_id: v.optional(v.pipe(v.nullable(v.string()), v.metadata({ examples: ['2'] }))),
        company_name: v.pipe(v.nullable(v.string()), v.metadata({ examples: ['Spacex'] })),
        contact_id: v.optional(v.pipe(v.nullable(v.string()), v.metadata({ examples: ['2'] }))),
        created_at: v.optional(
          v.pipe(
            v.string(),
            v.metadata({ examples: ['2020-09-30T07:43:32.000Z'], readOnly: true }),
          ),
        ),
        currency: v.optional(CurrencySchema),
        custom_fields: v.optional(v.array(CustomFieldSchema)),
        description: v.optional(
          v.pipe(v.nullable(v.string()), v.metadata({ examples: ['A thinker'] })),
        ),
        emails: v.optional(v.array(EmailSchema)),
        fax: v.optional(v.pipe(v.nullable(v.string()), v.metadata({ examples: ['+12129876543'] }))),
        first_name: v.optional(v.pipe(v.nullable(v.string()), v.metadata({ examples: ['Elon'] }))),
        language: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('language code according to ISO 639-1. For the United States - EN'),
            v.metadata({ examples: ['EN'] }),
          ),
        ),
        last_name: v.optional(v.pipe(v.nullable(v.string()), v.metadata({ examples: ['Musk'] }))),
        lead_source: v.optional(
          v.pipe(v.nullable(v.string()), v.metadata({ examples: ['Cold Call'] })),
        ),
        monetary_amount: v.optional(
          v.pipe(v.nullable(v.number()), v.metadata({ examples: [75000] })),
        ),
        name: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1)),
          v.metadata({ examples: ['Elon Musk'] }),
        ),
        owner_id: v.optional(v.pipe(v.string(), v.metadata({ examples: ['54321'] }))),
        phone_numbers: v.optional(v.array(PhoneNumberSchema)),
        prefix: v.optional(v.pipe(v.nullable(v.string()), v.metadata({ examples: ['Sir'] }))),
        social_links: v.optional(v.array(SocialLinkSchema)),
        status: v.optional(v.pipe(v.nullable(v.string()), v.metadata({ examples: ['New'] }))),
        tags: v.optional(TagsSchema),
        title: v.optional(v.pipe(v.nullable(v.string()), v.metadata({ examples: ['CEO'] }))),
        updated_at: v.optional(
          v.pipe(
            v.string(),
            v.metadata({ examples: ['2020-09-30T07:43:32.000Z'], readOnly: true }),
          ),
        ),
        websites: v.optional(v.array(WebsiteSchema)),
      }),
    )
    .output(UpdateLeadResponseSchema),
  getCrmNotes: oc
    .route({
      method: 'GET',
      path: '/crm/notes',
      tags: ['Notes'],
      summary: 'List notes',
      description: 'List notes',
      successDescription: 'Notes',
    })
    .input(
      v.object({
        raw: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        cursor: v.optional(v.nullable(v.string())),
        limit: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 200 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(200),
              ),
              '20',
            ),
            v.metadata({ default: 20 }),
          ),
        ),
        fields: v.optional(v.nullable(v.string())),
      }),
    )
    .output(GetNotesResponseSchema),
  postCrmNotes: oc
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
      v.object({
        raw: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        active: v.optional(v.pipe(v.nullable(v.boolean()), v.metadata({ examples: [true] }))),
        company_id: v.optional(v.pipe(v.nullable(v.string()), v.metadata({ examples: ['12345'] }))),
        contact_id: v.optional(v.pipe(v.nullable(v.string()), v.metadata({ examples: ['12345'] }))),
        content: v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['Office hours are 9AM-6PM'] })),
        ),
        created_at: v.optional(
          v.pipe(
            v.string(),
            v.metadata({ examples: ['2020-09-30T07:43:32.000Z'], readOnly: true }),
          ),
        ),
        created_by: v.optional(
          v.pipe(v.nullable(v.string()), v.metadata({ examples: ['12345'], readOnly: true })),
        ),
        id: v.optional(v.pipe(v.string(), v.metadata({ examples: ['12345'], readOnly: true }))),
        lead_id: v.optional(v.pipe(v.nullable(v.string()), v.metadata({ examples: ['12345'] }))),
        opportunity_id: v.optional(
          v.pipe(v.nullable(v.string()), v.metadata({ examples: ['12345'] })),
        ),
        owner_id: v.optional(v.pipe(v.string(), v.metadata({ examples: ['12345'] }))),
        title: v.optional(v.pipe(v.string(), v.metadata({ examples: ['Meeting Notes'] }))),
        updated_at: v.optional(
          v.pipe(
            v.string(),
            v.metadata({ examples: ['2020-09-30T07:43:32.000Z'], readOnly: true }),
          ),
        ),
        updated_by: v.optional(
          v.pipe(v.nullable(v.string()), v.metadata({ examples: ['12345'], readOnly: true })),
        ),
      }),
    )
    .output(CreateNoteResponseSchema),
  getCrmNotesId: oc
    .route({
      method: 'GET',
      path: '/crm/notes/{id}',
      tags: ['Notes'],
      summary: 'Get note',
      description: 'Get note',
      successDescription: 'Note',
    })
    .input(
      v.object({
        id: v.string(),
        raw: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        fields: v.optional(v.nullable(v.string())),
      }),
    )
    .output(GetNoteResponseSchema),
  deleteCrmNotesId: oc
    .route({
      method: 'DELETE',
      path: '/crm/notes/{id}',
      tags: ['Notes'],
      summary: 'Delete note',
      description: 'Delete note',
      successDescription: 'Note deleted',
    })
    .input(
      v.object({
        id: v.string(),
        raw: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
      }),
    )
    .output(DeleteNoteResponseSchema),
  patchCrmNotesId: oc
    .route({
      method: 'PATCH',
      path: '/crm/notes/{id}',
      tags: ['Notes'],
      summary: 'Update note',
      description: 'Update note',
      successDescription: 'Note updated',
    })
    .input(
      v.object({
        id: v.string(),
        raw: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        active: v.optional(v.pipe(v.nullable(v.boolean()), v.metadata({ examples: [true] }))),
        company_id: v.optional(v.pipe(v.nullable(v.string()), v.metadata({ examples: ['12345'] }))),
        contact_id: v.optional(v.pipe(v.nullable(v.string()), v.metadata({ examples: ['12345'] }))),
        content: v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['Office hours are 9AM-6PM'] })),
        ),
        created_at: v.optional(
          v.pipe(
            v.string(),
            v.metadata({ examples: ['2020-09-30T07:43:32.000Z'], readOnly: true }),
          ),
        ),
        created_by: v.optional(
          v.pipe(v.nullable(v.string()), v.metadata({ examples: ['12345'], readOnly: true })),
        ),
        lead_id: v.optional(v.pipe(v.nullable(v.string()), v.metadata({ examples: ['12345'] }))),
        opportunity_id: v.optional(
          v.pipe(v.nullable(v.string()), v.metadata({ examples: ['12345'] })),
        ),
        owner_id: v.optional(v.pipe(v.string(), v.metadata({ examples: ['12345'] }))),
        title: v.optional(v.pipe(v.string(), v.metadata({ examples: ['Meeting Notes'] }))),
        updated_at: v.optional(
          v.pipe(
            v.string(),
            v.metadata({ examples: ['2020-09-30T07:43:32.000Z'], readOnly: true }),
          ),
        ),
        updated_by: v.optional(
          v.pipe(v.nullable(v.string()), v.metadata({ examples: ['12345'], readOnly: true })),
        ),
      }),
    )
    .output(UpdateNoteResponseSchema),
  getCrmOpportunities: oc
    .route({
      method: 'GET',
      path: '/crm/opportunities',
      tags: ['Opportunities'],
      summary: 'List opportunities',
      description: 'List opportunities',
      successDescription: 'Opportunities',
    })
    .input(
      v.object({
        raw: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        cursor: v.optional(v.nullable(v.string())),
        limit: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 200 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(200),
              ),
              '20',
            ),
            v.metadata({ default: 20 }),
          ),
        ),
        filter: v.optional(OpportunitiesFilterSchema),
        sort: v.optional(OpportunitiesSortSchema),
        fields: v.optional(v.nullable(v.string())),
      }),
    )
    .output(GetOpportunitiesResponseSchema),
  postCrmOpportunities: oc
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
      v.object({
        raw: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        close_date: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                ),
              ),
            ),
            v.description(
              'The actual closing date for the opportunity. If close_date is null, the opportunity is not closed yet.',
            ),
            v.metadata({ examples: ['2020-10-30'] }),
          ),
        ),
        company_id: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('The unique identifier of the company associated with the opportunity.'),
            v.metadata({ examples: ['12345'] }),
          ),
        ),
        company_name: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('The name of the company associated with the opportunity.'),
            v.metadata({ examples: ['Copper'] }),
          ),
        ),
        contact_id: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('The unique identifier of the contact associated with the opportunity.'),
            v.metadata({ examples: ['12345'] }),
          ),
        ),
        contact_ids: v.optional(
          v.pipe(
            v.array(v.pipe(v.string(), v.metadata({ examples: ['12345'] }))),
            v.description(
              'An array of unique identifiers of all contacts associated with the opportunity.',
            ),
          ),
        ),
        created_at: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('The date and time when the opportunity was created.'),
            v.metadata({ examples: ['2020-09-30T07:43:32.000Z'], readOnly: true }),
          ),
        ),
        created_by: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('The unique identifier of the user who created the opportunity.'),
            v.metadata({ examples: ['12345'], readOnly: true }),
          ),
        ),
        currency: v.optional(CurrencySchema),
        custom_fields: v.optional(v.array(CustomFieldSchema)),
        date_last_contacted: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.description('The date and time when the opportunity was last contacted.'),
            v.metadata({ examples: ['2020-09-30T00:00:00.000Z'], readOnly: true }),
          ),
        ),
        date_lead_created: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.description(
              'The date and time when the lead associated with the opportunity was created.',
            ),
            v.metadata({ examples: ['2020-09-30T00:00:00.000Z'], readOnly: true }),
          ),
        ),
        date_stage_changed: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.description('The date and time when the stage of the opportunity was last changed.'),
            v.metadata({ examples: ['2020-09-30T00:00:00.000Z'], readOnly: true }),
          ),
        ),
        deleted: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Indicates whether the opportunity has been deleted.'),
            v.metadata({ examples: [false], readOnly: true }),
          ),
        ),
        description: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('A description of the opportunity.'),
            v.metadata({
              examples: [
                'Opportunities are created for People and Companies that are interested in buying your products or services. Create Opportunities for People and Companies to move them through one of your Pipelines.',
              ],
            }),
          ),
        ),
        expected_revenue: v.optional(
          v.pipe(
            v.nullable(v.number()),
            v.description('The expected revenue from the opportunity'),
            v.metadata({ examples: [75000], readOnly: true }),
          ),
        ),
        id: v.optional(
          v.pipe(
            v.string(),
            v.description('A unique identifier for the opportunity.'),
            v.metadata({ examples: ['12345'], readOnly: true }),
          ),
        ),
        interaction_count: v.optional(
          v.pipe(
            v.nullable(v.number()),
            v.description('The number of interactions with the opportunity.'),
            v.metadata({ examples: [0], readOnly: true }),
          ),
        ),
        last_activity_at: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'The date and time of the last activity associated with the opportunity.',
            ),
            v.metadata({ examples: ['2020-09-30T07:43:32.000Z'], readOnly: true }),
          ),
        ),
        lead_id: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('The unique identifier of the lead associated with the opportunity.'),
            v.metadata({ examples: ['12345'] }),
          ),
        ),
        lead_source: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('The source of the lead associated with the opportunity.'),
            v.metadata({ examples: ['Website'] }),
          ),
        ),
        loss_reason: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('The reason why the opportunity was lost.'),
            v.metadata({ examples: ['No budget'] }),
          ),
        ),
        loss_reason_id: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('The unique identifier of the reason why the opportunity was lost.'),
            v.metadata({ examples: ['12345'] }),
          ),
        ),
        monetary_amount: v.optional(
          v.pipe(
            v.nullable(v.number()),
            v.description('The monetary value associated with the opportunity'),
            v.metadata({ examples: [75000] }),
          ),
        ),
        owner_id: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('The unique identifier of the user who owns the opportunity.'),
            v.metadata({ examples: ['12345'] }),
          ),
        ),
        pipeline_id: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('The unique identifier of the pipeline associated with the opportunity'),
            v.metadata({ examples: ['12345'] }),
          ),
        ),
        pipeline_stage_id: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'The unique identifier of the stage in the pipeline associated with the opportunity.',
            ),
            v.metadata({ examples: ['12345'] }),
          ),
        ),
        primary_contact_id: v.pipe(
          v.nullable(v.string()),
          v.description(
            'The unique identifier of the primary contact associated with the opportunity.',
          ),
          v.metadata({ examples: ['12345'] }),
        ),
        priority: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('The priority level of the opportunity.'),
            v.metadata({ examples: ['None'] }),
          ),
        ),
        source_id: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('The unique identifier of the source of the opportunity.'),
            v.metadata({ examples: ['12345'] }),
          ),
        ),
        stage_last_changed_at: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.description('The date and time when the stage of the opportunity was last changed.'),
            v.metadata({ examples: ['2020-09-30T07:43:32.000Z'] }),
          ),
        ),
        status: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('The current status of the opportunity.'),
            v.metadata({ examples: ['Open'] }),
          ),
        ),
        status_id: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('The unique identifier of the current status of the opportunity.'),
            v.metadata({ examples: ['12345'] }),
          ),
        ),
        tags: v.optional(TagsSchema),
        title: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1)),
          v.description('The title or name of the opportunity.'),
          v.metadata({ examples: ['New Rocket'] }),
        ),
        type: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('The type of the opportunity'),
            v.metadata({ examples: ['Existing Customer - Upgrade'] }),
          ),
        ),
        updated_at: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('The date and time when the opportunity was last updated.'),
            v.metadata({ examples: ['2020-09-30T07:43:32.000Z'], readOnly: true }),
          ),
        ),
        updated_by: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('The unique identifier of the user who last updated the opportunity.'),
            v.metadata({ examples: ['12345'], readOnly: true }),
          ),
        ),
        win_probability: v.optional(
          v.pipe(
            v.nullable(v.number()),
            v.description('The probability of winning the opportunity, expressed as a percentage.'),
            v.metadata({ examples: [40] }),
          ),
        ),
        won_reason: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('The reason why the opportunity was won.'),
            v.metadata({ examples: ['Best pitch'] }),
          ),
        ),
        won_reason_id: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('The unique identifier of the reason why the opportunity was won.'),
            v.metadata({ examples: ['12345'] }),
          ),
        ),
      }),
    )
    .output(CreateOpportunityResponseSchema),
  getCrmOpportunitiesId: oc
    .route({
      method: 'GET',
      path: '/crm/opportunities/{id}',
      tags: ['Opportunities'],
      summary: 'Get opportunity',
      description: 'Get opportunity',
      successDescription: 'Opportunity',
    })
    .input(
      v.object({
        id: v.string(),
        raw: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        fields: v.optional(v.nullable(v.string())),
      }),
    )
    .output(GetOpportunityResponseSchema),
  deleteCrmOpportunitiesId: oc
    .route({
      method: 'DELETE',
      path: '/crm/opportunities/{id}',
      tags: ['Opportunities'],
      summary: 'Delete opportunity',
      description: 'Delete opportunity',
      successDescription: 'Opportunity deleted',
    })
    .input(
      v.object({
        id: v.string(),
        raw: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
      }),
    )
    .output(DeleteOpportunityResponseSchema),
  patchCrmOpportunitiesId: oc
    .route({
      method: 'PATCH',
      path: '/crm/opportunities/{id}',
      tags: ['Opportunities'],
      summary: 'Update opportunity',
      description: 'Update opportunity',
      successDescription: 'Opportunity updated',
    })
    .input(
      v.object({
        id: v.string(),
        raw: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        close_date: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                ),
              ),
            ),
            v.description(
              'The actual closing date for the opportunity. If close_date is null, the opportunity is not closed yet.',
            ),
            v.metadata({ examples: ['2020-10-30'] }),
          ),
        ),
        company_id: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('The unique identifier of the company associated with the opportunity.'),
            v.metadata({ examples: ['12345'] }),
          ),
        ),
        company_name: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('The name of the company associated with the opportunity.'),
            v.metadata({ examples: ['Copper'] }),
          ),
        ),
        contact_id: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('The unique identifier of the contact associated with the opportunity.'),
            v.metadata({ examples: ['12345'] }),
          ),
        ),
        contact_ids: v.optional(
          v.pipe(
            v.array(v.pipe(v.string(), v.metadata({ examples: ['12345'] }))),
            v.description(
              'An array of unique identifiers of all contacts associated with the opportunity.',
            ),
          ),
        ),
        created_at: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('The date and time when the opportunity was created.'),
            v.metadata({ examples: ['2020-09-30T07:43:32.000Z'], readOnly: true }),
          ),
        ),
        created_by: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('The unique identifier of the user who created the opportunity.'),
            v.metadata({ examples: ['12345'], readOnly: true }),
          ),
        ),
        currency: v.optional(CurrencySchema),
        custom_fields: v.optional(v.array(CustomFieldSchema)),
        date_last_contacted: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.description('The date and time when the opportunity was last contacted.'),
            v.metadata({ examples: ['2020-09-30T00:00:00.000Z'], readOnly: true }),
          ),
        ),
        date_lead_created: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.description(
              'The date and time when the lead associated with the opportunity was created.',
            ),
            v.metadata({ examples: ['2020-09-30T00:00:00.000Z'], readOnly: true }),
          ),
        ),
        date_stage_changed: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.description('The date and time when the stage of the opportunity was last changed.'),
            v.metadata({ examples: ['2020-09-30T00:00:00.000Z'], readOnly: true }),
          ),
        ),
        deleted: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Indicates whether the opportunity has been deleted.'),
            v.metadata({ examples: [false], readOnly: true }),
          ),
        ),
        description: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('A description of the opportunity.'),
            v.metadata({
              examples: [
                'Opportunities are created for People and Companies that are interested in buying your products or services. Create Opportunities for People and Companies to move them through one of your Pipelines.',
              ],
            }),
          ),
        ),
        expected_revenue: v.optional(
          v.pipe(
            v.nullable(v.number()),
            v.description('The expected revenue from the opportunity'),
            v.metadata({ examples: [75000], readOnly: true }),
          ),
        ),
        interaction_count: v.optional(
          v.pipe(
            v.nullable(v.number()),
            v.description('The number of interactions with the opportunity.'),
            v.metadata({ examples: [0], readOnly: true }),
          ),
        ),
        last_activity_at: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'The date and time of the last activity associated with the opportunity.',
            ),
            v.metadata({ examples: ['2020-09-30T07:43:32.000Z'], readOnly: true }),
          ),
        ),
        lead_id: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('The unique identifier of the lead associated with the opportunity.'),
            v.metadata({ examples: ['12345'] }),
          ),
        ),
        lead_source: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('The source of the lead associated with the opportunity.'),
            v.metadata({ examples: ['Website'] }),
          ),
        ),
        loss_reason: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('The reason why the opportunity was lost.'),
            v.metadata({ examples: ['No budget'] }),
          ),
        ),
        loss_reason_id: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('The unique identifier of the reason why the opportunity was lost.'),
            v.metadata({ examples: ['12345'] }),
          ),
        ),
        monetary_amount: v.optional(
          v.pipe(
            v.nullable(v.number()),
            v.description('The monetary value associated with the opportunity'),
            v.metadata({ examples: [75000] }),
          ),
        ),
        owner_id: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('The unique identifier of the user who owns the opportunity.'),
            v.metadata({ examples: ['12345'] }),
          ),
        ),
        pipeline_id: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('The unique identifier of the pipeline associated with the opportunity'),
            v.metadata({ examples: ['12345'] }),
          ),
        ),
        pipeline_stage_id: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'The unique identifier of the stage in the pipeline associated with the opportunity.',
            ),
            v.metadata({ examples: ['12345'] }),
          ),
        ),
        primary_contact_id: v.pipe(
          v.nullable(v.string()),
          v.description(
            'The unique identifier of the primary contact associated with the opportunity.',
          ),
          v.metadata({ examples: ['12345'] }),
        ),
        priority: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('The priority level of the opportunity.'),
            v.metadata({ examples: ['None'] }),
          ),
        ),
        source_id: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('The unique identifier of the source of the opportunity.'),
            v.metadata({ examples: ['12345'] }),
          ),
        ),
        stage_last_changed_at: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.description('The date and time when the stage of the opportunity was last changed.'),
            v.metadata({ examples: ['2020-09-30T07:43:32.000Z'] }),
          ),
        ),
        status: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('The current status of the opportunity.'),
            v.metadata({ examples: ['Open'] }),
          ),
        ),
        status_id: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('The unique identifier of the current status of the opportunity.'),
            v.metadata({ examples: ['12345'] }),
          ),
        ),
        tags: v.optional(TagsSchema),
        title: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1)),
          v.description('The title or name of the opportunity.'),
          v.metadata({ examples: ['New Rocket'] }),
        ),
        type: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('The type of the opportunity'),
            v.metadata({ examples: ['Existing Customer - Upgrade'] }),
          ),
        ),
        updated_at: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('The date and time when the opportunity was last updated.'),
            v.metadata({ examples: ['2020-09-30T07:43:32.000Z'], readOnly: true }),
          ),
        ),
        updated_by: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('The unique identifier of the user who last updated the opportunity.'),
            v.metadata({ examples: ['12345'], readOnly: true }),
          ),
        ),
        win_probability: v.optional(
          v.pipe(
            v.nullable(v.number()),
            v.description('The probability of winning the opportunity, expressed as a percentage.'),
            v.metadata({ examples: [40] }),
          ),
        ),
        won_reason: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('The reason why the opportunity was won.'),
            v.metadata({ examples: ['Best pitch'] }),
          ),
        ),
        won_reason_id: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('The unique identifier of the reason why the opportunity was won.'),
            v.metadata({ examples: ['12345'] }),
          ),
        ),
      }),
    )
    .output(UpdateOpportunityResponseSchema),
  getCrmPipelines: oc
    .route({
      method: 'GET',
      path: '/crm/pipelines',
      tags: ['Pipelines'],
      summary: 'List pipelines',
      description: 'List pipelines',
      successDescription: 'Pipelines',
    })
    .input(
      v.object({
        raw: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        cursor: v.optional(v.nullable(v.string())),
        limit: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 200 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(200),
              ),
              '20',
            ),
            v.metadata({ default: 20 }),
          ),
        ),
        fields: v.optional(v.nullable(v.string())),
      }),
    )
    .output(GetPipelinesResponseSchema),
  postCrmPipelines: oc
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
      v.object({
        raw: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        active: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [false] }))),
        archived: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [false] }))),
        created_at: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('The date and time when the object was created.'),
            v.metadata({ examples: ['2020-09-30T07:43:32.000Z'], readOnly: true }),
          ),
        ),
        currency: v.optional(CurrencySchema),
        display_order: v.optional(
          v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
        ),
        id: v.optional(v.pipe(v.string(), v.metadata({ examples: ['default'] }))),
        name: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1)),
          v.metadata({ examples: ['Sales Pipeline'] }),
        ),
        stages: v.optional(
          v.array(
            v.partial(
              v.strictObject({
                display_order: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.metadata({ examples: [1] }),
                ),
                id: v.pipe(v.string(), v.metadata({ examples: ['contractsent'], readOnly: true })),
                name: v.pipe(v.string(), v.metadata({ examples: ['Contract Sent'] })),
                value: v.pipe(v.string(), v.metadata({ examples: ['CONTRACT_SENT'] })),
                win_probability: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description(
                    'The expected probability of winning an Opportunity in this Pipeline Stage. Valid values are [0-100].',
                  ),
                  v.metadata({ examples: [50] }),
                ),
              }),
            ),
          ),
        ),
        updated_at: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.description('The date and time when the object was last updated.'),
            v.metadata({ examples: ['2020-09-30T07:43:32.000Z'], readOnly: true }),
          ),
        ),
        win_probability_enabled: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [true] }))),
      }),
    )
    .output(CreatePipelineResponseSchema),
  getCrmPipelinesId: oc
    .route({
      method: 'GET',
      path: '/crm/pipelines/{id}',
      tags: ['Pipelines'],
      summary: 'Get pipeline',
      description: 'Get pipeline',
      successDescription: 'Pipeline',
    })
    .input(
      v.object({
        id: v.string(),
        raw: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        fields: v.optional(v.nullable(v.string())),
      }),
    )
    .output(GetPipelineResponseSchema),
  deleteCrmPipelinesId: oc
    .route({
      method: 'DELETE',
      path: '/crm/pipelines/{id}',
      tags: ['Pipelines'],
      summary: 'Delete pipeline',
      description: 'Delete pipeline',
      successDescription: 'Pipeline deleted',
    })
    .input(
      v.object({
        id: v.string(),
        raw: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
      }),
    )
    .output(DeletePipelineResponseSchema),
  patchCrmPipelinesId: oc
    .route({
      method: 'PATCH',
      path: '/crm/pipelines/{id}',
      tags: ['Pipelines'],
      summary: 'Update pipeline',
      description: 'Update pipeline',
      successDescription: 'Pipeline updated',
    })
    .input(
      v.object({
        id: v.string(),
        raw: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        active: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [false] }))),
        archived: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [false] }))),
        created_at: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('The date and time when the object was created.'),
            v.metadata({ examples: ['2020-09-30T07:43:32.000Z'], readOnly: true }),
          ),
        ),
        currency: v.optional(CurrencySchema),
        display_order: v.optional(
          v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
        ),
        name: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1)),
          v.metadata({ examples: ['Sales Pipeline'] }),
        ),
        stages: v.optional(
          v.array(
            v.partial(
              v.strictObject({
                display_order: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.metadata({ examples: [1] }),
                ),
                id: v.pipe(v.string(), v.metadata({ examples: ['contractsent'], readOnly: true })),
                name: v.pipe(v.string(), v.metadata({ examples: ['Contract Sent'] })),
                value: v.pipe(v.string(), v.metadata({ examples: ['CONTRACT_SENT'] })),
                win_probability: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description(
                    'The expected probability of winning an Opportunity in this Pipeline Stage. Valid values are [0-100].',
                  ),
                  v.metadata({ examples: [50] }),
                ),
              }),
            ),
          ),
        ),
        updated_at: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.description('The date and time when the object was last updated.'),
            v.metadata({ examples: ['2020-09-30T07:43:32.000Z'], readOnly: true }),
          ),
        ),
        win_probability_enabled: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [true] }))),
      }),
    )
    .output(UpdatePipelineResponseSchema),
  getCrmUsers: oc
    .route({
      method: 'GET',
      path: '/crm/users',
      tags: ['Users'],
      summary: 'List users',
      description: 'List users',
      successDescription: 'Users',
    })
    .input(
      v.object({
        raw: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        cursor: v.optional(v.nullable(v.string())),
        limit: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 200 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(200),
              ),
              '20',
            ),
            v.metadata({ default: 20 }),
          ),
        ),
        fields: v.optional(v.nullable(v.string())),
      }),
    )
    .output(GetUsersResponseSchema),
  postCrmUsers: oc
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
      v.object({
        raw: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        addresses: v.optional(v.array(AddressSchema)),
        company_name: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('The name of the company.'),
            v.metadata({ examples: ['SpaceX'] }),
          ),
        ),
        created_at: v.optional(
          v.pipe(
            v.string(),
            v.metadata({ examples: ['2017-08-12T20:43:21.291Z'], readOnly: true }),
          ),
        ),
        department: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'The department the person is currently in. [Deprecated](https://developers.apideck.com/changelog) in favor of the dedicated department_id and department_name field.',
            ),
            v.metadata({ examples: ['R&D'], deprecated: true }),
          ),
        ),
        description: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('A description of the object.'),
            v.metadata({ examples: ['A description'] }),
          ),
        ),
        division: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'The division the person is currently in. Usually a collection of departments or teams or regions.',
            ),
            v.metadata({ examples: ['Europe'] }),
          ),
        ),
        emails: v.array(EmailSchema),
        employee_number: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'An Employee Number, Employee ID or Employee Code, is a unique number that has been assigned to each individual staff member within a company.',
            ),
            v.metadata({ examples: ['123456-AB'] }),
          ),
        ),
        first_name: v.optional(FirstNameSchema),
        id: v.optional(v.pipe(v.string(), v.metadata({ examples: ['12345'], readOnly: true }))),
        image: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.metadata({ examples: ['https://logo.clearbit.com/spacex.com?s=128'] }),
          ),
        ),
        language: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('language code according to ISO 639-1. For the United States - EN'),
            v.metadata({ examples: ['EN'] }),
          ),
        ),
        last_name: v.optional(LastNameSchema),
        parent_id: v.optional(v.pipe(v.nullable(v.string()), v.metadata({ examples: ['54321'] }))),
        password: v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['supersecretpassword'], writeOnly: true })),
        ),
        phone_numbers: v.optional(v.array(PhoneNumberSchema)),
        status: v.optional(v.pipe(v.nullable(v.string()), v.metadata({ examples: ['active'] }))),
        title: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('The job title of the person.'),
            v.metadata({ examples: ['CEO'] }),
          ),
        ),
        updated_at: v.optional(
          v.pipe(
            v.string(),
            v.metadata({ examples: ['2017-08-12T20:43:21.291Z'], readOnly: true }),
          ),
        ),
        username: v.optional(
          v.pipe(v.nullable(v.string()), v.metadata({ examples: ['masterofcoin'] })),
        ),
      }),
    )
    .output(CreateUserResponseSchema),
  getCrmUsersId: oc
    .route({
      method: 'GET',
      path: '/crm/users/{id}',
      tags: ['Users'],
      summary: 'Get user',
      description: 'Get user',
      successDescription: 'User',
    })
    .input(
      v.object({
        id: v.string(),
        raw: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        fields: v.optional(v.nullable(v.string())),
      }),
    )
    .output(GetUserResponseSchema),
  deleteCrmUsersId: oc
    .route({
      method: 'DELETE',
      path: '/crm/users/{id}',
      tags: ['Users'],
      summary: 'Delete user',
      description: 'Delete user',
      successDescription: 'User deleted',
    })
    .input(
      v.object({
        id: v.string(),
        raw: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
      }),
    )
    .output(DeleteUserResponseSchema),
  patchCrmUsersId: oc
    .route({
      method: 'PATCH',
      path: '/crm/users/{id}',
      tags: ['Users'],
      summary: 'Update user',
      description: 'Update user',
      successDescription: 'User updated',
    })
    .input(
      v.object({
        id: v.string(),
        raw: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        addresses: v.optional(v.array(AddressSchema)),
        company_name: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('The name of the company.'),
            v.metadata({ examples: ['SpaceX'] }),
          ),
        ),
        created_at: v.optional(
          v.pipe(
            v.string(),
            v.metadata({ examples: ['2017-08-12T20:43:21.291Z'], readOnly: true }),
          ),
        ),
        department: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'The department the person is currently in. [Deprecated](https://developers.apideck.com/changelog) in favor of the dedicated department_id and department_name field.',
            ),
            v.metadata({ examples: ['R&D'], deprecated: true }),
          ),
        ),
        description: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('A description of the object.'),
            v.metadata({ examples: ['A description'] }),
          ),
        ),
        division: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'The division the person is currently in. Usually a collection of departments or teams or regions.',
            ),
            v.metadata({ examples: ['Europe'] }),
          ),
        ),
        emails: v.array(EmailSchema),
        employee_number: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'An Employee Number, Employee ID or Employee Code, is a unique number that has been assigned to each individual staff member within a company.',
            ),
            v.metadata({ examples: ['123456-AB'] }),
          ),
        ),
        first_name: v.optional(FirstNameSchema),
        image: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.metadata({ examples: ['https://logo.clearbit.com/spacex.com?s=128'] }),
          ),
        ),
        language: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('language code according to ISO 639-1. For the United States - EN'),
            v.metadata({ examples: ['EN'] }),
          ),
        ),
        last_name: v.optional(LastNameSchema),
        parent_id: v.optional(v.pipe(v.nullable(v.string()), v.metadata({ examples: ['54321'] }))),
        password: v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['supersecretpassword'], writeOnly: true })),
        ),
        phone_numbers: v.optional(v.array(PhoneNumberSchema)),
        status: v.optional(v.pipe(v.nullable(v.string()), v.metadata({ examples: ['active'] }))),
        title: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('The job title of the person.'),
            v.metadata({ examples: ['CEO'] }),
          ),
        ),
        updated_at: v.optional(
          v.pipe(
            v.string(),
            v.metadata({ examples: ['2017-08-12T20:43:21.291Z'], readOnly: true }),
          ),
        ),
        username: v.optional(
          v.pipe(v.nullable(v.string()), v.metadata({ examples: ['masterofcoin'] })),
        ),
      }),
    )
    .output(UpdateUserResponseSchema),
}
