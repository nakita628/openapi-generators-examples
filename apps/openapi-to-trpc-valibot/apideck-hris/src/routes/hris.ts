import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  AddressSchema,
  CompanyIdSchema,
  CompanyNameSchema,
  CreateDepartmentResponseSchema,
  CreateEmployeeResponseSchema,
  CreateHrisCompanyResponseSchema,
  CreateTimeOffRequestResponseSchema,
  CreatedAtSchema,
  CreatedBySchema,
  CurrencySchema,
  CustomFieldSchema,
  DeleteDepartmentResponseSchema,
  DeleteEmployeeResponseSchema,
  DeleteHrisCompanyResponseSchema,
  DeleteTimeOffRequestResponseSchema,
  DescriptionSchema,
  DivisionSchema,
  EmailSchema,
  EmployeeNumberSchema,
  EmployeesFilterSchema,
  EmployeesSortSchema,
  EmploymentStatusSchema,
  FirstNameSchema,
  GenderSchema,
  GetDepartmentResponseSchema,
  GetDepartmentsResponseSchema,
  GetEmployeePayrollResponseSchema,
  GetEmployeePayrollsResponseSchema,
  GetEmployeeResponseSchema,
  GetEmployeeSchedulesResponseSchema,
  GetEmployeesResponseSchema,
  GetHrisCompaniesResponseSchema,
  GetHrisCompanyResponseSchema,
  GetHrisJobResponseSchema,
  GetHrisJobsResponseSchema,
  GetPayrollResponseSchema,
  GetPayrollsResponseSchema,
  GetTimeOffRequestResponseSchema,
  GetTimeOffRequestsResponseSchema,
  IdSchema,
  LanguageSchema,
  LastNameSchema,
  MiddleNameSchema,
  PaymentUnitSchema,
  PayrollsFilterSchema,
  PhoneNumberSchema,
  PhotoUrlSchema,
  RowVersionSchema,
  TimeOffRequestsFilterSchema,
  TitleSchema,
  UpdateDepartmentResponseSchema,
  UpdateEmployeeResponseSchema,
  UpdateHrisCompanyResponseSchema,
  UpdateTimeOffRequestResponseSchema,
  UpdatedAtSchema,
  UpdatedBySchema,
  WebsiteSchema,
} from '../components'

const t = initTRPC.create()

