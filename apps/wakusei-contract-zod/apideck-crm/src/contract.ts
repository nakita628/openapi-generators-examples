import { oc } from '@orpc/contract'
import * as z from 'zod'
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
      z.object({
        raw: z.stringbool().default(false).exactOptional(),
        cursor: z.string().nullable().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(200),
          )
          .default(20)
          .exactOptional(),
        filter: ActivitiesFilterSchema.exactOptional(),
        fields: z.string().nullable().exactOptional(),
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
      z.object({
        raw: z.stringbool().default(false).exactOptional(),
        account_id: z
          .string()
          .nullable()
          .meta({ examples: ['12345'] })
          .exactOptional(),
        activity_date: z
          .string()
          .nullable()
          .meta({ examples: ['2021-05-01'] })
          .exactOptional(),
        activity_datetime: z
          .string()
          .nullable()
          .meta({ examples: ['2021-05-01T12:00:00.000Z'] })
          .exactOptional(),
        all_day_event: z
          .boolean()
          .meta({ examples: [false] })
          .exactOptional(),
        archived: z
          .boolean()
          .meta({ examples: [false] })
          .exactOptional(),
        asset_id: z
          .string()
          .nullable()
          .meta({ examples: ['12345'] })
          .exactOptional(),
        attendees: z.array(ActivityAttendeeSchema).exactOptional(),
        campaign_id: z
          .string()
          .nullable()
          .meta({ examples: ['12345'] })
          .exactOptional(),
        case_id: z
          .string()
          .nullable()
          .meta({ examples: ['12345'] })
          .exactOptional(),
        child: z
          .boolean()
          .meta({ examples: [false] })
          .exactOptional(),
        company_id: z
          .string()
          .nullable()
          .meta({ examples: ['12345'] })
          .exactOptional(),
        contact_id: z
          .string()
          .nullable()
          .meta({ examples: ['12345'] })
          .exactOptional(),
        contract_id: z
          .string()
          .nullable()
          .meta({ examples: ['12345'] })
          .exactOptional(),
        created_at: z
          .string()
          .meta({ examples: ['2020-09-30T07:43:32.000Z'], readOnly: true })
          .exactOptional(),
        created_by: z
          .string()
          .nullable()
          .meta({ examples: ['12345'], readOnly: true })
          .exactOptional(),
        custom_fields: z.array(CustomFieldSchema).exactOptional(),
        custom_object_id: z
          .string()
          .nullable()
          .meta({ examples: ['12345'] })
          .exactOptional(),
        deleted: z
          .boolean()
          .meta({ examples: [false] })
          .exactOptional(),
        description: z
          .string()
          .nullable()
          .meta({ examples: ['More info about the meeting'] })
          .exactOptional(),
        done: z
          .boolean()
          .meta({ description: 'Whether the Activity is done or not', examples: [false] })
          .exactOptional(),
        downstream_id: z
          .string()
          .nullable()
          .meta({
            description: 'The third-party API ID of original entity',
            examples: ['12345'],
            readOnly: true,
          })
          .exactOptional(),
        duration_minutes: z
          .int()
          .nullable()
          .meta({ examples: [30], readOnly: true })
          .exactOptional(),
        duration_seconds: z
          .int()
          .min(0)
          .nullable()
          .meta({ examples: [1800] })
          .exactOptional(),
        end_date: z
          .string()
          .nullable()
          .meta({ examples: ['2021-05-01'] })
          .exactOptional(),
        end_datetime: z
          .string()
          .nullable()
          .meta({ examples: ['2021-05-01T12:30:00.000Z'] })
          .exactOptional(),
        event_sub_type: z
          .string()
          .nullable()
          .meta({ examples: ['debrief'] })
          .exactOptional(),
        group_event: z
          .boolean()
          .meta({ examples: [true] })
          .exactOptional(),
        group_event_type: z
          .string()
          .nullable()
          .meta({ examples: ['Proposed'] })
          .exactOptional(),
        id: z
          .string()
          .meta({ examples: ['12345'], readOnly: true })
          .exactOptional(),
        lead_id: z
          .string()
          .nullable()
          .meta({ examples: ['12345'] })
          .exactOptional(),
        location: z
          .string()
          .nullable()
          .meta({ examples: ['Space'] })
          .exactOptional(),
        location_address: AddressSchema.exactOptional(),
        note: z
          .string()
          .nullable()
          .meta({ examples: ['An internal note about the meeting'] })
          .exactOptional(),
        opportunity_id: z
          .string()
          .nullable()
          .meta({ examples: ['12345'] })
          .exactOptional(),
        owner_id: z
          .string()
          .nullable()
          .meta({ examples: ['12345'] })
          .exactOptional(),
        private: z
          .boolean()
          .meta({ examples: [true] })
          .exactOptional(),
        product_id: z
          .string()
          .nullable()
          .meta({ examples: ['12345'] })
          .exactOptional(),
        recurrent: z
          .boolean()
          .meta({ examples: [false] })
          .exactOptional(),
        reminder_datetime: z
          .string()
          .nullable()
          .meta({ examples: ['2021-05-01T17:00:00.000Z'] })
          .exactOptional(),
        reminder_set: z
          .boolean()
          .nullable()
          .meta({ examples: [false] })
          .exactOptional(),
        show_as: z
          .enum(['free', 'busy'])
          .meta({ examples: ['busy'] })
          .exactOptional(),
        solution_id: z
          .string()
          .nullable()
          .meta({ examples: ['12345'] })
          .exactOptional(),
        start_datetime: z
          .string()
          .nullable()
          .meta({ examples: ['2021-05-01T12:00:00.000Z'] })
          .exactOptional(),
        title: z
          .string()
          .nullable()
          .meta({ examples: ['Meeting'] })
          .exactOptional(),
        type: z
          .enum([
            'call',
            'meeting',
            'email',
            'note',
            'task',
            'deadline',
            'send-letter',
            'send-quote',
            'other',
          ])
          .meta({ examples: ['meeting'] }),
        updated_at: z
          .string()
          .meta({ examples: ['2020-09-30T07:43:32.000Z'], readOnly: true })
          .exactOptional(),
        updated_by: z
          .string()
          .nullable()
          .meta({ examples: ['12345'], readOnly: true })
          .exactOptional(),
        user_id: z
          .string()
          .nullable()
          .meta({ examples: ['12345'] })
          .exactOptional(),
        video_conference_id: z
          .string()
          .meta({ examples: ['zoom:88120759396'] })
          .exactOptional(),
        video_conference_url: z
          .string()
          .meta({ examples: ['https://us02web.zoom.us/j/88120759396'] })
          .exactOptional(),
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
      z.object({
        id: z.string(),
        raw: z.stringbool().default(false).exactOptional(),
        fields: z.string().nullable().exactOptional(),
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
    .input(z.object({ id: z.string(), raw: z.stringbool().default(false).exactOptional() }))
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
      z.object({
        id: z.string(),
        raw: z.stringbool().default(false).exactOptional(),
        account_id: z
          .string()
          .nullable()
          .meta({ examples: ['12345'] })
          .exactOptional(),
        activity_date: z
          .string()
          .nullable()
          .meta({ examples: ['2021-05-01'] })
          .exactOptional(),
        activity_datetime: z
          .string()
          .nullable()
          .meta({ examples: ['2021-05-01T12:00:00.000Z'] })
          .exactOptional(),
        all_day_event: z
          .boolean()
          .meta({ examples: [false] })
          .exactOptional(),
        archived: z
          .boolean()
          .meta({ examples: [false] })
          .exactOptional(),
        asset_id: z
          .string()
          .nullable()
          .meta({ examples: ['12345'] })
          .exactOptional(),
        attendees: z.array(ActivityAttendeeSchema).exactOptional(),
        campaign_id: z
          .string()
          .nullable()
          .meta({ examples: ['12345'] })
          .exactOptional(),
        case_id: z
          .string()
          .nullable()
          .meta({ examples: ['12345'] })
          .exactOptional(),
        child: z
          .boolean()
          .meta({ examples: [false] })
          .exactOptional(),
        company_id: z
          .string()
          .nullable()
          .meta({ examples: ['12345'] })
          .exactOptional(),
        contact_id: z
          .string()
          .nullable()
          .meta({ examples: ['12345'] })
          .exactOptional(),
        contract_id: z
          .string()
          .nullable()
          .meta({ examples: ['12345'] })
          .exactOptional(),
        created_at: z
          .string()
          .meta({ examples: ['2020-09-30T07:43:32.000Z'], readOnly: true })
          .exactOptional(),
        created_by: z
          .string()
          .nullable()
          .meta({ examples: ['12345'], readOnly: true })
          .exactOptional(),
        custom_fields: z.array(CustomFieldSchema).exactOptional(),
        custom_object_id: z
          .string()
          .nullable()
          .meta({ examples: ['12345'] })
          .exactOptional(),
        deleted: z
          .boolean()
          .meta({ examples: [false] })
          .exactOptional(),
        description: z
          .string()
          .nullable()
          .meta({ examples: ['More info about the meeting'] })
          .exactOptional(),
        done: z
          .boolean()
          .meta({ description: 'Whether the Activity is done or not', examples: [false] })
          .exactOptional(),
        downstream_id: z
          .string()
          .nullable()
          .meta({
            description: 'The third-party API ID of original entity',
            examples: ['12345'],
            readOnly: true,
          })
          .exactOptional(),
        duration_minutes: z
          .int()
          .nullable()
          .meta({ examples: [30], readOnly: true })
          .exactOptional(),
        duration_seconds: z
          .int()
          .min(0)
          .nullable()
          .meta({ examples: [1800] })
          .exactOptional(),
        end_date: z
          .string()
          .nullable()
          .meta({ examples: ['2021-05-01'] })
          .exactOptional(),
        end_datetime: z
          .string()
          .nullable()
          .meta({ examples: ['2021-05-01T12:30:00.000Z'] })
          .exactOptional(),
        event_sub_type: z
          .string()
          .nullable()
          .meta({ examples: ['debrief'] })
          .exactOptional(),
        group_event: z
          .boolean()
          .meta({ examples: [true] })
          .exactOptional(),
        group_event_type: z
          .string()
          .nullable()
          .meta({ examples: ['Proposed'] })
          .exactOptional(),
        lead_id: z
          .string()
          .nullable()
          .meta({ examples: ['12345'] })
          .exactOptional(),
        location: z
          .string()
          .nullable()
          .meta({ examples: ['Space'] })
          .exactOptional(),
        location_address: AddressSchema.exactOptional(),
        note: z
          .string()
          .nullable()
          .meta({ examples: ['An internal note about the meeting'] })
          .exactOptional(),
        opportunity_id: z
          .string()
          .nullable()
          .meta({ examples: ['12345'] })
          .exactOptional(),
        owner_id: z
          .string()
          .nullable()
          .meta({ examples: ['12345'] })
          .exactOptional(),
        private: z
          .boolean()
          .meta({ examples: [true] })
          .exactOptional(),
        product_id: z
          .string()
          .nullable()
          .meta({ examples: ['12345'] })
          .exactOptional(),
        recurrent: z
          .boolean()
          .meta({ examples: [false] })
          .exactOptional(),
        reminder_datetime: z
          .string()
          .nullable()
          .meta({ examples: ['2021-05-01T17:00:00.000Z'] })
          .exactOptional(),
        reminder_set: z
          .boolean()
          .nullable()
          .meta({ examples: [false] })
          .exactOptional(),
        show_as: z
          .enum(['free', 'busy'])
          .meta({ examples: ['busy'] })
          .exactOptional(),
        solution_id: z
          .string()
          .nullable()
          .meta({ examples: ['12345'] })
          .exactOptional(),
        start_datetime: z
          .string()
          .nullable()
          .meta({ examples: ['2021-05-01T12:00:00.000Z'] })
          .exactOptional(),
        title: z
          .string()
          .nullable()
          .meta({ examples: ['Meeting'] })
          .exactOptional(),
        type: z
          .enum([
            'call',
            'meeting',
            'email',
            'note',
            'task',
            'deadline',
            'send-letter',
            'send-quote',
            'other',
          ])
          .meta({ examples: ['meeting'] }),
        updated_at: z
          .string()
          .meta({ examples: ['2020-09-30T07:43:32.000Z'], readOnly: true })
          .exactOptional(),
        updated_by: z
          .string()
          .nullable()
          .meta({ examples: ['12345'], readOnly: true })
          .exactOptional(),
        user_id: z
          .string()
          .nullable()
          .meta({ examples: ['12345'] })
          .exactOptional(),
        video_conference_id: z
          .string()
          .meta({ examples: ['zoom:88120759396'] })
          .exactOptional(),
        video_conference_url: z
          .string()
          .meta({ examples: ['https://us02web.zoom.us/j/88120759396'] })
          .exactOptional(),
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
      z.object({
        raw: z.stringbool().default(false).exactOptional(),
        cursor: z.string().nullable().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(200),
          )
          .default(20)
          .exactOptional(),
        filter: CompaniesFilterSchema.exactOptional(),
        sort: CompaniesSortSchema.exactOptional(),
        fields: z.string().nullable().exactOptional(),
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
      z.object({
        raw: z.stringbool().default(false).exactOptional(),
        abn_branch: z
          .string()
          .nullable()
          .meta({
            description:
              'An ABN Branch (also known as a GST Branch) is used if part of your business needs to account for GST separately from its parent entity.',
            examples: ['123'],
          })
          .exactOptional(),
        abn_or_tfn: z
          .string()
          .nullable()
          .meta({
            description:
              'An ABN is necessary for operating a business, while a TFN (Tax File Number) is required for any person working in Australia.',
            examples: ['46 115 614 695'],
          })
          .exactOptional(),
        acn: z
          .string()
          .nullable()
          .meta({
            description:
              'The Australian Company Number (ACN) is a nine digit number with the last digit being a check digit calculated using a modified modulus 10 calculation. ASIC has adopted a convention of always printing and displaying the ACN in the format XXX XXX XXX; three blocks of three characters, each block separated by a blank.',
            examples: ['XXX XXX XXX'],
          })
          .exactOptional(),
        addresses: z.array(AddressSchema).exactOptional(),
        annual_revenue: z
          .string()
          .nullable()
          .meta({ description: 'Annual revenue', examples: ['+$35m'] })
          .exactOptional(),
        bank_accounts: z.array(BankAccountSchema).exactOptional(),
        birthday: z.iso
          .date()
          .nullable()
          .meta({ description: 'The date of birth of the person.', examples: ['2000-08-12'] })
          .exactOptional(),
        created_at: z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2020-09-30T07:43:32.000Z'], readOnly: true })
          .exactOptional(),
        created_by: z
          .string()
          .nullable()
          .meta({ examples: ['12345'], readOnly: true })
          .exactOptional(),
        currency: CurrencySchema.exactOptional(),
        custom_fields: z.array(CustomFieldSchema).exactOptional(),
        deleted: z
          .boolean()
          .meta({ examples: [false], readOnly: true })
          .exactOptional(),
        description: z
          .string()
          .nullable()
          .meta({
            examples: [
              'Space Exploration Technologies Corp. is an American aerospace manufacturer, space transportation services and communications company headquartered in Hawthorne, California.',
            ],
          })
          .exactOptional(),
        emails: z.array(EmailSchema).exactOptional(),
        fax: z
          .string()
          .nullable()
          .meta({ examples: ['+12129876543'] })
          .exactOptional(),
        first_name: FirstNameSchema.exactOptional(),
        id: z
          .string()
          .meta({ examples: ['12345'], readOnly: true })
          .exactOptional(),
        image: z
          .string()
          .nullable()
          .meta({ examples: ['https://www.spacex.com/static/images/share.jpg'] })
          .exactOptional(),
        industry: z
          .string()
          .nullable()
          .meta({ description: 'Industry', examples: ['Apparel'] })
          .exactOptional(),
        interaction_count: z
          .int()
          .nullable()
          .meta({ examples: [1], readOnly: true })
          .exactOptional(),
        last_activity_at: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ examples: ['2020-09-30T07:43:32.000Z'], readOnly: true })
          .exactOptional(),
        last_name: LastNameSchema.exactOptional(),
        name: z
          .string()
          .min(1)
          .meta({ examples: ['SpaceX'] }),
        number_of_employees: z
          .string()
          .nullable()
          .meta({ description: 'Number of employees', examples: ['500-1000'] })
          .exactOptional(),
        owner_id: z
          .string()
          .meta({ examples: ['12345'] })
          .exactOptional(),
        ownership: z
          .string()
          .nullable()
          .meta({ description: 'Ownership', examples: ['Public'] })
          .exactOptional(),
        parent_id: z
          .string()
          .meta({ description: 'Parent ID', examples: ['22345'], readOnly: true })
          .exactOptional(),
        payee_number: z
          .string()
          .nullable()
          .meta({ examples: ['78932EN'] })
          .exactOptional(),
        phone_numbers: z.array(PhoneNumberSchema).exactOptional(),
        read_only: z
          .boolean()
          .nullable()
          .meta({ examples: [false] })
          .exactOptional(),
        row_type: z
          .object({
            id: z
              .string()
              .meta({ examples: ['12345'] })
              .exactOptional(),
            name: z
              .string()
              .meta({ examples: ['Customer Account'] })
              .exactOptional(),
          })
          .exactOptional(),
        sales_tax_number: z
          .string()
          .nullable()
          .meta({ examples: ['12456EN'] })
          .exactOptional(),
        salutation: z
          .string()
          .nullable()
          .meta({
            description: "A formal salutation for the person. For example, 'Mr', 'Mrs'",
            examples: ['Mr'],
          })
          .exactOptional(),
        social_links: z.array(SocialLinkSchema).exactOptional(),
        status: z
          .string()
          .nullable()
          .meta({ examples: ['Open'] })
          .exactOptional(),
        tags: TagsSchema.exactOptional(),
        updated_at: z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2020-09-30T07:43:32.000Z'], readOnly: true })
          .exactOptional(),
        updated_by: z
          .string()
          .nullable()
          .meta({ examples: ['12345'], readOnly: true })
          .exactOptional(),
        vat_number: z
          .string()
          .nullable()
          .meta({ description: 'VAT number', examples: ['BE0689615164'] })
          .exactOptional(),
        websites: z.array(WebsiteSchema).exactOptional(),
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
      z.object({
        id: z.string(),
        raw: z.stringbool().default(false).exactOptional(),
        fields: z.string().nullable().exactOptional(),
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
    .input(z.object({ id: z.string(), raw: z.stringbool().default(false).exactOptional() }))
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
      z.object({
        id: z.string(),
        raw: z.stringbool().default(false).exactOptional(),
        abn_branch: z
          .string()
          .nullable()
          .meta({
            description:
              'An ABN Branch (also known as a GST Branch) is used if part of your business needs to account for GST separately from its parent entity.',
            examples: ['123'],
          })
          .exactOptional(),
        abn_or_tfn: z
          .string()
          .nullable()
          .meta({
            description:
              'An ABN is necessary for operating a business, while a TFN (Tax File Number) is required for any person working in Australia.',
            examples: ['46 115 614 695'],
          })
          .exactOptional(),
        acn: z
          .string()
          .nullable()
          .meta({
            description:
              'The Australian Company Number (ACN) is a nine digit number with the last digit being a check digit calculated using a modified modulus 10 calculation. ASIC has adopted a convention of always printing and displaying the ACN in the format XXX XXX XXX; three blocks of three characters, each block separated by a blank.',
            examples: ['XXX XXX XXX'],
          })
          .exactOptional(),
        addresses: z.array(AddressSchema).exactOptional(),
        annual_revenue: z
          .string()
          .nullable()
          .meta({ description: 'Annual revenue', examples: ['+$35m'] })
          .exactOptional(),
        bank_accounts: z.array(BankAccountSchema).exactOptional(),
        birthday: z.iso
          .date()
          .nullable()
          .meta({ description: 'The date of birth of the person.', examples: ['2000-08-12'] })
          .exactOptional(),
        created_at: z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2020-09-30T07:43:32.000Z'], readOnly: true })
          .exactOptional(),
        created_by: z
          .string()
          .nullable()
          .meta({ examples: ['12345'], readOnly: true })
          .exactOptional(),
        currency: CurrencySchema.exactOptional(),
        custom_fields: z.array(CustomFieldSchema).exactOptional(),
        deleted: z
          .boolean()
          .meta({ examples: [false], readOnly: true })
          .exactOptional(),
        description: z
          .string()
          .nullable()
          .meta({
            examples: [
              'Space Exploration Technologies Corp. is an American aerospace manufacturer, space transportation services and communications company headquartered in Hawthorne, California.',
            ],
          })
          .exactOptional(),
        emails: z.array(EmailSchema).exactOptional(),
        fax: z
          .string()
          .nullable()
          .meta({ examples: ['+12129876543'] })
          .exactOptional(),
        first_name: FirstNameSchema.exactOptional(),
        image: z
          .string()
          .nullable()
          .meta({ examples: ['https://www.spacex.com/static/images/share.jpg'] })
          .exactOptional(),
        industry: z
          .string()
          .nullable()
          .meta({ description: 'Industry', examples: ['Apparel'] })
          .exactOptional(),
        interaction_count: z
          .int()
          .nullable()
          .meta({ examples: [1], readOnly: true })
          .exactOptional(),
        last_activity_at: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ examples: ['2020-09-30T07:43:32.000Z'], readOnly: true })
          .exactOptional(),
        last_name: LastNameSchema.exactOptional(),
        name: z
          .string()
          .min(1)
          .meta({ examples: ['SpaceX'] }),
        number_of_employees: z
          .string()
          .nullable()
          .meta({ description: 'Number of employees', examples: ['500-1000'] })
          .exactOptional(),
        owner_id: z
          .string()
          .meta({ examples: ['12345'] })
          .exactOptional(),
        ownership: z
          .string()
          .nullable()
          .meta({ description: 'Ownership', examples: ['Public'] })
          .exactOptional(),
        parent_id: z
          .string()
          .meta({ description: 'Parent ID', examples: ['22345'], readOnly: true })
          .exactOptional(),
        payee_number: z
          .string()
          .nullable()
          .meta({ examples: ['78932EN'] })
          .exactOptional(),
        phone_numbers: z.array(PhoneNumberSchema).exactOptional(),
        read_only: z
          .boolean()
          .nullable()
          .meta({ examples: [false] })
          .exactOptional(),
        row_type: z
          .object({
            id: z
              .string()
              .meta({ examples: ['12345'] })
              .exactOptional(),
            name: z
              .string()
              .meta({ examples: ['Customer Account'] })
              .exactOptional(),
          })
          .exactOptional(),
        sales_tax_number: z
          .string()
          .nullable()
          .meta({ examples: ['12456EN'] })
          .exactOptional(),
        salutation: z
          .string()
          .nullable()
          .meta({
            description: "A formal salutation for the person. For example, 'Mr', 'Mrs'",
            examples: ['Mr'],
          })
          .exactOptional(),
        social_links: z.array(SocialLinkSchema).exactOptional(),
        status: z
          .string()
          .nullable()
          .meta({ examples: ['Open'] })
          .exactOptional(),
        tags: TagsSchema.exactOptional(),
        updated_at: z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2020-09-30T07:43:32.000Z'], readOnly: true })
          .exactOptional(),
        updated_by: z
          .string()
          .nullable()
          .meta({ examples: ['12345'], readOnly: true })
          .exactOptional(),
        vat_number: z
          .string()
          .nullable()
          .meta({ description: 'VAT number', examples: ['BE0689615164'] })
          .exactOptional(),
        websites: z.array(WebsiteSchema).exactOptional(),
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
      z.object({
        raw: z.stringbool().default(false).exactOptional(),
        cursor: z.string().nullable().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(200),
          )
          .default(20)
          .exactOptional(),
        filter: ContactsFilterSchema.exactOptional(),
        sort: ContactsSortSchema.exactOptional(),
        fields: z.string().nullable().exactOptional(),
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
      z.object({
        raw: z.stringbool().default(false).exactOptional(),
        active: z
          .boolean()
          .nullable()
          .meta({ examples: [true] })
          .exactOptional(),
        addresses: z.array(AddressSchema).exactOptional(),
        birthday: z
          .string()
          .nullable()
          .meta({ examples: ['2000-08-12'] })
          .exactOptional(),
        company_id: z
          .string()
          .nullable()
          .meta({ examples: ['23456'] })
          .exactOptional(),
        company_name: z
          .string()
          .nullable()
          .meta({ examples: ['23456'] })
          .exactOptional(),
        created_at: z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2017-08-12T20:43:21.291Z'], readOnly: true })
          .exactOptional(),
        current_balance: z
          .number()
          .nullable()
          .meta({ examples: [10.5] })
          .exactOptional(),
        custom_fields: z.array(CustomFieldSchema).exactOptional(),
        department: z
          .string()
          .nullable()
          .meta({ examples: ['Engineering'] })
          .exactOptional(),
        description: z
          .string()
          .nullable()
          .meta({ examples: ['Internal champion'] })
          .exactOptional(),
        email_domain: z
          .string()
          .nullable()
          .meta({ examples: ['gmail.com'] })
          .exactOptional(),
        emails: z.array(EmailSchema).exactOptional(),
        fax: z
          .string()
          .nullable()
          .meta({ examples: ['+12129876543'] })
          .exactOptional(),
        first_call_at: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ examples: ['2020-09-30T07:43:32.000Z'], readOnly: true })
          .exactOptional(),
        first_email_at: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ examples: ['2020-09-30T07:43:32.000Z'], readOnly: true })
          .exactOptional(),
        first_name: z
          .string()
          .nullable()
          .meta({ examples: ['Elon'] })
          .exactOptional(),
        gender: z
          .enum(['male', 'female', 'unisex'])
          .nullable()
          .meta({ examples: ['female'] })
          .exactOptional(),
        id: z
          .string()
          .meta({ examples: ['12345'], readOnly: true })
          .exactOptional(),
        image: z
          .string()
          .nullable()
          .meta({ examples: ['https://unavatar.io/elon-musk'], deprecated: true })
          .exactOptional(),
        language: z
          .string()
          .nullable()
          .meta({
            description: 'language code according to ISO 639-1. For the United States - EN',
            examples: ['EN'],
          })
          .exactOptional(),
        last_activity_at: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ examples: ['2020-09-30T07:43:32.000Z'], readOnly: true })
          .exactOptional(),
        last_name: z
          .string()
          .nullable()
          .meta({ examples: ['Musk'] })
          .exactOptional(),
        lead_id: z
          .string()
          .nullable()
          .meta({ examples: ['34567'] })
          .exactOptional(),
        lead_source: z
          .string()
          .nullable()
          .meta({ examples: ['Cold Call'] })
          .exactOptional(),
        middle_name: z
          .string()
          .nullable()
          .meta({ examples: ['D.'] })
          .exactOptional(),
        name: z
          .string()
          .min(1)
          .meta({ examples: ['Elon Musk'] }),
        owner_id: z
          .string()
          .nullable()
          .meta({ examples: ['54321'] })
          .exactOptional(),
        phone_numbers: z.array(PhoneNumberSchema).exactOptional(),
        photo_url: z
          .string()
          .nullable()
          .meta({
            description: 'The URL of the photo of a person.',
            examples: ['https://unavatar.io/elon-musk'],
          })
          .exactOptional(),
        prefix: z
          .string()
          .nullable()
          .meta({ examples: ['Mr.'] })
          .exactOptional(),
        social_links: z.array(SocialLinkSchema).exactOptional(),
        status: z
          .string()
          .nullable()
          .meta({ examples: ['open'] })
          .exactOptional(),
        suffix: z
          .string()
          .nullable()
          .meta({ examples: ['PhD'] })
          .exactOptional(),
        tags: TagsSchema.exactOptional(),
        title: z
          .string()
          .nullable()
          .meta({ examples: ['CEO'] })
          .exactOptional(),
        type: z
          .enum(['customer', 'supplier', 'employee', 'personal'])
          .nullable()
          .meta({ examples: ['personal'] })
          .exactOptional(),
        updated_at: z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2017-08-12T20:43:21.291Z'], readOnly: true })
          .exactOptional(),
        websites: z.array(WebsiteSchema).exactOptional(),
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
      z.object({
        id: z.string(),
        raw: z.stringbool().default(false).exactOptional(),
        fields: z.string().nullable().exactOptional(),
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
    .input(z.object({ id: z.string(), raw: z.stringbool().default(false).exactOptional() }))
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
      z.object({
        id: z.string(),
        raw: z.stringbool().default(false).exactOptional(),
        active: z
          .boolean()
          .nullable()
          .meta({ examples: [true] })
          .exactOptional(),
        addresses: z.array(AddressSchema).exactOptional(),
        birthday: z
          .string()
          .nullable()
          .meta({ examples: ['2000-08-12'] })
          .exactOptional(),
        company_id: z
          .string()
          .nullable()
          .meta({ examples: ['23456'] })
          .exactOptional(),
        company_name: z
          .string()
          .nullable()
          .meta({ examples: ['23456'] })
          .exactOptional(),
        created_at: z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2017-08-12T20:43:21.291Z'], readOnly: true })
          .exactOptional(),
        current_balance: z
          .number()
          .nullable()
          .meta({ examples: [10.5] })
          .exactOptional(),
        custom_fields: z.array(CustomFieldSchema).exactOptional(),
        department: z
          .string()
          .nullable()
          .meta({ examples: ['Engineering'] })
          .exactOptional(),
        description: z
          .string()
          .nullable()
          .meta({ examples: ['Internal champion'] })
          .exactOptional(),
        email_domain: z
          .string()
          .nullable()
          .meta({ examples: ['gmail.com'] })
          .exactOptional(),
        emails: z.array(EmailSchema).exactOptional(),
        fax: z
          .string()
          .nullable()
          .meta({ examples: ['+12129876543'] })
          .exactOptional(),
        first_call_at: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ examples: ['2020-09-30T07:43:32.000Z'], readOnly: true })
          .exactOptional(),
        first_email_at: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ examples: ['2020-09-30T07:43:32.000Z'], readOnly: true })
          .exactOptional(),
        first_name: z
          .string()
          .nullable()
          .meta({ examples: ['Elon'] })
          .exactOptional(),
        gender: z
          .enum(['male', 'female', 'unisex'])
          .nullable()
          .meta({ examples: ['female'] })
          .exactOptional(),
        image: z
          .string()
          .nullable()
          .meta({ examples: ['https://unavatar.io/elon-musk'], deprecated: true })
          .exactOptional(),
        language: z
          .string()
          .nullable()
          .meta({
            description: 'language code according to ISO 639-1. For the United States - EN',
            examples: ['EN'],
          })
          .exactOptional(),
        last_activity_at: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ examples: ['2020-09-30T07:43:32.000Z'], readOnly: true })
          .exactOptional(),
        last_name: z
          .string()
          .nullable()
          .meta({ examples: ['Musk'] })
          .exactOptional(),
        lead_id: z
          .string()
          .nullable()
          .meta({ examples: ['34567'] })
          .exactOptional(),
        lead_source: z
          .string()
          .nullable()
          .meta({ examples: ['Cold Call'] })
          .exactOptional(),
        middle_name: z
          .string()
          .nullable()
          .meta({ examples: ['D.'] })
          .exactOptional(),
        name: z
          .string()
          .min(1)
          .meta({ examples: ['Elon Musk'] }),
        owner_id: z
          .string()
          .nullable()
          .meta({ examples: ['54321'] })
          .exactOptional(),
        phone_numbers: z.array(PhoneNumberSchema).exactOptional(),
        photo_url: z
          .string()
          .nullable()
          .meta({
            description: 'The URL of the photo of a person.',
            examples: ['https://unavatar.io/elon-musk'],
          })
          .exactOptional(),
        prefix: z
          .string()
          .nullable()
          .meta({ examples: ['Mr.'] })
          .exactOptional(),
        social_links: z.array(SocialLinkSchema).exactOptional(),
        status: z
          .string()
          .nullable()
          .meta({ examples: ['open'] })
          .exactOptional(),
        suffix: z
          .string()
          .nullable()
          .meta({ examples: ['PhD'] })
          .exactOptional(),
        tags: TagsSchema.exactOptional(),
        title: z
          .string()
          .nullable()
          .meta({ examples: ['CEO'] })
          .exactOptional(),
        type: z
          .enum(['customer', 'supplier', 'employee', 'personal'])
          .nullable()
          .meta({ examples: ['personal'] })
          .exactOptional(),
        updated_at: z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2017-08-12T20:43:21.291Z'], readOnly: true })
          .exactOptional(),
        websites: z.array(WebsiteSchema).exactOptional(),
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
      z.object({
        raw: z.stringbool().default(false).exactOptional(),
        cursor: z.string().nullable().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(200),
          )
          .default(20)
          .exactOptional(),
        filter: LeadsFilterSchema.exactOptional(),
        sort: LeadsSortSchema.exactOptional(),
        fields: z.string().nullable().exactOptional(),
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
      z.object({
        raw: z.stringbool().default(false).exactOptional(),
        addresses: z.array(AddressSchema).exactOptional(),
        company_id: z
          .string()
          .nullable()
          .meta({ examples: ['2'] })
          .exactOptional(),
        company_name: z
          .string()
          .nullable()
          .meta({ examples: ['Spacex'] }),
        contact_id: z
          .string()
          .nullable()
          .meta({ examples: ['2'] })
          .exactOptional(),
        created_at: z
          .string()
          .meta({ examples: ['2020-09-30T07:43:32.000Z'], readOnly: true })
          .exactOptional(),
        currency: CurrencySchema.exactOptional(),
        custom_fields: z.array(CustomFieldSchema).exactOptional(),
        description: z
          .string()
          .nullable()
          .meta({ examples: ['A thinker'] })
          .exactOptional(),
        emails: z.array(EmailSchema).exactOptional(),
        fax: z
          .string()
          .nullable()
          .meta({ examples: ['+12129876543'] })
          .exactOptional(),
        first_name: z
          .string()
          .nullable()
          .meta({ examples: ['Elon'] })
          .exactOptional(),
        id: z
          .string()
          .meta({ examples: ['12345'], readOnly: true })
          .exactOptional(),
        language: z
          .string()
          .nullable()
          .meta({
            description: 'language code according to ISO 639-1. For the United States - EN',
            examples: ['EN'],
          })
          .exactOptional(),
        last_name: z
          .string()
          .nullable()
          .meta({ examples: ['Musk'] })
          .exactOptional(),
        lead_source: z
          .string()
          .nullable()
          .meta({ examples: ['Cold Call'] })
          .exactOptional(),
        monetary_amount: z
          .number()
          .nullable()
          .meta({ examples: [75000] })
          .exactOptional(),
        name: z
          .string()
          .min(1)
          .meta({ examples: ['Elon Musk'] }),
        owner_id: z
          .string()
          .meta({ examples: ['54321'] })
          .exactOptional(),
        phone_numbers: z.array(PhoneNumberSchema).exactOptional(),
        prefix: z
          .string()
          .nullable()
          .meta({ examples: ['Sir'] })
          .exactOptional(),
        social_links: z.array(SocialLinkSchema).exactOptional(),
        status: z
          .string()
          .nullable()
          .meta({ examples: ['New'] })
          .exactOptional(),
        tags: TagsSchema.exactOptional(),
        title: z
          .string()
          .nullable()
          .meta({ examples: ['CEO'] })
          .exactOptional(),
        updated_at: z
          .string()
          .meta({ examples: ['2020-09-30T07:43:32.000Z'], readOnly: true })
          .exactOptional(),
        websites: z.array(WebsiteSchema).exactOptional(),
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
      z.object({
        id: z.string(),
        raw: z.stringbool().default(false).exactOptional(),
        fields: z.string().nullable().exactOptional(),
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
    .input(z.object({ id: z.string(), raw: z.stringbool().default(false).exactOptional() }))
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
      z.object({
        id: z.string(),
        raw: z.stringbool().default(false).exactOptional(),
        addresses: z.array(AddressSchema).exactOptional(),
        company_id: z
          .string()
          .nullable()
          .meta({ examples: ['2'] })
          .exactOptional(),
        company_name: z
          .string()
          .nullable()
          .meta({ examples: ['Spacex'] }),
        contact_id: z
          .string()
          .nullable()
          .meta({ examples: ['2'] })
          .exactOptional(),
        created_at: z
          .string()
          .meta({ examples: ['2020-09-30T07:43:32.000Z'], readOnly: true })
          .exactOptional(),
        currency: CurrencySchema.exactOptional(),
        custom_fields: z.array(CustomFieldSchema).exactOptional(),
        description: z
          .string()
          .nullable()
          .meta({ examples: ['A thinker'] })
          .exactOptional(),
        emails: z.array(EmailSchema).exactOptional(),
        fax: z
          .string()
          .nullable()
          .meta({ examples: ['+12129876543'] })
          .exactOptional(),
        first_name: z
          .string()
          .nullable()
          .meta({ examples: ['Elon'] })
          .exactOptional(),
        language: z
          .string()
          .nullable()
          .meta({
            description: 'language code according to ISO 639-1. For the United States - EN',
            examples: ['EN'],
          })
          .exactOptional(),
        last_name: z
          .string()
          .nullable()
          .meta({ examples: ['Musk'] })
          .exactOptional(),
        lead_source: z
          .string()
          .nullable()
          .meta({ examples: ['Cold Call'] })
          .exactOptional(),
        monetary_amount: z
          .number()
          .nullable()
          .meta({ examples: [75000] })
          .exactOptional(),
        name: z
          .string()
          .min(1)
          .meta({ examples: ['Elon Musk'] }),
        owner_id: z
          .string()
          .meta({ examples: ['54321'] })
          .exactOptional(),
        phone_numbers: z.array(PhoneNumberSchema).exactOptional(),
        prefix: z
          .string()
          .nullable()
          .meta({ examples: ['Sir'] })
          .exactOptional(),
        social_links: z.array(SocialLinkSchema).exactOptional(),
        status: z
          .string()
          .nullable()
          .meta({ examples: ['New'] })
          .exactOptional(),
        tags: TagsSchema.exactOptional(),
        title: z
          .string()
          .nullable()
          .meta({ examples: ['CEO'] })
          .exactOptional(),
        updated_at: z
          .string()
          .meta({ examples: ['2020-09-30T07:43:32.000Z'], readOnly: true })
          .exactOptional(),
        websites: z.array(WebsiteSchema).exactOptional(),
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
      z.object({
        raw: z.stringbool().default(false).exactOptional(),
        cursor: z.string().nullable().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(200),
          )
          .default(20)
          .exactOptional(),
        fields: z.string().nullable().exactOptional(),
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
      z.object({
        raw: z.stringbool().default(false).exactOptional(),
        active: z
          .boolean()
          .nullable()
          .meta({ examples: [true] })
          .exactOptional(),
        company_id: z
          .string()
          .nullable()
          .meta({ examples: ['12345'] })
          .exactOptional(),
        contact_id: z
          .string()
          .nullable()
          .meta({ examples: ['12345'] })
          .exactOptional(),
        content: z
          .string()
          .meta({ examples: ['Office hours are 9AM-6PM'] })
          .exactOptional(),
        created_at: z
          .string()
          .meta({ examples: ['2020-09-30T07:43:32.000Z'], readOnly: true })
          .exactOptional(),
        created_by: z
          .string()
          .nullable()
          .meta({ examples: ['12345'], readOnly: true })
          .exactOptional(),
        id: z
          .string()
          .meta({ examples: ['12345'], readOnly: true })
          .exactOptional(),
        lead_id: z
          .string()
          .nullable()
          .meta({ examples: ['12345'] })
          .exactOptional(),
        opportunity_id: z
          .string()
          .nullable()
          .meta({ examples: ['12345'] })
          .exactOptional(),
        owner_id: z
          .string()
          .meta({ examples: ['12345'] })
          .exactOptional(),
        title: z
          .string()
          .meta({ examples: ['Meeting Notes'] })
          .exactOptional(),
        updated_at: z
          .string()
          .meta({ examples: ['2020-09-30T07:43:32.000Z'], readOnly: true })
          .exactOptional(),
        updated_by: z
          .string()
          .nullable()
          .meta({ examples: ['12345'], readOnly: true })
          .exactOptional(),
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
      z.object({
        id: z.string(),
        raw: z.stringbool().default(false).exactOptional(),
        fields: z.string().nullable().exactOptional(),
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
    .input(z.object({ id: z.string(), raw: z.stringbool().default(false).exactOptional() }))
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
      z.object({
        id: z.string(),
        raw: z.stringbool().default(false).exactOptional(),
        active: z
          .boolean()
          .nullable()
          .meta({ examples: [true] })
          .exactOptional(),
        company_id: z
          .string()
          .nullable()
          .meta({ examples: ['12345'] })
          .exactOptional(),
        contact_id: z
          .string()
          .nullable()
          .meta({ examples: ['12345'] })
          .exactOptional(),
        content: z
          .string()
          .meta({ examples: ['Office hours are 9AM-6PM'] })
          .exactOptional(),
        created_at: z
          .string()
          .meta({ examples: ['2020-09-30T07:43:32.000Z'], readOnly: true })
          .exactOptional(),
        created_by: z
          .string()
          .nullable()
          .meta({ examples: ['12345'], readOnly: true })
          .exactOptional(),
        lead_id: z
          .string()
          .nullable()
          .meta({ examples: ['12345'] })
          .exactOptional(),
        opportunity_id: z
          .string()
          .nullable()
          .meta({ examples: ['12345'] })
          .exactOptional(),
        owner_id: z
          .string()
          .meta({ examples: ['12345'] })
          .exactOptional(),
        title: z
          .string()
          .meta({ examples: ['Meeting Notes'] })
          .exactOptional(),
        updated_at: z
          .string()
          .meta({ examples: ['2020-09-30T07:43:32.000Z'], readOnly: true })
          .exactOptional(),
        updated_by: z
          .string()
          .nullable()
          .meta({ examples: ['12345'], readOnly: true })
          .exactOptional(),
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
      z.object({
        raw: z.stringbool().default(false).exactOptional(),
        cursor: z.string().nullable().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(200),
          )
          .default(20)
          .exactOptional(),
        filter: OpportunitiesFilterSchema.exactOptional(),
        sort: OpportunitiesSortSchema.exactOptional(),
        fields: z.string().nullable().exactOptional(),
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
      z.object({
        raw: z.stringbool().default(false).exactOptional(),
        close_date: z.iso
          .date()
          .nullable()
          .meta({
            description:
              'The actual closing date for the opportunity. If close_date is null, the opportunity is not closed yet.',
            examples: ['2020-10-30'],
          })
          .exactOptional(),
        company_id: z
          .string()
          .nullable()
          .meta({
            description: 'The unique identifier of the company associated with the opportunity.',
            examples: ['12345'],
          })
          .exactOptional(),
        company_name: z
          .string()
          .nullable()
          .meta({
            description: 'The name of the company associated with the opportunity.',
            examples: ['Copper'],
          })
          .exactOptional(),
        contact_id: z
          .string()
          .nullable()
          .meta({
            description: 'The unique identifier of the contact associated with the opportunity.',
            examples: ['12345'],
          })
          .exactOptional(),
        contact_ids: z
          .array(z.string().meta({ examples: ['12345'] }))
          .meta({
            description:
              'An array of unique identifiers of all contacts associated with the opportunity.',
          })
          .exactOptional(),
        created_at: z.iso
          .datetime({ offset: true })
          .meta({
            description: 'The date and time when the opportunity was created.',
            examples: ['2020-09-30T07:43:32.000Z'],
            readOnly: true,
          })
          .exactOptional(),
        created_by: z
          .string()
          .nullable()
          .meta({
            description: 'The unique identifier of the user who created the opportunity.',
            examples: ['12345'],
            readOnly: true,
          })
          .exactOptional(),
        currency: CurrencySchema.exactOptional(),
        custom_fields: z.array(CustomFieldSchema).exactOptional(),
        date_last_contacted: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({
            description: 'The date and time when the opportunity was last contacted.',
            examples: ['2020-09-30T00:00:00.000Z'],
            readOnly: true,
          })
          .exactOptional(),
        date_lead_created: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({
            description:
              'The date and time when the lead associated with the opportunity was created.',
            examples: ['2020-09-30T00:00:00.000Z'],
            readOnly: true,
          })
          .exactOptional(),
        date_stage_changed: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({
            description: 'The date and time when the stage of the opportunity was last changed.',
            examples: ['2020-09-30T00:00:00.000Z'],
            readOnly: true,
          })
          .exactOptional(),
        deleted: z
          .boolean()
          .meta({
            description: 'Indicates whether the opportunity has been deleted.',
            examples: [false],
            readOnly: true,
          })
          .exactOptional(),
        description: z
          .string()
          .nullable()
          .meta({
            description: 'A description of the opportunity.',
            examples: [
              'Opportunities are created for People and Companies that are interested in buying your products or services. Create Opportunities for People and Companies to move them through one of your Pipelines.',
            ],
          })
          .exactOptional(),
        expected_revenue: z
          .number()
          .nullable()
          .meta({
            description: 'The expected revenue from the opportunity',
            examples: [75000],
            readOnly: true,
          })
          .exactOptional(),
        id: z
          .string()
          .meta({
            description: 'A unique identifier for the opportunity.',
            examples: ['12345'],
            readOnly: true,
          })
          .exactOptional(),
        interaction_count: z
          .number()
          .nullable()
          .meta({
            description: 'The number of interactions with the opportunity.',
            examples: [0],
            readOnly: true,
          })
          .exactOptional(),
        last_activity_at: z
          .string()
          .nullable()
          .meta({
            description: 'The date and time of the last activity associated with the opportunity.',
            examples: ['2020-09-30T07:43:32.000Z'],
            readOnly: true,
          })
          .exactOptional(),
        lead_id: z
          .string()
          .nullable()
          .meta({
            description: 'The unique identifier of the lead associated with the opportunity.',
            examples: ['12345'],
          })
          .exactOptional(),
        lead_source: z
          .string()
          .nullable()
          .meta({
            description: 'The source of the lead associated with the opportunity.',
            examples: ['Website'],
          })
          .exactOptional(),
        loss_reason: z
          .string()
          .nullable()
          .meta({
            description: 'The reason why the opportunity was lost.',
            examples: ['No budget'],
          })
          .exactOptional(),
        loss_reason_id: z
          .string()
          .nullable()
          .meta({
            description: 'The unique identifier of the reason why the opportunity was lost.',
            examples: ['12345'],
          })
          .exactOptional(),
        monetary_amount: z
          .number()
          .nullable()
          .meta({
            description: 'The monetary value associated with the opportunity',
            examples: [75000],
          })
          .exactOptional(),
        owner_id: z
          .string()
          .nullable()
          .meta({
            description: 'The unique identifier of the user who owns the opportunity.',
            examples: ['12345'],
          })
          .exactOptional(),
        pipeline_id: z
          .string()
          .nullable()
          .meta({
            description: 'The unique identifier of the pipeline associated with the opportunity',
            examples: ['12345'],
          })
          .exactOptional(),
        pipeline_stage_id: z
          .string()
          .nullable()
          .meta({
            description:
              'The unique identifier of the stage in the pipeline associated with the opportunity.',
            examples: ['12345'],
          })
          .exactOptional(),
        primary_contact_id: z
          .string()
          .nullable()
          .meta({
            description:
              'The unique identifier of the primary contact associated with the opportunity.',
            examples: ['12345'],
          }),
        priority: z
          .string()
          .nullable()
          .meta({ description: 'The priority level of the opportunity.', examples: ['None'] })
          .exactOptional(),
        source_id: z
          .string()
          .nullable()
          .meta({
            description: 'The unique identifier of the source of the opportunity.',
            examples: ['12345'],
          })
          .exactOptional(),
        stage_last_changed_at: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({
            description: 'The date and time when the stage of the opportunity was last changed.',
            examples: ['2020-09-30T07:43:32.000Z'],
          })
          .exactOptional(),
        status: z
          .string()
          .nullable()
          .meta({ description: 'The current status of the opportunity.', examples: ['Open'] })
          .exactOptional(),
        status_id: z
          .string()
          .nullable()
          .meta({
            description: 'The unique identifier of the current status of the opportunity.',
            examples: ['12345'],
          })
          .exactOptional(),
        tags: TagsSchema.exactOptional(),
        title: z
          .string()
          .min(1)
          .meta({ description: 'The title or name of the opportunity.', examples: ['New Rocket'] }),
        type: z
          .string()
          .nullable()
          .meta({
            description: 'The type of the opportunity',
            examples: ['Existing Customer - Upgrade'],
          })
          .exactOptional(),
        updated_at: z.iso
          .datetime({ offset: true })
          .meta({
            description: 'The date and time when the opportunity was last updated.',
            examples: ['2020-09-30T07:43:32.000Z'],
            readOnly: true,
          })
          .exactOptional(),
        updated_by: z
          .string()
          .nullable()
          .meta({
            description: 'The unique identifier of the user who last updated the opportunity.',
            examples: ['12345'],
            readOnly: true,
          })
          .exactOptional(),
        win_probability: z
          .number()
          .nullable()
          .meta({
            description: 'The probability of winning the opportunity, expressed as a percentage.',
            examples: [40],
          })
          .exactOptional(),
        won_reason: z
          .string()
          .nullable()
          .meta({
            description: 'The reason why the opportunity was won.',
            examples: ['Best pitch'],
          })
          .exactOptional(),
        won_reason_id: z
          .string()
          .nullable()
          .meta({
            description: 'The unique identifier of the reason why the opportunity was won.',
            examples: ['12345'],
          })
          .exactOptional(),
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
      z.object({
        id: z.string(),
        raw: z.stringbool().default(false).exactOptional(),
        fields: z.string().nullable().exactOptional(),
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
    .input(z.object({ id: z.string(), raw: z.stringbool().default(false).exactOptional() }))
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
      z.object({
        id: z.string(),
        raw: z.stringbool().default(false).exactOptional(),
        close_date: z.iso
          .date()
          .nullable()
          .meta({
            description:
              'The actual closing date for the opportunity. If close_date is null, the opportunity is not closed yet.',
            examples: ['2020-10-30'],
          })
          .exactOptional(),
        company_id: z
          .string()
          .nullable()
          .meta({
            description: 'The unique identifier of the company associated with the opportunity.',
            examples: ['12345'],
          })
          .exactOptional(),
        company_name: z
          .string()
          .nullable()
          .meta({
            description: 'The name of the company associated with the opportunity.',
            examples: ['Copper'],
          })
          .exactOptional(),
        contact_id: z
          .string()
          .nullable()
          .meta({
            description: 'The unique identifier of the contact associated with the opportunity.',
            examples: ['12345'],
          })
          .exactOptional(),
        contact_ids: z
          .array(z.string().meta({ examples: ['12345'] }))
          .meta({
            description:
              'An array of unique identifiers of all contacts associated with the opportunity.',
          })
          .exactOptional(),
        created_at: z.iso
          .datetime({ offset: true })
          .meta({
            description: 'The date and time when the opportunity was created.',
            examples: ['2020-09-30T07:43:32.000Z'],
            readOnly: true,
          })
          .exactOptional(),
        created_by: z
          .string()
          .nullable()
          .meta({
            description: 'The unique identifier of the user who created the opportunity.',
            examples: ['12345'],
            readOnly: true,
          })
          .exactOptional(),
        currency: CurrencySchema.exactOptional(),
        custom_fields: z.array(CustomFieldSchema).exactOptional(),
        date_last_contacted: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({
            description: 'The date and time when the opportunity was last contacted.',
            examples: ['2020-09-30T00:00:00.000Z'],
            readOnly: true,
          })
          .exactOptional(),
        date_lead_created: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({
            description:
              'The date and time when the lead associated with the opportunity was created.',
            examples: ['2020-09-30T00:00:00.000Z'],
            readOnly: true,
          })
          .exactOptional(),
        date_stage_changed: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({
            description: 'The date and time when the stage of the opportunity was last changed.',
            examples: ['2020-09-30T00:00:00.000Z'],
            readOnly: true,
          })
          .exactOptional(),
        deleted: z
          .boolean()
          .meta({
            description: 'Indicates whether the opportunity has been deleted.',
            examples: [false],
            readOnly: true,
          })
          .exactOptional(),
        description: z
          .string()
          .nullable()
          .meta({
            description: 'A description of the opportunity.',
            examples: [
              'Opportunities are created for People and Companies that are interested in buying your products or services. Create Opportunities for People and Companies to move them through one of your Pipelines.',
            ],
          })
          .exactOptional(),
        expected_revenue: z
          .number()
          .nullable()
          .meta({
            description: 'The expected revenue from the opportunity',
            examples: [75000],
            readOnly: true,
          })
          .exactOptional(),
        interaction_count: z
          .number()
          .nullable()
          .meta({
            description: 'The number of interactions with the opportunity.',
            examples: [0],
            readOnly: true,
          })
          .exactOptional(),
        last_activity_at: z
          .string()
          .nullable()
          .meta({
            description: 'The date and time of the last activity associated with the opportunity.',
            examples: ['2020-09-30T07:43:32.000Z'],
            readOnly: true,
          })
          .exactOptional(),
        lead_id: z
          .string()
          .nullable()
          .meta({
            description: 'The unique identifier of the lead associated with the opportunity.',
            examples: ['12345'],
          })
          .exactOptional(),
        lead_source: z
          .string()
          .nullable()
          .meta({
            description: 'The source of the lead associated with the opportunity.',
            examples: ['Website'],
          })
          .exactOptional(),
        loss_reason: z
          .string()
          .nullable()
          .meta({
            description: 'The reason why the opportunity was lost.',
            examples: ['No budget'],
          })
          .exactOptional(),
        loss_reason_id: z
          .string()
          .nullable()
          .meta({
            description: 'The unique identifier of the reason why the opportunity was lost.',
            examples: ['12345'],
          })
          .exactOptional(),
        monetary_amount: z
          .number()
          .nullable()
          .meta({
            description: 'The monetary value associated with the opportunity',
            examples: [75000],
          })
          .exactOptional(),
        owner_id: z
          .string()
          .nullable()
          .meta({
            description: 'The unique identifier of the user who owns the opportunity.',
            examples: ['12345'],
          })
          .exactOptional(),
        pipeline_id: z
          .string()
          .nullable()
          .meta({
            description: 'The unique identifier of the pipeline associated with the opportunity',
            examples: ['12345'],
          })
          .exactOptional(),
        pipeline_stage_id: z
          .string()
          .nullable()
          .meta({
            description:
              'The unique identifier of the stage in the pipeline associated with the opportunity.',
            examples: ['12345'],
          })
          .exactOptional(),
        primary_contact_id: z
          .string()
          .nullable()
          .meta({
            description:
              'The unique identifier of the primary contact associated with the opportunity.',
            examples: ['12345'],
          }),
        priority: z
          .string()
          .nullable()
          .meta({ description: 'The priority level of the opportunity.', examples: ['None'] })
          .exactOptional(),
        source_id: z
          .string()
          .nullable()
          .meta({
            description: 'The unique identifier of the source of the opportunity.',
            examples: ['12345'],
          })
          .exactOptional(),
        stage_last_changed_at: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({
            description: 'The date and time when the stage of the opportunity was last changed.',
            examples: ['2020-09-30T07:43:32.000Z'],
          })
          .exactOptional(),
        status: z
          .string()
          .nullable()
          .meta({ description: 'The current status of the opportunity.', examples: ['Open'] })
          .exactOptional(),
        status_id: z
          .string()
          .nullable()
          .meta({
            description: 'The unique identifier of the current status of the opportunity.',
            examples: ['12345'],
          })
          .exactOptional(),
        tags: TagsSchema.exactOptional(),
        title: z
          .string()
          .min(1)
          .meta({ description: 'The title or name of the opportunity.', examples: ['New Rocket'] }),
        type: z
          .string()
          .nullable()
          .meta({
            description: 'The type of the opportunity',
            examples: ['Existing Customer - Upgrade'],
          })
          .exactOptional(),
        updated_at: z.iso
          .datetime({ offset: true })
          .meta({
            description: 'The date and time when the opportunity was last updated.',
            examples: ['2020-09-30T07:43:32.000Z'],
            readOnly: true,
          })
          .exactOptional(),
        updated_by: z
          .string()
          .nullable()
          .meta({
            description: 'The unique identifier of the user who last updated the opportunity.',
            examples: ['12345'],
            readOnly: true,
          })
          .exactOptional(),
        win_probability: z
          .number()
          .nullable()
          .meta({
            description: 'The probability of winning the opportunity, expressed as a percentage.',
            examples: [40],
          })
          .exactOptional(),
        won_reason: z
          .string()
          .nullable()
          .meta({
            description: 'The reason why the opportunity was won.',
            examples: ['Best pitch'],
          })
          .exactOptional(),
        won_reason_id: z
          .string()
          .nullable()
          .meta({
            description: 'The unique identifier of the reason why the opportunity was won.',
            examples: ['12345'],
          })
          .exactOptional(),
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
      z.object({
        raw: z.stringbool().default(false).exactOptional(),
        cursor: z.string().nullable().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(200),
          )
          .default(20)
          .exactOptional(),
        fields: z.string().nullable().exactOptional(),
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
      z.object({
        raw: z.stringbool().default(false).exactOptional(),
        active: z
          .boolean()
          .meta({ examples: [false] })
          .exactOptional(),
        archived: z
          .boolean()
          .meta({ examples: [false] })
          .exactOptional(),
        created_at: z.iso
          .datetime({ offset: true })
          .meta({
            description: 'The date and time when the object was created.',
            examples: ['2020-09-30T07:43:32.000Z'],
            readOnly: true,
          })
          .exactOptional(),
        currency: CurrencySchema.exactOptional(),
        display_order: z
          .int()
          .meta({ examples: [1] })
          .exactOptional(),
        id: z
          .string()
          .meta({ examples: ['default'] })
          .exactOptional(),
        name: z
          .string()
          .min(1)
          .meta({ examples: ['Sales Pipeline'] }),
        stages: z
          .array(
            z.strictObject({
              display_order: z
                .int()
                .meta({ examples: [1] })
                .exactOptional(),
              id: z
                .string()
                .meta({ examples: ['contractsent'], readOnly: true })
                .exactOptional(),
              name: z
                .string()
                .meta({ examples: ['Contract Sent'] })
                .exactOptional(),
              value: z
                .string()
                .meta({ examples: ['CONTRACT_SENT'] })
                .exactOptional(),
              win_probability: z
                .int()
                .meta({
                  description:
                    'The expected probability of winning an Opportunity in this Pipeline Stage. Valid values are [0-100].',
                  examples: [50],
                })
                .exactOptional(),
            }),
          )
          .exactOptional(),
        updated_at: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({
            description: 'The date and time when the object was last updated.',
            examples: ['2020-09-30T07:43:32.000Z'],
            readOnly: true,
          })
          .exactOptional(),
        win_probability_enabled: z
          .boolean()
          .meta({ examples: [true] })
          .exactOptional(),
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
      z.object({
        id: z.string(),
        raw: z.stringbool().default(false).exactOptional(),
        fields: z.string().nullable().exactOptional(),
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
    .input(z.object({ id: z.string(), raw: z.stringbool().default(false).exactOptional() }))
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
      z.object({
        id: z.string(),
        raw: z.stringbool().default(false).exactOptional(),
        active: z
          .boolean()
          .meta({ examples: [false] })
          .exactOptional(),
        archived: z
          .boolean()
          .meta({ examples: [false] })
          .exactOptional(),
        created_at: z.iso
          .datetime({ offset: true })
          .meta({
            description: 'The date and time when the object was created.',
            examples: ['2020-09-30T07:43:32.000Z'],
            readOnly: true,
          })
          .exactOptional(),
        currency: CurrencySchema.exactOptional(),
        display_order: z
          .int()
          .meta({ examples: [1] })
          .exactOptional(),
        name: z
          .string()
          .min(1)
          .meta({ examples: ['Sales Pipeline'] }),
        stages: z
          .array(
            z.strictObject({
              display_order: z
                .int()
                .meta({ examples: [1] })
                .exactOptional(),
              id: z
                .string()
                .meta({ examples: ['contractsent'], readOnly: true })
                .exactOptional(),
              name: z
                .string()
                .meta({ examples: ['Contract Sent'] })
                .exactOptional(),
              value: z
                .string()
                .meta({ examples: ['CONTRACT_SENT'] })
                .exactOptional(),
              win_probability: z
                .int()
                .meta({
                  description:
                    'The expected probability of winning an Opportunity in this Pipeline Stage. Valid values are [0-100].',
                  examples: [50],
                })
                .exactOptional(),
            }),
          )
          .exactOptional(),
        updated_at: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({
            description: 'The date and time when the object was last updated.',
            examples: ['2020-09-30T07:43:32.000Z'],
            readOnly: true,
          })
          .exactOptional(),
        win_probability_enabled: z
          .boolean()
          .meta({ examples: [true] })
          .exactOptional(),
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
      z.object({
        raw: z.stringbool().default(false).exactOptional(),
        cursor: z.string().nullable().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(200),
          )
          .default(20)
          .exactOptional(),
        fields: z.string().nullable().exactOptional(),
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
      z.object({
        raw: z.stringbool().default(false).exactOptional(),
        addresses: z.array(AddressSchema).exactOptional(),
        company_name: z
          .string()
          .nullable()
          .meta({ description: 'The name of the company.', examples: ['SpaceX'] })
          .exactOptional(),
        created_at: z
          .string()
          .meta({ examples: ['2017-08-12T20:43:21.291Z'], readOnly: true })
          .exactOptional(),
        department: z
          .string()
          .nullable()
          .meta({
            description:
              'The department the person is currently in. [Deprecated](https://developers.apideck.com/changelog) in favor of the dedicated department_id and department_name field.',
            examples: ['R&D'],
            deprecated: true,
          })
          .exactOptional(),
        description: z
          .string()
          .nullable()
          .meta({ description: 'A description of the object.', examples: ['A description'] })
          .exactOptional(),
        division: z
          .string()
          .nullable()
          .meta({
            description:
              'The division the person is currently in. Usually a collection of departments or teams or regions.',
            examples: ['Europe'],
          })
          .exactOptional(),
        emails: z.array(EmailSchema),
        employee_number: z
          .string()
          .nullable()
          .meta({
            description:
              'An Employee Number, Employee ID or Employee Code, is a unique number that has been assigned to each individual staff member within a company.',
            examples: ['123456-AB'],
          })
          .exactOptional(),
        first_name: FirstNameSchema.exactOptional(),
        id: z
          .string()
          .meta({ examples: ['12345'], readOnly: true })
          .exactOptional(),
        image: z
          .string()
          .nullable()
          .meta({ examples: ['https://logo.clearbit.com/spacex.com?s=128'] })
          .exactOptional(),
        language: z
          .string()
          .nullable()
          .meta({
            description: 'language code according to ISO 639-1. For the United States - EN',
            examples: ['EN'],
          })
          .exactOptional(),
        last_name: LastNameSchema.exactOptional(),
        parent_id: z
          .string()
          .nullable()
          .meta({ examples: ['54321'] })
          .exactOptional(),
        password: z
          .string()
          .meta({ examples: ['supersecretpassword'], writeOnly: true })
          .exactOptional(),
        phone_numbers: z.array(PhoneNumberSchema).exactOptional(),
        status: z
          .string()
          .nullable()
          .meta({ examples: ['active'] })
          .exactOptional(),
        title: z
          .string()
          .nullable()
          .meta({ description: 'The job title of the person.', examples: ['CEO'] })
          .exactOptional(),
        updated_at: z
          .string()
          .meta({ examples: ['2017-08-12T20:43:21.291Z'], readOnly: true })
          .exactOptional(),
        username: z
          .string()
          .nullable()
          .meta({ examples: ['masterofcoin'] })
          .exactOptional(),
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
      z.object({
        id: z.string(),
        raw: z.stringbool().default(false).exactOptional(),
        fields: z.string().nullable().exactOptional(),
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
    .input(z.object({ id: z.string(), raw: z.stringbool().default(false).exactOptional() }))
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
      z.object({
        id: z.string(),
        raw: z.stringbool().default(false).exactOptional(),
        addresses: z.array(AddressSchema).exactOptional(),
        company_name: z
          .string()
          .nullable()
          .meta({ description: 'The name of the company.', examples: ['SpaceX'] })
          .exactOptional(),
        created_at: z
          .string()
          .meta({ examples: ['2017-08-12T20:43:21.291Z'], readOnly: true })
          .exactOptional(),
        department: z
          .string()
          .nullable()
          .meta({
            description:
              'The department the person is currently in. [Deprecated](https://developers.apideck.com/changelog) in favor of the dedicated department_id and department_name field.',
            examples: ['R&D'],
            deprecated: true,
          })
          .exactOptional(),
        description: z
          .string()
          .nullable()
          .meta({ description: 'A description of the object.', examples: ['A description'] })
          .exactOptional(),
        division: z
          .string()
          .nullable()
          .meta({
            description:
              'The division the person is currently in. Usually a collection of departments or teams or regions.',
            examples: ['Europe'],
          })
          .exactOptional(),
        emails: z.array(EmailSchema),
        employee_number: z
          .string()
          .nullable()
          .meta({
            description:
              'An Employee Number, Employee ID or Employee Code, is a unique number that has been assigned to each individual staff member within a company.',
            examples: ['123456-AB'],
          })
          .exactOptional(),
        first_name: FirstNameSchema.exactOptional(),
        image: z
          .string()
          .nullable()
          .meta({ examples: ['https://logo.clearbit.com/spacex.com?s=128'] })
          .exactOptional(),
        language: z
          .string()
          .nullable()
          .meta({
            description: 'language code according to ISO 639-1. For the United States - EN',
            examples: ['EN'],
          })
          .exactOptional(),
        last_name: LastNameSchema.exactOptional(),
        parent_id: z
          .string()
          .nullable()
          .meta({ examples: ['54321'] })
          .exactOptional(),
        password: z
          .string()
          .meta({ examples: ['supersecretpassword'], writeOnly: true })
          .exactOptional(),
        phone_numbers: z.array(PhoneNumberSchema).exactOptional(),
        status: z
          .string()
          .nullable()
          .meta({ examples: ['active'] })
          .exactOptional(),
        title: z
          .string()
          .nullable()
          .meta({ description: 'The job title of the person.', examples: ['CEO'] })
          .exactOptional(),
        updated_at: z
          .string()
          .meta({ examples: ['2017-08-12T20:43:21.291Z'], readOnly: true })
          .exactOptional(),
        username: z
          .string()
          .nullable()
          .meta({ examples: ['masterofcoin'] })
          .exactOptional(),
      }),
    )
    .output(UpdateUserResponseSchema),
}
