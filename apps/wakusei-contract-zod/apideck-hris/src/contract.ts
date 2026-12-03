import { oc } from '@orpc/contract'
import * as z from 'zod'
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
} from './components'

export const contract = {
  getHrisCompanies: oc
    .route({
      method: 'GET',
      path: '/hris/companies',
      tags: ['Companies'],
      summary: 'List Companies',
      description: 'List Companies',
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
        fields: z.string().nullable().exactOptional(),
      }),
    )
    .output(GetHrisCompaniesResponseSchema),
  postHrisCompanies: oc
    .route({
      method: 'POST',
      path: '/hris/companies',
      tags: ['Companies'],
      summary: 'Create Company',
      description: 'Create Company',
      successStatus: 201,
      successDescription: 'Companies',
    })
    .input(
      z.object({
        raw: z.stringbool().default(false).exactOptional(),
        addresses: z.array(AddressSchema).exactOptional(),
        company_number: z
          .string()
          .nullable()
          .meta({
            description:
              'An Company Number, Company ID or Company Code, is a unique number that has been assigned to each company.',
            examples: ['123456-AB'],
          })
          .exactOptional(),
        created_at: CreatedAtSchema.exactOptional(),
        created_by: CreatedBySchema.exactOptional(),
        debtor_id: z
          .string()
          .min(1)
          .meta({ examples: ['12345'] })
          .exactOptional(),
        deleted: z
          .boolean()
          .meta({ examples: [false], readOnly: true })
          .exactOptional(),
        display_name: z
          .string()
          .min(1)
          .meta({ examples: ['SpaceX'] })
          .exactOptional(),
        emails: z.array(EmailSchema).exactOptional(),
        id: IdSchema.exactOptional(),
        legal_name: z
          .string()
          .min(1)
          .meta({ examples: ['SpaceX'] }),
        phone_numbers: z.array(PhoneNumberSchema).exactOptional(),
        status: z
          .enum(['active', 'inactive', 'trial', 'other'])
          .meta({ examples: ['active'] })
          .exactOptional(),
        subdomain: z
          .string()
          .min(1)
          .meta({ examples: ['company'] })
          .exactOptional(),
        updated_at: UpdatedAtSchema.exactOptional(),
        updated_by: UpdatedBySchema.exactOptional(),
        websites: z.array(WebsiteSchema).exactOptional(),
      }),
    )
    .output(CreateHrisCompanyResponseSchema),
  getHrisCompaniesId: oc
    .route({
      method: 'GET',
      path: '/hris/companies/{id}',
      tags: ['Companies'],
      summary: 'Get Company',
      description: 'Get Company',
      successDescription: 'Company',
    })
    .input(
      z.object({
        id: z.string(),
        raw: z.stringbool().default(false).exactOptional(),
        fields: z.string().nullable().exactOptional(),
      }),
    )
    .output(GetHrisCompanyResponseSchema),
  deleteHrisCompaniesId: oc
    .route({
      method: 'DELETE',
      path: '/hris/companies/{id}',
      tags: ['Companies'],
      summary: 'Delete Company',
      description: 'Delete Company',
      successDescription: 'Companies',
    })
    .input(z.object({ id: z.string(), raw: z.stringbool().default(false).exactOptional() }))
    .output(DeleteHrisCompanyResponseSchema),
  patchHrisCompaniesId: oc
    .route({
      method: 'PATCH',
      path: '/hris/companies/{id}',
      tags: ['Companies'],
      summary: 'Update Company',
      description: 'Update Company',
      successDescription: 'Companies',
    })
    .input(
      z.object({
        id: z.string(),
        raw: z.stringbool().default(false).exactOptional(),
        addresses: z.array(AddressSchema).exactOptional(),
        company_number: z
          .string()
          .nullable()
          .meta({
            description:
              'An Company Number, Company ID or Company Code, is a unique number that has been assigned to each company.',
            examples: ['123456-AB'],
          })
          .exactOptional(),
        created_at: CreatedAtSchema.exactOptional(),
        created_by: CreatedBySchema.exactOptional(),
        debtor_id: z
          .string()
          .min(1)
          .meta({ examples: ['12345'] })
          .exactOptional(),
        deleted: z
          .boolean()
          .meta({ examples: [false], readOnly: true })
          .exactOptional(),
        display_name: z
          .string()
          .min(1)
          .meta({ examples: ['SpaceX'] })
          .exactOptional(),
        emails: z.array(EmailSchema).exactOptional(),
        legal_name: z
          .string()
          .min(1)
          .meta({ examples: ['SpaceX'] }),
        phone_numbers: z.array(PhoneNumberSchema).exactOptional(),
        status: z
          .enum(['active', 'inactive', 'trial', 'other'])
          .meta({ examples: ['active'] })
          .exactOptional(),
        subdomain: z
          .string()
          .min(1)
          .meta({ examples: ['company'] })
          .exactOptional(),
        updated_at: UpdatedAtSchema.exactOptional(),
        updated_by: UpdatedBySchema.exactOptional(),
        websites: z.array(WebsiteSchema).exactOptional(),
      }),
    )
    .output(UpdateHrisCompanyResponseSchema),
  getHrisDepartments: oc
    .route({
      method: 'GET',
      path: '/hris/departments',
      tags: ['Departments'],
      summary: 'List Departments',
      description: 'List Departments',
      successDescription: 'Departments',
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
    .output(GetDepartmentsResponseSchema),
  postHrisDepartments: oc
    .route({
      method: 'POST',
      path: '/hris/departments',
      tags: ['Departments'],
      summary: 'Create Department',
      description: 'Create Department',
      successStatus: 201,
      successDescription: 'Departments',
    })
    .input(
      z.object({
        raw: z.stringbool().default(false).exactOptional(),
        code: z
          .string()
          .nullable()
          .meta({ examples: ['2'] })
          .exactOptional(),
        created_at: CreatedAtSchema.exactOptional(),
        created_by: CreatedBySchema.exactOptional(),
        description: z
          .string()
          .nullable()
          .meta({ examples: ['R&D'] })
          .exactOptional(),
        id: IdSchema.exactOptional(),
        name: z
          .string()
          .nullable()
          .meta({ description: 'Department name', examples: ['R&D'] })
          .exactOptional(),
        parent_id: z
          .string()
          .meta({ description: 'Parent ID', examples: ['22345'], readOnly: true })
          .exactOptional(),
        updated_at: UpdatedAtSchema.exactOptional(),
        updated_by: UpdatedBySchema.exactOptional(),
      }),
    )
    .output(CreateDepartmentResponseSchema),
  getHrisDepartmentsId: oc
    .route({
      method: 'GET',
      path: '/hris/departments/{id}',
      tags: ['Departments'],
      summary: 'Get Department',
      description: 'Get Department',
      successDescription: 'Departments',
    })
    .input(
      z.object({
        id: z.string(),
        raw: z.stringbool().default(false).exactOptional(),
        fields: z.string().nullable().exactOptional(),
      }),
    )
    .output(GetDepartmentResponseSchema),
  deleteHrisDepartmentsId: oc
    .route({
      method: 'DELETE',
      path: '/hris/departments/{id}',
      tags: ['Departments'],
      summary: 'Delete Department',
      description: 'Delete Department',
      successDescription: 'Departments',
    })
    .input(z.object({ id: z.string(), raw: z.stringbool().default(false).exactOptional() }))
    .output(DeleteDepartmentResponseSchema),
  patchHrisDepartmentsId: oc
    .route({
      method: 'PATCH',
      path: '/hris/departments/{id}',
      tags: ['Departments'],
      summary: 'Update Department',
      description: 'Update Department',
      successDescription: 'Departments',
    })
    .input(
      z.object({
        id: z.string(),
        raw: z.stringbool().default(false).exactOptional(),
        code: z
          .string()
          .nullable()
          .meta({ examples: ['2'] })
          .exactOptional(),
        created_at: CreatedAtSchema.exactOptional(),
        created_by: CreatedBySchema.exactOptional(),
        description: z
          .string()
          .nullable()
          .meta({ examples: ['R&D'] })
          .exactOptional(),
        name: z
          .string()
          .nullable()
          .meta({ description: 'Department name', examples: ['R&D'] })
          .exactOptional(),
        parent_id: z
          .string()
          .meta({ description: 'Parent ID', examples: ['22345'], readOnly: true })
          .exactOptional(),
        updated_at: UpdatedAtSchema.exactOptional(),
        updated_by: UpdatedBySchema.exactOptional(),
      }),
    )
    .output(UpdateDepartmentResponseSchema),
  getHrisEmployees: oc
    .route({
      method: 'GET',
      path: '/hris/employees',
      tags: ['Employees'],
      summary: 'List Employees',
      description: 'List Employees',
      successDescription: 'Employees',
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
        filter: EmployeesFilterSchema.exactOptional(),
        sort: EmployeesSortSchema.exactOptional(),
        fields: z.string().nullable().exactOptional(),
      }),
    )
    .output(GetEmployeesResponseSchema),
  postHrisEmployees: oc
    .route({
      method: 'POST',
      path: '/hris/employees',
      tags: ['Employees'],
      summary: 'Create Employee',
      description: 'Create Employee',
      successStatus: 201,
      successDescription: 'Employees',
    })
    .input(
      z.object({
        raw: z.stringbool().default(false).exactOptional(),
        addresses: z.array(AddressSchema).exactOptional(),
        birthday: z.iso
          .date()
          .nullable()
          .meta({ description: 'The date of birth of the person.', examples: ['2000-08-12'] })
          .exactOptional(),
        company_id: CompanyIdSchema.exactOptional(),
        company_name: CompanyNameSchema.exactOptional(),
        compensations: z
          .array(
            z
              .object({
                currency: CurrencySchema.exactOptional(),
                effective_date: z
                  .string()
                  .meta({
                    description:
                      "The date on which a change to an employee's compensation takes effect.",
                    examples: ['2020-08-12'],
                    readOnly: false,
                  })
                  .exactOptional(),
                flsa_status: z
                  .enum(['exempt', 'salaried-nonexempt', 'nonexempt', 'owner'])
                  .meta({ description: 'The FLSA status for this compensation.', readOnly: false })
                  .exactOptional(),
                id: IdSchema.exactOptional(),
                job_id: z
                  .string()
                  .meta({
                    description: 'The ID of the job to which the compensation belongs.',
                    examples: ['12345'],
                    readOnly: true,
                  })
                  .exactOptional(),
                payment_unit: PaymentUnitSchema.exactOptional(),
                rate: z
                  .number()
                  .meta({
                    description: 'The amount paid per payment unit.',
                    examples: [72000],
                    readOnly: false,
                  })
                  .exactOptional(),
              })
              .meta({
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
          )
          .exactOptional(),
        country_of_birth: z
          .string()
          .length(2)
          .nullable()
          .meta({ description: 'Country code according to ISO 3166-1 alpha-2.', examples: ['US'] })
          .exactOptional(),
        created_at: CreatedAtSchema.exactOptional(),
        created_by: CreatedBySchema.exactOptional(),
        custom_fields: z.array(CustomFieldSchema).exactOptional(),
        deceased_on: z.iso
          .date()
          .nullable()
          .meta({ description: 'The date the person deceased.', examples: ['2000-08-12'] })
          .exactOptional(),
        deleted: z
          .boolean()
          .nullable()
          .meta({ examples: [true] })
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
        department_id: z
          .string()
          .nullable()
          .meta({
            description: 'Unique identifier of the department ID this employee belongs to.',
            examples: ['12345'],
          })
          .exactOptional(),
        department_name: z
          .string()
          .nullable()
          .meta({
            description: 'Name of the department this employee belongs to.',
            examples: ['12345'],
          })
          .exactOptional(),
        description: DescriptionSchema.exactOptional(),
        dietary_preference: z
          .string()
          .nullable()
          .meta({
            description: "Indicate the employee's dietary preference.",
            examples: ['Veggie'],
          })
          .exactOptional(),
        direct_reports: z
          .array(z.string())
          .nullable()
          .meta({
            description:
              'The direct reports refer to the individuals who report directly to a person in the organizational hierarchy.',
            examples: [
              ['a0d636c6-43b3-4bde-8c70-85b707d992f4', 'a98lfd96-43b3-4bde-8c70-85b707d992e6'],
            ],
          })
          .exactOptional(),
        display_name: z
          .string()
          .nullable()
          .meta({
            description:
              'The name used to display the employee, often a combination of their first and last names.',
            examples: ['Technoking'],
          })
          .exactOptional(),
        division: DivisionSchema.exactOptional(),
        division_id: z
          .string()
          .nullable()
          .meta({
            description: 'Unique identifier of the division this employee belongs to.',
            examples: ['12345'],
          })
          .exactOptional(),
        emails: z.array(EmailSchema).exactOptional(),
        employee_number: EmployeeNumberSchema.exactOptional(),
        employment_end_date: z
          .string()
          .nullable()
          .meta({
            description: 'An End Date is the date that the employee ended working at the company',
            examples: ['2028-10-26'],
          })
          .exactOptional(),
        employment_role: z
          .object({
            sub_type: z
              .enum(['full_time', 'part_time', 'hourly'])
              .nullable()
              .meta({ description: 'The work schedule of the employee.' })
              .exactOptional(),
            type: z
              .enum(['contractor', 'employee', 'freelance', 'temp', 'internship', 'other'])
              .nullable()
              .meta({
                description:
                  'The type of employment relationship the employee has with the organization.',
              })
              .exactOptional(),
          })
          .exactOptional(),
        employment_start_date: z
          .string()
          .nullable()
          .meta({
            description:
              'A Start Date is the date that the employee started working at the company',
            examples: ['2021-10-26'],
          })
          .exactOptional(),
        employment_status: EmploymentStatusSchema.exactOptional(),
        first_name: FirstNameSchema.exactOptional(),
        food_allergies: z
          .array(z.string())
          .nullable()
          .meta({
            description: "Indicate the employee's food allergies.",
            examples: [['No allergies']],
          })
          .exactOptional(),
        gender: GenderSchema.exactOptional(),
        id: IdSchema,
        initials: z
          .string()
          .nullable()
          .meta({
            description:
              'The initials of the person, usually derived from their first, middle, and last names.',
            examples: ['EM'],
          })
          .exactOptional(),
        jobs: z
          .array(
            z.object({
              compensation_rate: z
                .number()
                .meta({
                  description: 'The rate of pay for the employee in their current job role.',
                  examples: [72000],
                })
                .exactOptional(),
              currency: CurrencySchema.exactOptional(),
              employee_id: IdSchema.exactOptional(),
              end_date: z.iso
                .date()
                .nullable()
                .meta({
                  description:
                    'The date on which the employee leaves or is expected to leave their current job role.',
                  examples: ['2020-08-12'],
                })
                .exactOptional(),
              hired_at: z.iso
                .date()
                .nullable()
                .meta({
                  description: 'The date on which the employee was hired by the organization',
                  examples: ['2020-08-12'],
                })
                .exactOptional(),
              id: IdSchema.exactOptional(),
              is_primary: z
                .boolean()
                .nullable()
                .meta({
                  description: "Indicates whether this the employee's primary job.",
                  examples: [true],
                })
                .exactOptional(),
              location: AddressSchema.exactOptional(),
              payment_unit: PaymentUnitSchema.exactOptional(),
              role: z
                .string()
                .nullable()
                .meta({
                  description:
                    'The position and responsibilities of the person within the organization.',
                  examples: ['Sales'],
                })
                .exactOptional(),
              start_date: z.iso
                .date()
                .nullable()
                .meta({
                  description:
                    'The date on which the employee starts working in their current job role.',
                  examples: ['2020-08-12'],
                })
                .exactOptional(),
              title: TitleSchema.exactOptional(),
            }),
          )
          .exactOptional(),
        languages: z.array(LanguageSchema).exactOptional(),
        last_name: LastNameSchema.exactOptional(),
        leaving_reason: z
          .enum(['dismissed', 'resigned', 'redundancy', 'other'])
          .nullable()
          .meta({ description: 'The reason because the employment ended.', examples: ['resigned'] })
          .exactOptional(),
        manager: z
          .object({
            email: z
              .email()
              .nullable()
              .meta({
                description: 'The email address of the manager.',
                examples: ['elon@musk.com'],
              })
              .exactOptional(),
            employment_status: EmploymentStatusSchema.exactOptional(),
            first_name: FirstNameSchema.exactOptional(),
            id: IdSchema.exactOptional(),
            last_name: LastNameSchema.exactOptional(),
            name: z
              .string()
              .nullable()
              .meta({
                description:
                  'The name of the manager, often a combination of their first and last names.',
                examples: ['Elon Musk'],
              })
              .exactOptional(),
          })
          .exactOptional(),
        marital_status: z
          .string()
          .nullable()
          .meta({ description: 'The marital status of the employee.', examples: ['married'] })
          .exactOptional(),
        middle_name: MiddleNameSchema.exactOptional(),
        nationalities: z
          .array(
            z
              .string()
              .nullable()
              .meta({
                description:
                  'The nationality of the person, represented as a two-letter country code according to ISO 3166-1 alpha-2.',
                examples: ['US'],
              }),
          )
          .exactOptional(),
        partner: z
          .strictObject({
            birthday: z.iso
              .date()
              .nullable()
              .meta({ examples: ['2000-08-12'] })
              .exactOptional(),
            deceased_on: z.iso
              .date()
              .nullable()
              .meta({ examples: ['2000-08-12'] })
              .exactOptional(),
            first_name: FirstNameSchema.exactOptional(),
            gender: GenderSchema.exactOptional(),
            id: IdSchema.exactOptional(),
            initials: z
              .string()
              .nullable()
              .meta({ examples: ['EM'] })
              .exactOptional(),
            last_name: LastNameSchema.exactOptional(),
            middle_name: MiddleNameSchema.exactOptional(),
          })
          .exactOptional(),
        phone_numbers: z.array(PhoneNumberSchema).exactOptional(),
        photo_url: PhotoUrlSchema.exactOptional(),
        preferred_language: LanguageSchema.exactOptional(),
        preferred_name: z
          .string()
          .nullable()
          .meta({
            description:
              'The name the employee prefers to be addressed by, which may be different from their legal name.',
            examples: ['Elon Musk'],
          })
          .exactOptional(),
        pronouns: z
          .string()
          .nullable()
          .meta({ description: 'The preferred pronouns of the person.', examples: ['she,her'] })
          .exactOptional(),
        record_url: z
          .string()
          .nullable()
          .meta({ examples: ['https://app.intercom.io/contacts/12345'] })
          .exactOptional(),
        row_version: RowVersionSchema.exactOptional(),
        salutation: z
          .string()
          .nullable()
          .meta({
            description: "A formal salutation for the person. For example, 'Mr', 'Mrs'",
            examples: ['Mr'],
          })
          .exactOptional(),
        social_links: z
          .array(
            z.strictObject({
              id: z
                .string()
                .nullable()
                .meta({ examples: ['12345'] })
                .exactOptional(),
              type: z
                .string()
                .nullable()
                .meta({ examples: ['twitter'] })
                .exactOptional(),
              url: z
                .string()
                .min(1)
                .meta({ examples: ['https://www.twitter.com/apideck-io'] }),
            }),
          )
          .exactOptional(),
        social_security_number: z
          .string()
          .nullable()
          .meta({
            description:
              'A unique identifier assigned by the government. This field is considered sensitive information and may be subject to special security and privacy restrictions.',
            examples: ['123456789'],
          })
          .exactOptional(),
        source: z
          .string()
          .nullable()
          .meta({
            description:
              'When the employee is imported as a new hire, this field indicates what system (e.g. the name of the ATS) this employee was imported from.',
            examples: ['lever'],
          })
          .exactOptional(),
        source_id: z
          .string()
          .nullable()
          .meta({
            description:
              'Unique identifier of the employee in the system this employee was imported from (e.g. the ID in the ATS).',
            examples: ['12345'],
          })
          .exactOptional(),
        tags: z
          .array(z.string())
          .meta({ examples: [['New']] })
          .exactOptional(),
        tax_code: z
          .string()
          .nullable()
          .meta({ examples: ['1111'] })
          .exactOptional(),
        tax_id: z
          .string()
          .nullable()
          .meta({ examples: ['234-32-0000'] })
          .exactOptional(),
        team: z
          .strictObject({
            id: z
              .string()
              .nullable()
              .meta({ description: 'The unique identifier of the team.', examples: ['1234'] })
              .exactOptional(),
            name: z
              .string()
              .nullable()
              .meta({ description: 'The name of the team.', examples: ['Full Stack Engineers'] })
              .exactOptional(),
          })
          .nullable()
          .meta({ description: 'The team the person is currently in.' })
          .exactOptional(),
        timezone: z
          .string()
          .nullable()
          .meta({
            description:
              'The time zone related to the resource. The value is a string containing a standard time zone identifier, e.g. Europe/London.',
            examples: ['Europe/London'],
          })
          .exactOptional(),
        title: TitleSchema.exactOptional(),
        updated_at: UpdatedAtSchema.exactOptional(),
        updated_by: UpdatedBySchema.exactOptional(),
        works_remote: z
          .boolean()
          .nullable()
          .meta({
            description: 'Indicates if the employee works from a remote location.',
            examples: [true],
          })
          .exactOptional(),
      }),
    )
    .output(CreateEmployeeResponseSchema),
  getHrisEmployeesId: oc
    .route({
      method: 'GET',
      path: '/hris/employees/{id}',
      tags: ['Employees'],
      summary: 'Get Employee',
      description: 'Get Employee',
      successDescription: 'Employees',
    })
    .input(
      z.object({
        id: z.string(),
        raw: z.stringbool().default(false).exactOptional(),
        fields: z.string().nullable().exactOptional(),
      }),
    )
    .output(GetEmployeeResponseSchema),
  deleteHrisEmployeesId: oc
    .route({
      method: 'DELETE',
      path: '/hris/employees/{id}',
      tags: ['Employees'],
      summary: 'Delete Employee',
      description: 'Delete Employee',
      successDescription: 'Employees',
    })
    .input(z.object({ id: z.string(), raw: z.stringbool().default(false).exactOptional() }))
    .output(DeleteEmployeeResponseSchema),
  patchHrisEmployeesId: oc
    .route({
      method: 'PATCH',
      path: '/hris/employees/{id}',
      tags: ['Employees'],
      summary: 'Update Employee',
      description: 'Update Employee',
      successDescription: 'Employees',
    })
    .input(
      z.object({
        id: z.string(),
        raw: z.stringbool().default(false).exactOptional(),
        addresses: z.array(AddressSchema).exactOptional(),
        birthday: z.iso
          .date()
          .nullable()
          .meta({ description: 'The date of birth of the person.', examples: ['2000-08-12'] })
          .exactOptional(),
        company_id: CompanyIdSchema.exactOptional(),
        company_name: CompanyNameSchema.exactOptional(),
        compensations: z
          .array(
            z
              .object({
                currency: CurrencySchema.exactOptional(),
                effective_date: z
                  .string()
                  .meta({
                    description:
                      "The date on which a change to an employee's compensation takes effect.",
                    examples: ['2020-08-12'],
                    readOnly: false,
                  })
                  .exactOptional(),
                flsa_status: z
                  .enum(['exempt', 'salaried-nonexempt', 'nonexempt', 'owner'])
                  .meta({ description: 'The FLSA status for this compensation.', readOnly: false })
                  .exactOptional(),
                id: IdSchema.exactOptional(),
                job_id: z
                  .string()
                  .meta({
                    description: 'The ID of the job to which the compensation belongs.',
                    examples: ['12345'],
                    readOnly: true,
                  })
                  .exactOptional(),
                payment_unit: PaymentUnitSchema.exactOptional(),
                rate: z
                  .number()
                  .meta({
                    description: 'The amount paid per payment unit.',
                    examples: [72000],
                    readOnly: false,
                  })
                  .exactOptional(),
              })
              .meta({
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
          )
          .exactOptional(),
        country_of_birth: z
          .string()
          .length(2)
          .nullable()
          .meta({ description: 'Country code according to ISO 3166-1 alpha-2.', examples: ['US'] })
          .exactOptional(),
        created_at: CreatedAtSchema.exactOptional(),
        created_by: CreatedBySchema.exactOptional(),
        custom_fields: z.array(CustomFieldSchema).exactOptional(),
        deceased_on: z.iso
          .date()
          .nullable()
          .meta({ description: 'The date the person deceased.', examples: ['2000-08-12'] })
          .exactOptional(),
        deleted: z
          .boolean()
          .nullable()
          .meta({ examples: [true] })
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
        department_id: z
          .string()
          .nullable()
          .meta({
            description: 'Unique identifier of the department ID this employee belongs to.',
            examples: ['12345'],
          })
          .exactOptional(),
        department_name: z
          .string()
          .nullable()
          .meta({
            description: 'Name of the department this employee belongs to.',
            examples: ['12345'],
          })
          .exactOptional(),
        description: DescriptionSchema.exactOptional(),
        dietary_preference: z
          .string()
          .nullable()
          .meta({
            description: "Indicate the employee's dietary preference.",
            examples: ['Veggie'],
          })
          .exactOptional(),
        direct_reports: z
          .array(z.string())
          .nullable()
          .meta({
            description:
              'The direct reports refer to the individuals who report directly to a person in the organizational hierarchy.',
            examples: [
              ['a0d636c6-43b3-4bde-8c70-85b707d992f4', 'a98lfd96-43b3-4bde-8c70-85b707d992e6'],
            ],
          })
          .exactOptional(),
        display_name: z
          .string()
          .nullable()
          .meta({
            description:
              'The name used to display the employee, often a combination of their first and last names.',
            examples: ['Technoking'],
          })
          .exactOptional(),
        division: DivisionSchema.exactOptional(),
        division_id: z
          .string()
          .nullable()
          .meta({
            description: 'Unique identifier of the division this employee belongs to.',
            examples: ['12345'],
          })
          .exactOptional(),
        emails: z.array(EmailSchema).exactOptional(),
        employee_number: EmployeeNumberSchema.exactOptional(),
        employment_end_date: z
          .string()
          .nullable()
          .meta({
            description: 'An End Date is the date that the employee ended working at the company',
            examples: ['2028-10-26'],
          })
          .exactOptional(),
        employment_role: z
          .object({
            sub_type: z
              .enum(['full_time', 'part_time', 'hourly'])
              .nullable()
              .meta({ description: 'The work schedule of the employee.' })
              .exactOptional(),
            type: z
              .enum(['contractor', 'employee', 'freelance', 'temp', 'internship', 'other'])
              .nullable()
              .meta({
                description:
                  'The type of employment relationship the employee has with the organization.',
              })
              .exactOptional(),
          })
          .exactOptional(),
        employment_start_date: z
          .string()
          .nullable()
          .meta({
            description:
              'A Start Date is the date that the employee started working at the company',
            examples: ['2021-10-26'],
          })
          .exactOptional(),
        employment_status: EmploymentStatusSchema.exactOptional(),
        first_name: FirstNameSchema.exactOptional(),
        food_allergies: z
          .array(z.string())
          .nullable()
          .meta({
            description: "Indicate the employee's food allergies.",
            examples: [['No allergies']],
          })
          .exactOptional(),
        gender: GenderSchema.exactOptional(),
        initials: z
          .string()
          .nullable()
          .meta({
            description:
              'The initials of the person, usually derived from their first, middle, and last names.',
            examples: ['EM'],
          })
          .exactOptional(),
        jobs: z
          .array(
            z.object({
              compensation_rate: z
                .number()
                .meta({
                  description: 'The rate of pay for the employee in their current job role.',
                  examples: [72000],
                })
                .exactOptional(),
              currency: CurrencySchema.exactOptional(),
              employee_id: IdSchema.exactOptional(),
              end_date: z.iso
                .date()
                .nullable()
                .meta({
                  description:
                    'The date on which the employee leaves or is expected to leave their current job role.',
                  examples: ['2020-08-12'],
                })
                .exactOptional(),
              hired_at: z.iso
                .date()
                .nullable()
                .meta({
                  description: 'The date on which the employee was hired by the organization',
                  examples: ['2020-08-12'],
                })
                .exactOptional(),
              id: IdSchema.exactOptional(),
              is_primary: z
                .boolean()
                .nullable()
                .meta({
                  description: "Indicates whether this the employee's primary job.",
                  examples: [true],
                })
                .exactOptional(),
              location: AddressSchema.exactOptional(),
              payment_unit: PaymentUnitSchema.exactOptional(),
              role: z
                .string()
                .nullable()
                .meta({
                  description:
                    'The position and responsibilities of the person within the organization.',
                  examples: ['Sales'],
                })
                .exactOptional(),
              start_date: z.iso
                .date()
                .nullable()
                .meta({
                  description:
                    'The date on which the employee starts working in their current job role.',
                  examples: ['2020-08-12'],
                })
                .exactOptional(),
              title: TitleSchema.exactOptional(),
            }),
          )
          .exactOptional(),
        languages: z.array(LanguageSchema).exactOptional(),
        last_name: LastNameSchema.exactOptional(),
        leaving_reason: z
          .enum(['dismissed', 'resigned', 'redundancy', 'other'])
          .nullable()
          .meta({ description: 'The reason because the employment ended.', examples: ['resigned'] })
          .exactOptional(),
        manager: z
          .object({
            email: z
              .email()
              .nullable()
              .meta({
                description: 'The email address of the manager.',
                examples: ['elon@musk.com'],
              })
              .exactOptional(),
            employment_status: EmploymentStatusSchema.exactOptional(),
            first_name: FirstNameSchema.exactOptional(),
            id: IdSchema.exactOptional(),
            last_name: LastNameSchema.exactOptional(),
            name: z
              .string()
              .nullable()
              .meta({
                description:
                  'The name of the manager, often a combination of their first and last names.',
                examples: ['Elon Musk'],
              })
              .exactOptional(),
          })
          .exactOptional(),
        marital_status: z
          .string()
          .nullable()
          .meta({ description: 'The marital status of the employee.', examples: ['married'] })
          .exactOptional(),
        middle_name: MiddleNameSchema.exactOptional(),
        nationalities: z
          .array(
            z
              .string()
              .nullable()
              .meta({
                description:
                  'The nationality of the person, represented as a two-letter country code according to ISO 3166-1 alpha-2.',
                examples: ['US'],
              }),
          )
          .exactOptional(),
        partner: z
          .strictObject({
            birthday: z.iso
              .date()
              .nullable()
              .meta({ examples: ['2000-08-12'] })
              .exactOptional(),
            deceased_on: z.iso
              .date()
              .nullable()
              .meta({ examples: ['2000-08-12'] })
              .exactOptional(),
            first_name: FirstNameSchema.exactOptional(),
            gender: GenderSchema.exactOptional(),
            id: IdSchema.exactOptional(),
            initials: z
              .string()
              .nullable()
              .meta({ examples: ['EM'] })
              .exactOptional(),
            last_name: LastNameSchema.exactOptional(),
            middle_name: MiddleNameSchema.exactOptional(),
          })
          .exactOptional(),
        phone_numbers: z.array(PhoneNumberSchema).exactOptional(),
        photo_url: PhotoUrlSchema.exactOptional(),
        preferred_language: LanguageSchema.exactOptional(),
        preferred_name: z
          .string()
          .nullable()
          .meta({
            description:
              'The name the employee prefers to be addressed by, which may be different from their legal name.',
            examples: ['Elon Musk'],
          })
          .exactOptional(),
        pronouns: z
          .string()
          .nullable()
          .meta({ description: 'The preferred pronouns of the person.', examples: ['she,her'] })
          .exactOptional(),
        record_url: z
          .string()
          .nullable()
          .meta({ examples: ['https://app.intercom.io/contacts/12345'] })
          .exactOptional(),
        row_version: RowVersionSchema.exactOptional(),
        salutation: z
          .string()
          .nullable()
          .meta({
            description: "A formal salutation for the person. For example, 'Mr', 'Mrs'",
            examples: ['Mr'],
          })
          .exactOptional(),
        social_links: z
          .array(
            z.strictObject({
              id: z
                .string()
                .nullable()
                .meta({ examples: ['12345'] })
                .exactOptional(),
              type: z
                .string()
                .nullable()
                .meta({ examples: ['twitter'] })
                .exactOptional(),
              url: z
                .string()
                .min(1)
                .meta({ examples: ['https://www.twitter.com/apideck-io'] }),
            }),
          )
          .exactOptional(),
        social_security_number: z
          .string()
          .nullable()
          .meta({
            description:
              'A unique identifier assigned by the government. This field is considered sensitive information and may be subject to special security and privacy restrictions.',
            examples: ['123456789'],
          })
          .exactOptional(),
        source: z
          .string()
          .nullable()
          .meta({
            description:
              'When the employee is imported as a new hire, this field indicates what system (e.g. the name of the ATS) this employee was imported from.',
            examples: ['lever'],
          })
          .exactOptional(),
        source_id: z
          .string()
          .nullable()
          .meta({
            description:
              'Unique identifier of the employee in the system this employee was imported from (e.g. the ID in the ATS).',
            examples: ['12345'],
          })
          .exactOptional(),
        tags: z
          .array(z.string())
          .meta({ examples: [['New']] })
          .exactOptional(),
        tax_code: z
          .string()
          .nullable()
          .meta({ examples: ['1111'] })
          .exactOptional(),
        tax_id: z
          .string()
          .nullable()
          .meta({ examples: ['234-32-0000'] })
          .exactOptional(),
        team: z
          .strictObject({
            id: z
              .string()
              .nullable()
              .meta({ description: 'The unique identifier of the team.', examples: ['1234'] })
              .exactOptional(),
            name: z
              .string()
              .nullable()
              .meta({ description: 'The name of the team.', examples: ['Full Stack Engineers'] })
              .exactOptional(),
          })
          .nullable()
          .meta({ description: 'The team the person is currently in.' })
          .exactOptional(),
        timezone: z
          .string()
          .nullable()
          .meta({
            description:
              'The time zone related to the resource. The value is a string containing a standard time zone identifier, e.g. Europe/London.',
            examples: ['Europe/London'],
          })
          .exactOptional(),
        title: TitleSchema.exactOptional(),
        updated_at: UpdatedAtSchema.exactOptional(),
        updated_by: UpdatedBySchema.exactOptional(),
        works_remote: z
          .boolean()
          .nullable()
          .meta({
            description: 'Indicates if the employee works from a remote location.',
            examples: [true],
          })
          .exactOptional(),
      }),
    )
    .output(UpdateEmployeeResponseSchema),
  getHrisJobsEmployeesEmployeeId: oc
    .route({
      method: 'GET',
      path: '/hris/jobs/employees/{employee_id}',
      tags: ['Jobs'],
      summary: 'List Jobs',
      description: 'List Jobs for employee.',
      successDescription: 'Jobs',
    })
    .input(
      z.object({
        employee_id: z.string(),
        raw: z.stringbool().default(false).exactOptional(),
        fields: z.string().nullable().exactOptional(),
      }),
    )
    .output(GetHrisJobsResponseSchema),
  getHrisJobsEmployeesEmployeeIdJobsJobId: oc
    .route({
      method: 'GET',
      path: '/hris/jobs/employees/{employee_id}/jobs/{job_id}',
      tags: ['Jobs'],
      summary: 'One Job',
      description: 'A Job for employee.',
      successDescription: 'Job',
    })
    .input(
      z.object({
        job_id: z.string(),
        employee_id: z.string(),
        raw: z.stringbool().default(false).exactOptional(),
        fields: z.string().nullable().exactOptional(),
      }),
    )
    .output(GetHrisJobResponseSchema),
  getHrisPayrolls: oc
    .route({
      method: 'GET',
      path: '/hris/payrolls',
      tags: ['Payrolls'],
      summary: 'List Payroll',
      description: 'List Payroll',
      successDescription: 'Payrolls',
    })
    .input(
      z.object({
        raw: z.stringbool().default(false).exactOptional(),
        filter: PayrollsFilterSchema.exactOptional(),
        fields: z.string().nullable().exactOptional(),
      }),
    )
    .output(GetPayrollsResponseSchema),
  getHrisPayrollsEmployeesEmployeeId: oc
    .route({
      method: 'GET',
      path: '/hris/payrolls/employees/{employee_id}',
      tags: ['Employee Payrolls'],
      summary: 'List Employee Payrolls',
      description: 'List payrolls for employee',
      successDescription: 'EmployeePayrolls',
    })
    .input(
      z.object({
        employee_id: z.string(),
        raw: z.stringbool().default(false).exactOptional(),
        filter: PayrollsFilterSchema.exactOptional(),
        fields: z.string().nullable().exactOptional(),
      }),
    )
    .output(GetEmployeePayrollsResponseSchema),
  getHrisPayrollsEmployeesEmployeeIdPayrollsPayrollId: oc
    .route({
      method: 'GET',
      path: '/hris/payrolls/employees/{employee_id}/payrolls/{payroll_id}',
      tags: ['Employee Payrolls'],
      summary: 'Get Employee Payroll',
      description: 'Get payroll for employee',
      successDescription: 'Payrolls',
    })
    .input(
      z.object({
        payroll_id: z.string(),
        employee_id: z.string(),
        raw: z.stringbool().default(false).exactOptional(),
        fields: z.string().nullable().exactOptional(),
      }),
    )
    .output(GetEmployeePayrollResponseSchema),
  getHrisPayrollsPayrollId: oc
    .route({
      method: 'GET',
      path: '/hris/payrolls/{payroll_id}',
      tags: ['Payrolls'],
      summary: 'Get Payroll',
      description: 'Get Payroll',
      successDescription: 'Payrolls',
    })
    .input(
      z.object({
        payroll_id: z.string(),
        raw: z.stringbool().default(false).exactOptional(),
        fields: z.string().nullable().exactOptional(),
      }),
    )
    .output(GetPayrollResponseSchema),
  getHrisSchedulesEmployeesEmployeeId: oc
    .route({
      method: 'GET',
      path: '/hris/schedules/employees/{employee_id}',
      tags: ['Employee Schedules'],
      summary: 'List Employee Schedules',
      description:
        'List schedules for employee, a schedule is a work pattern, not the actual worked hours, for an employee.',
      successDescription: 'EmployeeSchedules',
    })
    .input(
      z.object({
        employee_id: z.string(),
        raw: z.stringbool().default(false).exactOptional(),
        fields: z.string().nullable().exactOptional(),
      }),
    )
    .output(GetEmployeeSchedulesResponseSchema),
  getHrisTimeOffRequests: oc
    .route({
      method: 'GET',
      path: '/hris/time-off-requests',
      tags: ['Time Off Requests'],
      summary: 'List Time Off Requests',
      description: 'List Time Off Requests',
      successDescription: 'TimeOffRequests',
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
        filter: TimeOffRequestsFilterSchema.exactOptional(),
        fields: z.string().nullable().exactOptional(),
      }),
    )
    .output(GetTimeOffRequestsResponseSchema),
  postHrisTimeOffRequests: oc
    .route({
      method: 'POST',
      path: '/hris/time-off-requests',
      tags: ['Time Off Requests'],
      summary: 'Create Time Off Request',
      description: 'Create Time Off Request',
      successStatus: 201,
      successDescription: 'TimeOffRequests',
    })
    .input(
      z.object({
        raw: z.stringbool().default(false).exactOptional(),
        amount: z
          .number()
          .meta({ description: 'The amount of time off requested.', examples: [3.5] })
          .exactOptional(),
        approval_date: z
          .string()
          .regex(/^\d{4}-\d{2}-\d{2}$/)
          .meta({ description: 'The date the request was approved', examples: ['2022-03-21'] })
          .exactOptional(),
        created_at: CreatedAtSchema.exactOptional(),
        created_by: CreatedBySchema.exactOptional(),
        description: z
          .string()
          .meta({
            description: 'Description of the time off request.',
            examples: ['Enjoying some sun.'],
          })
          .exactOptional(),
        employee_id: z
          .string()
          .meta({ description: 'ID of the employee', examples: ['12345'] })
          .exactOptional(),
        end_date: z
          .string()
          .regex(/^\d{4}-\d{2}-\d{2}$/)
          .meta({ description: 'The end date of the time off request.', examples: ['2022-04-01'] })
          .exactOptional(),
        id: IdSchema.exactOptional(),
        notes: z
          .object({
            employee: z
              .string()
              .meta({ examples: ['Relaxing on the beach for a few hours.'] })
              .exactOptional(),
            manager: z
              .string()
              .meta({ examples: ['Enjoy!'] })
              .exactOptional(),
          })
          .exactOptional(),
        policy_id: z
          .string()
          .meta({ description: 'ID of the policy', examples: ['12345'] })
          .exactOptional(),
        request_date: z
          .string()
          .regex(/^\d{4}-\d{2}-\d{2}$/)
          .meta({ description: 'The date the request was made.', examples: ['2022-03-21'] })
          .exactOptional(),
        request_type: z
          .enum(['vacation', 'sick', 'personal', 'jury_duty', 'volunteer', 'bereavement', 'other'])
          .meta({ description: 'The type of request', examples: ['vacation'] })
          .exactOptional(),
        start_date: z
          .string()
          .regex(/^\d{4}-\d{2}-\d{2}$/)
          .meta({
            description: 'The start date of the time off request.',
            examples: ['2022-04-01'],
          })
          .exactOptional(),
        status: z
          .enum(['requested', 'approved', 'declined', 'cancelled', 'deleted', 'other'])
          .meta({ description: 'The status of the time off request.', examples: ['approved'] })
          .exactOptional(),
        units: z
          .enum(['days', 'hours', 'other'])
          .meta({
            description:
              'The unit of time off requested. Possible values include: `hours`, `days`, or `other`.',
            examples: ['hours'],
          })
          .exactOptional(),
        updated_at: UpdatedAtSchema.exactOptional(),
        updated_by: UpdatedBySchema.exactOptional(),
      }),
    )
    .output(CreateTimeOffRequestResponseSchema),
  getHrisTimeOffRequestsId: oc
    .route({
      method: 'GET',
      path: '/hris/time-off-requests/{id}',
      tags: ['Time Off Requests'],
      summary: 'Get Time Off Request',
      description: 'Get Time Off Request',
      successDescription: 'TimeOffRequests',
    })
    .input(
      z.object({
        id: z.string(),
        raw: z.stringbool().default(false).exactOptional(),
        fields: z.string().nullable().exactOptional(),
      }),
    )
    .output(GetTimeOffRequestResponseSchema),
  deleteHrisTimeOffRequestsId: oc
    .route({
      method: 'DELETE',
      path: '/hris/time-off-requests/{id}',
      tags: ['Time Off Requests'],
      summary: 'Delete Time Off Request',
      description: 'Delete Time Off Request',
      successDescription: 'TimeOffRequests',
    })
    .input(z.object({ id: z.string(), raw: z.stringbool().default(false).exactOptional() }))
    .output(DeleteTimeOffRequestResponseSchema),
  patchHrisTimeOffRequestsId: oc
    .route({
      method: 'PATCH',
      path: '/hris/time-off-requests/{id}',
      tags: ['Time Off Requests'],
      summary: 'Update Time Off Request',
      description: 'Update Time Off Request',
      successDescription: 'TimeOffRequests',
    })
    .input(
      z.object({
        id: z.string(),
        raw: z.stringbool().default(false).exactOptional(),
        amount: z
          .number()
          .meta({ description: 'The amount of time off requested.', examples: [3.5] })
          .exactOptional(),
        approval_date: z
          .string()
          .regex(/^\d{4}-\d{2}-\d{2}$/)
          .meta({ description: 'The date the request was approved', examples: ['2022-03-21'] })
          .exactOptional(),
        created_at: CreatedAtSchema.exactOptional(),
        created_by: CreatedBySchema.exactOptional(),
        description: z
          .string()
          .meta({
            description: 'Description of the time off request.',
            examples: ['Enjoying some sun.'],
          })
          .exactOptional(),
        employee_id: z
          .string()
          .meta({ description: 'ID of the employee', examples: ['12345'] })
          .exactOptional(),
        end_date: z
          .string()
          .regex(/^\d{4}-\d{2}-\d{2}$/)
          .meta({ description: 'The end date of the time off request.', examples: ['2022-04-01'] })
          .exactOptional(),
        notes: z
          .object({
            employee: z
              .string()
              .meta({ examples: ['Relaxing on the beach for a few hours.'] })
              .exactOptional(),
            manager: z
              .string()
              .meta({ examples: ['Enjoy!'] })
              .exactOptional(),
          })
          .exactOptional(),
        policy_id: z
          .string()
          .meta({ description: 'ID of the policy', examples: ['12345'] })
          .exactOptional(),
        request_date: z
          .string()
          .regex(/^\d{4}-\d{2}-\d{2}$/)
          .meta({ description: 'The date the request was made.', examples: ['2022-03-21'] })
          .exactOptional(),
        request_type: z
          .enum(['vacation', 'sick', 'personal', 'jury_duty', 'volunteer', 'bereavement', 'other'])
          .meta({ description: 'The type of request', examples: ['vacation'] })
          .exactOptional(),
        start_date: z
          .string()
          .regex(/^\d{4}-\d{2}-\d{2}$/)
          .meta({
            description: 'The start date of the time off request.',
            examples: ['2022-04-01'],
          })
          .exactOptional(),
        status: z
          .enum(['requested', 'approved', 'declined', 'cancelled', 'deleted', 'other'])
          .meta({ description: 'The status of the time off request.', examples: ['approved'] })
          .exactOptional(),
        units: z
          .enum(['days', 'hours', 'other'])
          .meta({
            description:
              'The unit of time off requested. Possible values include: `hours`, `days`, or `other`.',
            examples: ['hours'],
          })
          .exactOptional(),
        updated_at: UpdatedAtSchema.exactOptional(),
        updated_by: UpdatedBySchema.exactOptional(),
      }),
    )
    .output(UpdateTimeOffRequestResponseSchema),
}