export const hrisRouter = t.router({
  getHrisCompanies: t.procedure
    .input(
      v.object({
        raw: v.optional(v.boolean(), false),
        cursor: v.optional(v.nullable(v.string())),
        limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(200)), 20),
        fields: v.optional(v.nullable(v.string())),
      }),
    )
    .output(GetHrisCompaniesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postHrisCompanies: t.procedure
    .input(
      v.object({
        raw: v.optional(v.boolean(), false),
        addresses: v.optional(v.array(AddressSchema)),
        company_number: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'An Company Number, Company ID or Company Code, is a unique number that has been assigned to each company.',
            ),
            v.metadata({ examples: ['123456-AB'] }),
          ),
        ),
        created_at: v.optional(CreatedAtSchema),
        created_by: v.optional(CreatedBySchema),
        debtor_id: v.optional(
          v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.metadata({ examples: ['12345'] })),
        ),
        deleted: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [false], readOnly: true }))),
        display_name: v.optional(
          v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.metadata({ examples: ['SpaceX'] })),
        ),
        emails: v.optional(v.array(EmailSchema)),
        id: v.optional(IdSchema),
        legal_name: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1)),
          v.metadata({ examples: ['SpaceX'] }),
        ),
        phone_numbers: v.optional(v.array(PhoneNumberSchema)),
        status: v.optional(
          v.pipe(
            v.picklist(['active', 'inactive', 'trial', 'other']),
            v.metadata({ examples: ['active'] }),
          ),
        ),
        subdomain: v.optional(
          v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.metadata({ examples: ['company'] })),
        ),
        updated_at: v.optional(UpdatedAtSchema),
        updated_by: v.optional(UpdatedBySchema),
        websites: v.optional(v.array(WebsiteSchema)),
      }),
    )
    .output(CreateHrisCompanyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getHrisCompaniesId: t.procedure
    .input(
      v.object({
        id: v.string(),
        raw: v.optional(v.boolean(), false),
        fields: v.optional(v.nullable(v.string())),
      }),
    )
    .output(GetHrisCompanyResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteHrisCompaniesId: t.procedure
    .input(v.object({ id: v.string(), raw: v.optional(v.boolean(), false) }))
    .output(DeleteHrisCompanyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchHrisCompaniesId: t.procedure
    .input(
      v.object({
        id: v.string(),
        raw: v.optional(v.boolean(), false),
        addresses: v.optional(v.array(AddressSchema)),
        company_number: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'An Company Number, Company ID or Company Code, is a unique number that has been assigned to each company.',
            ),
            v.metadata({ examples: ['123456-AB'] }),
          ),
        ),
        created_at: v.optional(CreatedAtSchema),
        created_by: v.optional(CreatedBySchema),
        debtor_id: v.optional(
          v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.metadata({ examples: ['12345'] })),
        ),
        deleted: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [false], readOnly: true }))),
        display_name: v.optional(
          v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.metadata({ examples: ['SpaceX'] })),
        ),
        emails: v.optional(v.array(EmailSchema)),
        legal_name: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1)),
          v.metadata({ examples: ['SpaceX'] }),
        ),
        phone_numbers: v.optional(v.array(PhoneNumberSchema)),
        status: v.optional(
          v.pipe(
            v.picklist(['active', 'inactive', 'trial', 'other']),
            v.metadata({ examples: ['active'] }),
          ),
        ),
        subdomain: v.optional(
          v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.metadata({ examples: ['company'] })),
        ),
        updated_at: v.optional(UpdatedAtSchema),
        updated_by: v.optional(UpdatedBySchema),
        websites: v.optional(v.array(WebsiteSchema)),
      }),
    )
    .output(UpdateHrisCompanyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getHrisDepartments: t.procedure
    .input(
      v.object({
        raw: v.optional(v.boolean(), false),
        cursor: v.optional(v.nullable(v.string())),
        limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(200)), 20),
        fields: v.optional(v.nullable(v.string())),
      }),
    )
    .output(GetDepartmentsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postHrisDepartments: t.procedure
    .input(
      v.object({
        raw: v.optional(v.boolean(), false),
        code: v.optional(v.pipe(v.nullable(v.string()), v.metadata({ examples: ['2'] }))),
        created_at: v.optional(CreatedAtSchema),
        created_by: v.optional(CreatedBySchema),
        description: v.optional(v.pipe(v.nullable(v.string()), v.metadata({ examples: ['R&D'] }))),
        id: v.optional(IdSchema),
        name: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('Department name'),
            v.metadata({ examples: ['R&D'] }),
          ),
        ),
        parent_id: v.optional(
          v.pipe(
            v.string(),
            v.description('Parent ID'),
            v.metadata({ examples: ['22345'], readOnly: true }),
          ),
        ),
        updated_at: v.optional(UpdatedAtSchema),
        updated_by: v.optional(UpdatedBySchema),
      }),
    )
    .output(CreateDepartmentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getHrisDepartmentsId: t.procedure
    .input(
      v.object({
        id: v.string(),
        raw: v.optional(v.boolean(), false),
        fields: v.optional(v.nullable(v.string())),
      }),
    )
    .output(GetDepartmentResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteHrisDepartmentsId: t.procedure
    .input(v.object({ id: v.string(), raw: v.optional(v.boolean(), false) }))
    .output(DeleteDepartmentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchHrisDepartmentsId: t.procedure
    .input(
      v.object({
        id: v.string(),
        raw: v.optional(v.boolean(), false),
        code: v.optional(v.pipe(v.nullable(v.string()), v.metadata({ examples: ['2'] }))),
        created_at: v.optional(CreatedAtSchema),
        created_by: v.optional(CreatedBySchema),
        description: v.optional(v.pipe(v.nullable(v.string()), v.metadata({ examples: ['R&D'] }))),
        name: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('Department name'),
            v.metadata({ examples: ['R&D'] }),
          ),
        ),
        parent_id: v.optional(
          v.pipe(
            v.string(),
            v.description('Parent ID'),
            v.metadata({ examples: ['22345'], readOnly: true }),
          ),
        ),
        updated_at: v.optional(UpdatedAtSchema),
        updated_by: v.optional(UpdatedBySchema),
      }),
    )
    .output(UpdateDepartmentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getHrisEmployees: t.procedure
    .input(
      v.object({
        raw: v.optional(v.boolean(), false),
        cursor: v.optional(v.nullable(v.string())),
        limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(200)), 20),
        filter: v.optional(EmployeesFilterSchema),
        sort: v.optional(EmployeesSortSchema),
        fields: v.optional(v.nullable(v.string())),
      }),
    )
    .output(GetEmployeesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postHrisEmployees: t.procedure
    .input(
      v.object({
        raw: v.optional(v.boolean(), false),
        addresses: v.optional(v.array(AddressSchema)),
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
        company_id: v.optional(CompanyIdSchema),
        company_name: v.optional(CompanyNameSchema),
        compensations: v.optional(
          v.array(
            v.pipe(
              v.partial(
                v.object({
                  currency: CurrencySchema,
                  effective_date: v.pipe(
                    v.string(),
                    v.description(
                      "The date on which a change to an employee's compensation takes effect.",
                    ),
                    v.metadata({ examples: ['2020-08-12'], readOnly: false }),
                  ),
                  flsa_status: v.pipe(
                    v.picklist(['exempt', 'salaried-nonexempt', 'nonexempt', 'owner']),
                    v.description('The FLSA status for this compensation.'),
                    v.metadata({ readOnly: false }),
                  ),
                  id: IdSchema,
                  job_id: v.pipe(
                    v.string(),
                    v.description('The ID of the job to which the compensation belongs.'),
                    v.metadata({ examples: ['12345'], readOnly: true }),
                  ),
                  payment_unit: PaymentUnitSchema,
                  rate: v.pipe(
                    v.number(),
                    v.description('The amount paid per payment unit.'),
                    v.metadata({ examples: [72000], readOnly: false }),
                  ),
                }),
              ),
              v.metadata({
                examples: [
                  {
                    effective_date: '2021-06-11',
                    flsa_status: 'nonexempt',
                    id: '3404301363494309004',
                    job_id: '3490439050957906679',
                    payment_unit: 'hour',
                    rate: 50,
                  },
                ],
              }),
            ),
          ),
        ),
        country_of_birth: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.codePoints(2))),
            v.description('Country code according to ISO 3166-1 alpha-2.'),
            v.metadata({ examples: ['US'] }),
          ),
        ),
        created_at: v.optional(CreatedAtSchema),
        created_by: v.optional(CreatedBySchema),
        custom_fields: v.optional(v.array(CustomFieldSchema)),
        deceased_on: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                ),
              ),
            ),
            v.description('The date the person deceased.'),
            v.metadata({ examples: ['2000-08-12'] }),
          ),
        ),
        deleted: v.optional(v.pipe(v.nullable(v.boolean()), v.metadata({ examples: [true] }))),
        department: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'The department the person is currently in. [Deprecated](https://developers.apideck.com/changelog) in favor of the dedicated department_id and department_name field.',
            ),
            v.metadata({ examples: ['R&D'], deprecated: true }),
          ),
        ),
        department_id: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('Unique identifier of the department ID this employee belongs to.'),
            v.metadata({ examples: ['12345'] }),
          ),
        ),
        department_name: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('Name of the department this employee belongs to.'),
            v.metadata({ examples: ['12345'] }),
          ),
        ),
        description: v.optional(DescriptionSchema),
        dietary_preference: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description("Indicate the employee's dietary preference."),
            v.metadata({ examples: ['Veggie'] }),
          ),
        ),
        direct_reports: v.optional(
          v.pipe(
            v.nullable(v.array(v.string())),
            v.description(
              'The direct reports refer to the individuals who report directly to a person in the organizational hierarchy.',
            ),
            v.metadata({
              examples: [
                ['a0d636c6-43b3-4bde-8c70-85b707d992f4', 'a98lfd96-43b3-4bde-8c70-85b707d992e6'],
              ],
            }),
          ),
        ),
        display_name: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'The name used to display the employee, often a combination of their first and last names.',
            ),
            v.metadata({ examples: ['Technoking'] }),
          ),
        ),
        division: v.optional(DivisionSchema),
        division_id: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('Unique identifier of the division this employee belongs to.'),
            v.metadata({ examples: ['12345'] }),
          ),
        ),
        emails: v.optional(v.array(EmailSchema)),
        employee_number: v.optional(EmployeeNumberSchema),
        employment_end_date: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('An End Date is the date that the employee ended working at the company'),
            v.metadata({ examples: ['2028-10-26'] }),
          ),
        ),
        employment_role: v.optional(
          v.partial(
            v.object({
              sub_type: v.pipe(
                v.nullable(v.picklist(['full_time', 'part_time', 'hourly'])),
                v.description('The work schedule of the employee.'),
              ),
              type: v.pipe(
                v.nullable(
                  v.picklist([
                    'contractor',
                    'employee',
                    'freelance',
                    'temp',
                    'internship',
                    'other',
                  ]),
                ),
                v.description(
                  'The type of employment relationship the employee has with the organization.',
                ),
              ),
            }),
          ),
        ),
        employment_start_date: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'A Start Date is the date that the employee started working at the company',
            ),
            v.metadata({ examples: ['2021-10-26'] }),
          ),
        ),
        employment_status: v.optional(EmploymentStatusSchema),
        first_name: v.optional(FirstNameSchema),
        food_allergies: v.optional(
          v.pipe(
            v.nullable(v.array(v.string())),
            v.description("Indicate the employee's food allergies."),
            v.metadata({ examples: [['No allergies']] }),
          ),
        ),
        gender: v.optional(GenderSchema),
        id: IdSchema,
        initials: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'The initials of the person, usually derived from their first, middle, and last names.',
            ),
            v.metadata({ examples: ['EM'] }),
          ),
        ),
        jobs: v.optional(
          v.array(
            v.partial(
              v.object({
                compensation_rate: v.pipe(
                  v.number(),
                  v.description('The rate of pay for the employee in their current job role.'),
                  v.metadata({ examples: [72000] }),
                ),
                currency: CurrencySchema,
                employee_id: IdSchema,
                end_date: v.pipe(
                  v.nullable(
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                      ),
                    ),
                  ),
                  v.description(
                    'The date on which the employee leaves or is expected to leave their current job role.',
                  ),
                  v.metadata({ examples: ['2020-08-12'] }),
                ),
                hired_at: v.pipe(
                  v.nullable(
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                      ),
                    ),
                  ),
                  v.description('The date on which the employee was hired by the organization'),
                  v.metadata({ examples: ['2020-08-12'] }),
                ),
                id: IdSchema,
                is_primary: v.pipe(
                  v.nullable(v.boolean()),
                  v.description("Indicates whether this the employee's primary job."),
                  v.metadata({ examples: [true] }),
                ),
                location: AddressSchema,
                payment_unit: PaymentUnitSchema,
                role: v.pipe(
                  v.nullable(v.string()),
                  v.description(
                    'The position and responsibilities of the person within the organization.',
                  ),
                  v.metadata({ examples: ['Sales'] }),
                ),
                start_date: v.pipe(
                  v.nullable(
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                      ),
                    ),
                  ),
                  v.description(
                    'The date on which the employee starts working in their current job role.',
                  ),
                  v.metadata({ examples: ['2020-08-12'] }),
                ),
                title: TitleSchema,
              }),
            ),
          ),
        ),
        languages: v.optional(v.array(LanguageSchema)),
        last_name: v.optional(LastNameSchema),
        leaving_reason: v.optional(
          v.pipe(
            v.nullable(v.picklist(['dismissed', 'resigned', 'redundancy', 'other'])),
            v.description('The reason because the employment ended.'),
            v.metadata({ examples: ['resigned'] }),
          ),
        ),
        manager: v.optional(
          v.partial(
            v.object({
              email: v.pipe(
                v.nullable(v.pipe(v.string(), v.email())),
                v.description('The email address of the manager.'),
                v.metadata({ examples: ['elon@musk.com'] }),
              ),
              employment_status: EmploymentStatusSchema,
              first_name: FirstNameSchema,
              id: IdSchema,
              last_name: LastNameSchema,
              name: v.pipe(
                v.nullable(v.string()),
                v.description(
                  'The name of the manager, often a combination of their first and last names.',
                ),
                v.metadata({ examples: ['Elon Musk'] }),
              ),
            }),
          ),
        ),
        marital_status: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('The marital status of the employee.'),
            v.metadata({ examples: ['married'] }),
          ),
        ),
        middle_name: v.optional(MiddleNameSchema),
        nationalities: v.optional(
          v.array(
            v.pipe(
              v.nullable(v.string()),
              v.description(
                'The nationality of the person, represented as a two-letter country code according to ISO 3166-1 alpha-2.',
              ),
              v.metadata({ examples: ['US'] }),
            ),
          ),
        ),
        partner: v.optional(
          v.partial(
            v.strictObject({
              birthday: v.pipe(
                v.nullable(
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                    ),
                  ),
                ),
                v.metadata({ examples: ['2000-08-12'] }),
              ),
              deceased_on: v.pipe(
                v.nullable(
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                    ),
                  ),
                ),
                v.metadata({ examples: ['2000-08-12'] }),
              ),
              first_name: FirstNameSchema,
              gender: GenderSchema,
              id: IdSchema,
              initials: v.pipe(v.nullable(v.string()), v.metadata({ examples: ['EM'] })),
              last_name: LastNameSchema,
              middle_name: MiddleNameSchema,
            }),
          ),
        ),
        phone_numbers: v.optional(v.array(PhoneNumberSchema)),
        photo_url: v.optional(PhotoUrlSchema),
        preferred_language: v.optional(LanguageSchema),
        preferred_name: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'The name the employee prefers to be addressed by, which may be different from their legal name.',
            ),
            v.metadata({ examples: ['Elon Musk'] }),
          ),
        ),
        pronouns: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('The preferred pronouns of the person.'),
            v.metadata({ examples: ['she,her'] }),
          ),
        ),
        record_url: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.metadata({ examples: ['https://app.intercom.io/contacts/12345'] }),
          ),
        ),
        row_version: v.optional(RowVersionSchema),
        salutation: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description("A formal salutation for the person. For example, 'Mr', 'Mrs'"),
            v.metadata({ examples: ['Mr'] }),
          ),
        ),
        social_links: v.optional(
          v.array(
            v.strictObject({
              id: v.optional(v.pipe(v.nullable(v.string()), v.metadata({ examples: ['12345'] }))),
              type: v.optional(
                v.pipe(v.nullable(v.string()), v.metadata({ examples: ['twitter'] })),
              ),
              url: v.pipe(
                v.pipe(v.string(), v.minCodePoints(1)),
                v.metadata({ examples: ['https://www.twitter.com/apideck-io'] }),
              ),
            }),
          ),
        ),
        social_security_number: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'A unique identifier assigned by the government. This field is considered sensitive information and may be subject to special security and privacy restrictions.',
            ),
            v.metadata({ examples: ['123456789'] }),
          ),
        ),
        source: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'When the employee is imported as a new hire, this field indicates what system (e.g. the name of the ATS) this employee was imported from.',
            ),
            v.metadata({ examples: ['lever'] }),
          ),
        ),
        source_id: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'Unique identifier of the employee in the system this employee was imported from (e.g. the ID in the ATS).',
            ),
            v.metadata({ examples: ['12345'] }),
          ),
        ),
        tags: v.optional(v.pipe(v.array(v.string()), v.metadata({ examples: [['New']] }))),
        tax_code: v.optional(v.pipe(v.nullable(v.string()), v.metadata({ examples: ['1111'] }))),
        tax_id: v.optional(
          v.pipe(v.nullable(v.string()), v.metadata({ examples: ['234-32-0000'] })),
        ),
        team: v.optional(
          v.pipe(
            v.nullable(
              v.partial(
                v.strictObject({
                  id: v.pipe(
                    v.nullable(v.string()),
                    v.description('The unique identifier of the team.'),
                    v.metadata({ examples: ['1234'] }),
                  ),
                  name: v.pipe(
                    v.nullable(v.string()),
                    v.description('The name of the team.'),
                    v.metadata({ examples: ['Full Stack Engineers'] }),
                  ),
                }),
              ),
            ),
            v.description('The team the person is currently in.'),
          ),
        ),
        timezone: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'The time zone related to the resource. The value is a string containing a standard time zone identifier, e.g. Europe/London.',
            ),
            v.metadata({ examples: ['Europe/London'] }),
          ),
        ),
        title: v.optional(TitleSchema),
        updated_at: v.optional(UpdatedAtSchema),
        updated_by: v.optional(UpdatedBySchema),
        works_remote: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description('Indicates if the employee works from a remote location.'),
            v.metadata({ examples: [true] }),
          ),
        ),
      }),
    )
    .output(CreateEmployeeResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getHrisEmployeesId: t.procedure
    .input(
      v.object({
        id: v.string(),
        raw: v.optional(v.boolean(), false),
        fields: v.optional(v.nullable(v.string())),
      }),
    )
    .output(GetEmployeeResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteHrisEmployeesId: t.procedure
    .input(v.object({ id: v.string(), raw: v.optional(v.boolean(), false) }))
    .output(DeleteEmployeeResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchHrisEmployeesId: t.procedure
    .input(
      v.object({
        id: v.string(),
        raw: v.optional(v.boolean(), false),
        addresses: v.optional(v.array(AddressSchema)),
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
        company_id: v.optional(CompanyIdSchema),
        company_name: v.optional(CompanyNameSchema),
        compensations: v.optional(
          v.array(
            v.pipe(
              v.partial(
                v.object({
                  currency: CurrencySchema,
                  effective_date: v.pipe(
                    v.string(),
                    v.description(
                      "The date on which a change to an employee's compensation takes effect.",
                    ),
                    v.metadata({ examples: ['2020-08-12'], readOnly: false }),
                  ),
                  flsa_status: v.pipe(
                    v.picklist(['exempt', 'salaried-nonexempt', 'nonexempt', 'owner']),
                    v.description('The FLSA status for this compensation.'),
                    v.metadata({ readOnly: false }),
                  ),
                  id: IdSchema,
                  job_id: v.pipe(
                    v.string(),
                    v.description('The ID of the job to which the compensation belongs.'),
                    v.metadata({ examples: ['12345'], readOnly: true }),
                  ),
                  payment_unit: PaymentUnitSchema,
                  rate: v.pipe(
                    v.number(),
                    v.description('The amount paid per payment unit.'),
                    v.metadata({ examples: [72000], readOnly: false }),
                  ),
                }),
              ),
              v.metadata({
                examples: [
                  {
                    effective_date: '2021-06-11',
                    flsa_status: 'nonexempt',
                    id: '3404301363494309004',
                    job_id: '3490439050957906679',
                    payment_unit: 'hour',
                    rate: 50,
                  },
                ],
              }),
            ),
          ),
        ),
        country_of_birth: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.codePoints(2))),
            v.description('Country code according to ISO 3166-1 alpha-2.'),
            v.metadata({ examples: ['US'] }),
          ),
        ),
        created_at: v.optional(CreatedAtSchema),
        created_by: v.optional(CreatedBySchema),
        custom_fields: v.optional(v.array(CustomFieldSchema)),
        deceased_on: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                ),
              ),
            ),
            v.description('The date the person deceased.'),
            v.metadata({ examples: ['2000-08-12'] }),
          ),
        ),
        deleted: v.optional(v.pipe(v.nullable(v.boolean()), v.metadata({ examples: [true] }))),
        department: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'The department the person is currently in. [Deprecated](https://developers.apideck.com/changelog) in favor of the dedicated department_id and department_name field.',
            ),
            v.metadata({ examples: ['R&D'], deprecated: true }),
          ),
        ),
        department_id: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('Unique identifier of the department ID this employee belongs to.'),
            v.metadata({ examples: ['12345'] }),
          ),
        ),
        department_name: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('Name of the department this employee belongs to.'),
            v.metadata({ examples: ['12345'] }),
          ),
        ),
        description: v.optional(DescriptionSchema),
        dietary_preference: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description("Indicate the employee's dietary preference."),
            v.metadata({ examples: ['Veggie'] }),
          ),
        ),
        direct_reports: v.optional(
          v.pipe(
            v.nullable(v.array(v.string())),
            v.description(
              'The direct reports refer to the individuals who report directly to a person in the organizational hierarchy.',
            ),
            v.metadata({
              examples: [
                ['a0d636c6-43b3-4bde-8c70-85b707d992f4', 'a98lfd96-43b3-4bde-8c70-85b707d992e6'],
              ],
            }),
          ),
        ),
        display_name: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'The name used to display the employee, often a combination of their first and last names.',
            ),
            v.metadata({ examples: ['Technoking'] }),
          ),
        ),
        division: v.optional(DivisionSchema),
        division_id: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('Unique identifier of the division this employee belongs to.'),
            v.metadata({ examples: ['12345'] }),
          ),
        ),
        emails: v.optional(v.array(EmailSchema)),
        employee_number: v.optional(EmployeeNumberSchema),
        employment_end_date: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('An End Date is the date that the employee ended working at the company'),
            v.metadata({ examples: ['2028-10-26'] }),
          ),
        ),
        employment_role: v.optional(
          v.partial(
            v.object({
              sub_type: v.pipe(
                v.nullable(v.picklist(['full_time', 'part_time', 'hourly'])),
                v.description('The work schedule of the employee.'),
              ),
              type: v.pipe(
                v.nullable(
                  v.picklist([
                    'contractor',
                    'employee',
                    'freelance',
                    'temp',
                    'internship',
                    'other',
                  ]),
                ),
                v.description(
                  'The type of employment relationship the employee has with the organization.',
                ),
              ),
            }),
          ),
        ),
        employment_start_date: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'A Start Date is the date that the employee started working at the company',
            ),
            v.metadata({ examples: ['2021-10-26'] }),
          ),
        ),
        employment_status: v.optional(EmploymentStatusSchema),
        first_name: v.optional(FirstNameSchema),
        food_allergies: v.optional(
          v.pipe(
            v.nullable(v.array(v.string())),
            v.description("Indicate the employee's food allergies."),
            v.metadata({ examples: [['No allergies']] }),
          ),
        ),
        gender: v.optional(GenderSchema),
        initials: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'The initials of the person, usually derived from their first, middle, and last names.',
            ),
            v.metadata({ examples: ['EM'] }),
          ),
        ),
        jobs: v.optional(
          v.array(
            v.partial(
              v.object({
                compensation_rate: v.pipe(
                  v.number(),
                  v.description('The rate of pay for the employee in their current job role.'),
                  v.metadata({ examples: [72000] }),
                ),
                currency: CurrencySchema,
                employee_id: IdSchema,
                end_date: v.pipe(
                  v.nullable(
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                      ),
                    ),
                  ),
                  v.description(
                    'The date on which the employee leaves or is expected to leave their current job role.',
                  ),
                  v.metadata({ examples: ['2020-08-12'] }),
                ),
                hired_at: v.pipe(
                  v.nullable(
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                      ),
                    ),
                  ),
                  v.description('The date on which the employee was hired by the organization'),
                  v.metadata({ examples: ['2020-08-12'] }),
                ),
                id: IdSchema,
                is_primary: v.pipe(
                  v.nullable(v.boolean()),
                  v.description("Indicates whether this the employee's primary job."),
                  v.metadata({ examples: [true] }),
                ),
                location: AddressSchema,
                payment_unit: PaymentUnitSchema,
                role: v.pipe(
                  v.nullable(v.string()),
                  v.description(
                    'The position and responsibilities of the person within the organization.',
                  ),
                  v.metadata({ examples: ['Sales'] }),
                ),
                start_date: v.pipe(
                  v.nullable(
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                      ),
                    ),
                  ),
                  v.description(
                    'The date on which the employee starts working in their current job role.',
                  ),
                  v.metadata({ examples: ['2020-08-12'] }),
                ),
                title: TitleSchema,
              }),
            ),
          ),
        ),
        languages: v.optional(v.array(LanguageSchema)),
        last_name: v.optional(LastNameSchema),
        leaving_reason: v.optional(
          v.pipe(
            v.nullable(v.picklist(['dismissed', 'resigned', 'redundancy', 'other'])),
            v.description('The reason because the employment ended.'),
            v.metadata({ examples: ['resigned'] }),
          ),
        ),
        manager: v.optional(
          v.partial(
            v.object({
              email: v.pipe(
                v.nullable(v.pipe(v.string(), v.email())),
                v.description('The email address of the manager.'),
                v.metadata({ examples: ['elon@musk.com'] }),
              ),
              employment_status: EmploymentStatusSchema,
              first_name: FirstNameSchema,
              id: IdSchema,
              last_name: LastNameSchema,
              name: v.pipe(
                v.nullable(v.string()),
                v.description(
                  'The name of the manager, often a combination of their first and last names.',
                ),
                v.metadata({ examples: ['Elon Musk'] }),
              ),
            }),
          ),
        ),
        marital_status: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('The marital status of the employee.'),
            v.metadata({ examples: ['married'] }),
          ),
        ),
        middle_name: v.optional(MiddleNameSchema),
        nationalities: v.optional(
          v.array(
            v.pipe(
              v.nullable(v.string()),
              v.description(
                'The nationality of the person, represented as a two-letter country code according to ISO 3166-1 alpha-2.',
              ),
              v.metadata({ examples: ['US'] }),
            ),
          ),
        ),
        partner: v.optional(
          v.partial(
            v.strictObject({
              birthday: v.pipe(
                v.nullable(
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                    ),
                  ),
                ),
                v.metadata({ examples: ['2000-08-12'] }),
              ),
              deceased_on: v.pipe(
                v.nullable(
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                    ),
                  ),
                ),
                v.metadata({ examples: ['2000-08-12'] }),
              ),
              first_name: FirstNameSchema,
              gender: GenderSchema,
              id: IdSchema,
              initials: v.pipe(v.nullable(v.string()), v.metadata({ examples: ['EM'] })),
              last_name: LastNameSchema,
              middle_name: MiddleNameSchema,
            }),
          ),
        ),
        phone_numbers: v.optional(v.array(PhoneNumberSchema)),
        photo_url: v.optional(PhotoUrlSchema),
        preferred_language: v.optional(LanguageSchema),
        preferred_name: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'The name the employee prefers to be addressed by, which may be different from their legal name.',
            ),
            v.metadata({ examples: ['Elon Musk'] }),
          ),
        ),
        pronouns: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('The preferred pronouns of the person.'),
            v.metadata({ examples: ['she,her'] }),
          ),
        ),
        record_url: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.metadata({ examples: ['https://app.intercom.io/contacts/12345'] }),
          ),
        ),
        row_version: v.optional(RowVersionSchema),
        salutation: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description("A formal salutation for the person. For example, 'Mr', 'Mrs'"),
            v.metadata({ examples: ['Mr'] }),
          ),
        ),
        social_links: v.optional(
          v.array(
            v.strictObject({
              id: v.optional(v.pipe(v.nullable(v.string()), v.metadata({ examples: ['12345'] }))),
              type: v.optional(
                v.pipe(v.nullable(v.string()), v.metadata({ examples: ['twitter'] })),
              ),
              url: v.pipe(
                v.pipe(v.string(), v.minCodePoints(1)),
                v.metadata({ examples: ['https://www.twitter.com/apideck-io'] }),
              ),
            }),
          ),
        ),
        social_security_number: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'A unique identifier assigned by the government. This field is considered sensitive information and may be subject to special security and privacy restrictions.',
            ),
            v.metadata({ examples: ['123456789'] }),
          ),
        ),
        source: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'When the employee is imported as a new hire, this field indicates what system (e.g. the name of the ATS) this employee was imported from.',
            ),
            v.metadata({ examples: ['lever'] }),
          ),
        ),
        source_id: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'Unique identifier of the employee in the system this employee was imported from (e.g. the ID in the ATS).',
            ),
            v.metadata({ examples: ['12345'] }),
          ),
        ),
        tags: v.optional(v.pipe(v.array(v.string()), v.metadata({ examples: [['New']] }))),
        tax_code: v.optional(v.pipe(v.nullable(v.string()), v.metadata({ examples: ['1111'] }))),
        tax_id: v.optional(
          v.pipe(v.nullable(v.string()), v.metadata({ examples: ['234-32-0000'] })),
        ),
        team: v.optional(
          v.pipe(
            v.nullable(
              v.partial(
                v.strictObject({
                  id: v.pipe(
                    v.nullable(v.string()),
                    v.description('The unique identifier of the team.'),
                    v.metadata({ examples: ['1234'] }),
                  ),
                  name: v.pipe(
                    v.nullable(v.string()),
                    v.description('The name of the team.'),
                    v.metadata({ examples: ['Full Stack Engineers'] }),
                  ),
                }),
              ),
            ),
            v.description('The team the person is currently in.'),
          ),
        ),
        timezone: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'The time zone related to the resource. The value is a string containing a standard time zone identifier, e.g. Europe/London.',
            ),
            v.metadata({ examples: ['Europe/London'] }),
          ),
        ),
        title: v.optional(TitleSchema),
        updated_at: v.optional(UpdatedAtSchema),
        updated_by: v.optional(UpdatedBySchema),
        works_remote: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description('Indicates if the employee works from a remote location.'),
            v.metadata({ examples: [true] }),
          ),
        ),
      }),
    )
    .output(UpdateEmployeeResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getHrisJobsEmployeesEmployeeId: t.procedure
    .input(
      v.object({
        employee_id: v.string(),
        raw: v.optional(v.boolean(), false),
        fields: v.optional(v.nullable(v.string())),
      }),
    )
    .output(GetHrisJobsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getHrisJobsEmployeesEmployeeIdJobsJobId: t.procedure
    .input(
      v.object({
        job_id: v.string(),
        employee_id: v.string(),
        raw: v.optional(v.boolean(), false),
        fields: v.optional(v.nullable(v.string())),
      }),
    )
    .output(GetHrisJobResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getHrisPayrolls: t.procedure
    .input(
      v.object({
        raw: v.optional(v.boolean(), false),
        filter: v.optional(PayrollsFilterSchema),
        fields: v.optional(v.nullable(v.string())),
      }),
    )
    .output(GetPayrollsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getHrisPayrollsEmployeesEmployeeId: t.procedure
    .input(
      v.object({
        employee_id: v.string(),
        raw: v.optional(v.boolean(), false),
        filter: v.optional(PayrollsFilterSchema),
        fields: v.optional(v.nullable(v.string())),
      }),
    )
    .output(GetEmployeePayrollsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getHrisPayrollsEmployeesEmployeeIdPayrollsPayrollId: t.procedure
    .input(
      v.object({
        payroll_id: v.string(),
        employee_id: v.string(),
        raw: v.optional(v.boolean(), false),
        fields: v.optional(v.nullable(v.string())),
      }),
    )
    .output(GetEmployeePayrollResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getHrisPayrollsPayrollId: t.procedure
    .input(
      v.object({
        payroll_id: v.string(),
        raw: v.optional(v.boolean(), false),
        fields: v.optional(v.nullable(v.string())),
      }),
    )
    .output(GetPayrollResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getHrisSchedulesEmployeesEmployeeId: t.procedure
    .input(
      v.object({
        employee_id: v.string(),
        raw: v.optional(v.boolean(), false),
        fields: v.optional(v.nullable(v.string())),
      }),
    )
    .output(GetEmployeeSchedulesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getHrisTimeOffRequests: t.procedure
    .input(
      v.object({
        raw: v.optional(v.boolean(), false),
        cursor: v.optional(v.nullable(v.string())),
        limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(200)), 20),
        filter: v.optional(TimeOffRequestsFilterSchema),
        fields: v.optional(v.nullable(v.string())),
      }),
    )
    .output(GetTimeOffRequestsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postHrisTimeOffRequests: t.procedure
    .input(
      v.object({
        raw: v.optional(v.boolean(), false),
        amount: v.optional(
          v.pipe(
            v.number(),
            v.description('The amount of time off requested.'),
            v.metadata({ examples: [3.5] }),
          ),
        ),
        approval_date: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^\d{4}-\d{2}-\d{2}$/)),
            v.description('The date the request was approved'),
            v.metadata({ examples: ['2022-03-21'] }),
          ),
        ),
        created_at: v.optional(CreatedAtSchema),
        created_by: v.optional(CreatedBySchema),
        description: v.optional(
          v.pipe(
            v.string(),
            v.description('Description of the time off request.'),
            v.metadata({ examples: ['Enjoying some sun.'] }),
          ),
        ),
        employee_id: v.optional(
          v.pipe(
            v.string(),
            v.description('ID of the employee'),
            v.metadata({ examples: ['12345'] }),
          ),
        ),
        end_date: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^\d{4}-\d{2}-\d{2}$/)),
            v.description('The end date of the time off request.'),
            v.metadata({ examples: ['2022-04-01'] }),
          ),
        ),
        id: v.optional(IdSchema),
        notes: v.optional(
          v.partial(
            v.object({
              employee: v.pipe(
                v.string(),
                v.metadata({ examples: ['Relaxing on the beach for a few hours.'] }),
              ),
              manager: v.pipe(v.string(), v.metadata({ examples: ['Enjoy!'] })),
            }),
          ),
        ),
        policy_id: v.optional(
          v.pipe(
            v.string(),
            v.description('ID of the policy'),
            v.metadata({ examples: ['12345'] }),
          ),
        ),
        request_date: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^\d{4}-\d{2}-\d{2}$/)),
            v.description('The date the request was made.'),
            v.metadata({ examples: ['2022-03-21'] }),
          ),
        ),
        request_type: v.optional(
          v.pipe(
            v.picklist([
              'vacation',
              'sick',
              'personal',
              'jury_duty',
              'volunteer',
              'bereavement',
              'other',
            ]),
            v.description('The type of request'),
            v.metadata({ examples: ['vacation'] }),
          ),
        ),
        start_date: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^\d{4}-\d{2}-\d{2}$/)),
            v.description('The start date of the time off request.'),
            v.metadata({ examples: ['2022-04-01'] }),
          ),
        ),
        status: v.optional(
          v.pipe(
            v.picklist(['requested', 'approved', 'declined', 'cancelled', 'deleted', 'other']),
            v.description('The status of the time off request.'),
            v.metadata({ examples: ['approved'] }),
          ),
        ),
        units: v.optional(
          v.pipe(
            v.picklist(['days', 'hours', 'other']),
            v.description(
              'The unit of time off requested. Possible values include: `hours`, `days`, or `other`.',
            ),
            v.metadata({ examples: ['hours'] }),
          ),
        ),
        updated_at: v.optional(UpdatedAtSchema),
        updated_by: v.optional(UpdatedBySchema),
      }),
    )
    .output(CreateTimeOffRequestResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getHrisTimeOffRequestsId: t.procedure
    .input(
      v.object({
        id: v.string(),
        raw: v.optional(v.boolean(), false),
        fields: v.optional(v.nullable(v.string())),
      }),
    )
    .output(GetTimeOffRequestResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteHrisTimeOffRequestsId: t.procedure
    .input(v.object({ id: v.string(), raw: v.optional(v.boolean(), false) }))
    .output(DeleteTimeOffRequestResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchHrisTimeOffRequestsId: t.procedure
    .input(
      v.object({
        id: v.string(),
        raw: v.optional(v.boolean(), false),
        amount: v.optional(
          v.pipe(
            v.number(),
            v.description('The amount of time off requested.'),
            v.metadata({ examples: [3.5] }),
          ),
        ),
        approval_date: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^\d{4}-\d{2}-\d{2}$/)),
            v.description('The date the request was approved'),
            v.metadata({ examples: ['2022-03-21'] }),
          ),
        ),
        created_at: v.optional(CreatedAtSchema),
        created_by: v.optional(CreatedBySchema),
        description: v.optional(
          v.pipe(
            v.string(),
            v.description('Description of the time off request.'),
            v.metadata({ examples: ['Enjoying some sun.'] }),
          ),
        ),
        employee_id: v.optional(
          v.pipe(
            v.string(),
            v.description('ID of the employee'),
            v.metadata({ examples: ['12345'] }),
          ),
        ),
        end_date: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^\d{4}-\d{2}-\d{2}$/)),
            v.description('The end date of the time off request.'),
            v.metadata({ examples: ['2022-04-01'] }),
          ),
        ),
        notes: v.optional(
          v.partial(
            v.object({
              employee: v.pipe(
                v.string(),
                v.metadata({ examples: ['Relaxing on the beach for a few hours.'] }),
              ),
              manager: v.pipe(v.string(), v.metadata({ examples: ['Enjoy!'] })),
            }),
          ),
        ),
        policy_id: v.optional(
          v.pipe(
            v.string(),
            v.description('ID of the policy'),
            v.metadata({ examples: ['12345'] }),
          ),
        ),
        request_date: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^\d{4}-\d{2}-\d{2}$/)),
            v.description('The date the request was made.'),
            v.metadata({ examples: ['2022-03-21'] }),
          ),
        ),
        request_type: v.optional(
          v.pipe(
            v.picklist([
              'vacation',
              'sick',
              'personal',
              'jury_duty',
              'volunteer',
              'bereavement',
              'other',
            ]),
            v.description('The type of request'),
            v.metadata({ examples: ['vacation'] }),
          ),
        ),
        start_date: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^\d{4}-\d{2}-\d{2}$/)),
            v.description('The start date of the time off request.'),
            v.metadata({ examples: ['2022-04-01'] }),
          ),
        ),
        status: v.optional(
          v.pipe(
            v.picklist(['requested', 'approved', 'declined', 'cancelled', 'deleted', 'other']),
            v.description('The status of the time off request.'),
            v.metadata({ examples: ['approved'] }),
          ),
        ),
        units: v.optional(
          v.pipe(
            v.picklist(['days', 'hours', 'other']),
            v.description(
              'The unit of time off requested. Possible values include: `hours`, `days`, or `other`.',
            ),
            v.metadata({ examples: ['hours'] }),
          ),
        ),
        updated_at: v.optional(UpdatedAtSchema),
        updated_by: v.optional(UpdatedBySchema),
      }),
    )
    .output(UpdateTimeOffRequestResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
