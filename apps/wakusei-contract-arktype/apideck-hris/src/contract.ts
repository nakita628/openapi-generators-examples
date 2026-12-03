import { oc } from '@orpc/contract'
import { type } from 'arktype'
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
      type({
        'raw?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'addresses?': type(AddressSchema).array(),
        'company_number?': type('string | null').describe(
          'An Company Number, Company ID or Company Code, is a unique number that has been assigned to each company.',
        ),
        'created_at?': CreatedAtSchema,
        'created_by?': CreatedBySchema,
        'debtor_id?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'deleted?': type('boolean'),
        'display_name?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'emails?': type(EmailSchema).array(),
        'id?': IdSchema,
        legal_name: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'phone_numbers?': type(PhoneNumberSchema).array(),
        'status?': type("'active' | 'inactive' | 'trial' | 'other'"),
        'subdomain?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'updated_at?': UpdatedAtSchema,
        'updated_by?': UpdatedBySchema,
        'websites?': type(WebsiteSchema).array(),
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
      type({
        id: type('string'),
        'raw?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'fields?': type('string | null'),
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
    .input(
      type({
        id: type('string'),
        'raw?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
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
      type({
        id: type('string'),
        'raw?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'addresses?': type(AddressSchema).array(),
        'company_number?': type('string | null').describe(
          'An Company Number, Company ID or Company Code, is a unique number that has been assigned to each company.',
        ),
        'created_at?': CreatedAtSchema,
        'created_by?': CreatedBySchema,
        'debtor_id?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'deleted?': type('boolean'),
        'display_name?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'emails?': type(EmailSchema).array(),
        legal_name: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'phone_numbers?': type(PhoneNumberSchema).array(),
        'status?': type("'active' | 'inactive' | 'trial' | 'other'"),
        'subdomain?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'updated_at?': UpdatedAtSchema,
        'updated_by?': UpdatedBySchema,
        'websites?': type(WebsiteSchema).array(),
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
      type({
        'raw?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'code?': type('string | null'),
        'created_at?': CreatedAtSchema,
        'created_by?': CreatedBySchema,
        'description?': type('string | null'),
        'id?': IdSchema,
        'name?': type('string | null').describe('Department name'),
        'parent_id?': type('string').describe('Parent ID'),
        'updated_at?': UpdatedAtSchema,
        'updated_by?': UpdatedBySchema,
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
      type({
        id: type('string'),
        'raw?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'fields?': type('string | null'),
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
    .input(
      type({
        id: type('string'),
        'raw?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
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
      type({
        id: type('string'),
        'raw?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'code?': type('string | null'),
        'created_at?': CreatedAtSchema,
        'created_by?': CreatedBySchema,
        'description?': type('string | null'),
        'name?': type('string | null').describe('Department name'),
        'parent_id?': type('string').describe('Parent ID'),
        'updated_at?': UpdatedAtSchema,
        'updated_by?': UpdatedBySchema,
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
        'filter?': EmployeesFilterSchema,
        'sort?': EmployeesSortSchema,
        'fields?': type('string | null'),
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
      type({
        'raw?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'addresses?': type(AddressSchema).array(),
        'birthday?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        )
          .or('null')
          .describe('The date of birth of the person.'),
        'company_id?': CompanyIdSchema,
        'company_name?': CompanyNameSchema,
        'compensations?': type(
          type({
            'currency?': CurrencySchema,
            'effective_date?': type('string').describe(
              "The date on which a change to an employee's compensation takes effect.",
            ),
            'flsa_status?': type(
              "'exempt' | 'salaried-nonexempt' | 'nonexempt' | 'owner'",
            ).describe('The FLSA status for this compensation.'),
            'id?': IdSchema,
            'job_id?': type('string').describe(
              'The ID of the job to which the compensation belongs.',
            ),
            'payment_unit?': PaymentUnitSchema,
            'rate?': type('number').describe('The amount paid per payment unit.'),
          }),
        ).array(),
        'country_of_birth?': type(
          type('string').narrow(
            (data, ctx) => [...data].length === 2 || ctx.mustBe('exactly 2 characters'),
          ),
        )
          .or('null')
          .describe('Country code according to ISO 3166-1 alpha-2.'),
        'created_at?': CreatedAtSchema,
        'created_by?': CreatedBySchema,
        'custom_fields?': type(CustomFieldSchema).array(),
        'deceased_on?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        )
          .or('null')
          .describe('The date the person deceased.'),
        'deleted?': type('boolean | null'),
        'department?': type('string | null').describe(
          'The department the person is currently in. [Deprecated](https://developers.apideck.com/changelog) in favor of the dedicated department_id and department_name field.',
        ),
        'department_id?': type('string | null').describe(
          'Unique identifier of the department ID this employee belongs to.',
        ),
        'department_name?': type('string | null').describe(
          'Name of the department this employee belongs to.',
        ),
        'description?': DescriptionSchema,
        'dietary_preference?': type('string | null').describe(
          "Indicate the employee's dietary preference.",
        ),
        'direct_reports?': type('string[] | null').describe(
          'The direct reports refer to the individuals who report directly to a person in the organizational hierarchy.',
        ),
        'display_name?': type('string | null').describe(
          'The name used to display the employee, often a combination of their first and last names.',
        ),
        'division?': DivisionSchema,
        'division_id?': type('string | null').describe(
          'Unique identifier of the division this employee belongs to.',
        ),
        'emails?': type(EmailSchema).array(),
        'employee_number?': EmployeeNumberSchema,
        'employment_end_date?': type('string | null').describe(
          'An End Date is the date that the employee ended working at the company',
        ),
        'employment_role?': type({
          'sub_type?': type("'full_time' | 'part_time' | 'hourly' | null").describe(
            'The work schedule of the employee.',
          ),
          'type?': type(
            "'contractor' | 'employee' | 'freelance' | 'temp' | 'internship' | 'other' | null",
          ).describe('The type of employment relationship the employee has with the organization.'),
        }),
        'employment_start_date?': type('string | null').describe(
          'A Start Date is the date that the employee started working at the company',
        ),
        'employment_status?': EmploymentStatusSchema,
        'first_name?': FirstNameSchema,
        'food_allergies?': type('string[] | null').describe(
          "Indicate the employee's food allergies.",
        ),
        'gender?': GenderSchema,
        id: IdSchema,
        'initials?': type('string | null').describe(
          'The initials of the person, usually derived from their first, middle, and last names.',
        ),
        'jobs?': type(
          type({
            'compensation_rate?': type('number').describe(
              'The rate of pay for the employee in their current job role.',
            ),
            'currency?': CurrencySchema,
            'employee_id?': IdSchema,
            'end_date?': type(
              type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            )
              .or('null')
              .describe(
                'The date on which the employee leaves or is expected to leave their current job role.',
              ),
            'hired_at?': type(
              type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            )
              .or('null')
              .describe('The date on which the employee was hired by the organization'),
            'id?': IdSchema,
            'is_primary?': type('boolean | null').describe(
              "Indicates whether this the employee's primary job.",
            ),
            'location?': AddressSchema,
            'payment_unit?': PaymentUnitSchema,
            'role?': type('string | null').describe(
              'The position and responsibilities of the person within the organization.',
            ),
            'start_date?': type(
              type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            )
              .or('null')
              .describe('The date on which the employee starts working in their current job role.'),
            'title?': TitleSchema,
          }),
        ).array(),
        'languages?': type(LanguageSchema).array(),
        'last_name?': LastNameSchema,
        'leaving_reason?': type(
          "'dismissed' | 'resigned' | 'redundancy' | 'other' | null",
        ).describe('The reason because the employment ended.'),
        'manager?': type({
          'email?': type('string.email | null').describe('The email address of the manager.'),
          'employment_status?': EmploymentStatusSchema,
          'first_name?': FirstNameSchema,
          'id?': IdSchema,
          'last_name?': LastNameSchema,
          'name?': type('string | null').describe(
            'The name of the manager, often a combination of their first and last names.',
          ),
        }),
        'marital_status?': type('string | null').describe('The marital status of the employee.'),
        'middle_name?': MiddleNameSchema,
        'nationalities?': type(
          type('string | null').describe(
            'The nationality of the person, represented as a two-letter country code according to ISO 3166-1 alpha-2.',
          ),
        ).array(),
        'partner?': type({
          'birthday?': type(
            type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ).or('null'),
          'deceased_on?': type(
            type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ).or('null'),
          'first_name?': FirstNameSchema,
          'gender?': GenderSchema,
          'id?': IdSchema,
          'initials?': 'string | null',
          'last_name?': LastNameSchema,
          'middle_name?': MiddleNameSchema,
          '+': 'reject',
        }),
        'phone_numbers?': type(PhoneNumberSchema).array(),
        'photo_url?': PhotoUrlSchema,
        'preferred_language?': LanguageSchema,
        'preferred_name?': type('string | null').describe(
          'The name the employee prefers to be addressed by, which may be different from their legal name.',
        ),
        'pronouns?': type('string | null').describe('The preferred pronouns of the person.'),
        'record_url?': type('string | null'),
        'row_version?': RowVersionSchema,
        'salutation?': type('string | null').describe(
          "A formal salutation for the person. For example, 'Mr', 'Mrs'",
        ),
        'social_links?': type(
          type({
            'id?': 'string | null',
            'type?': 'string | null',
            url: type('string').narrow(
              (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
            ),
            '+': 'reject',
          }),
        ).array(),
        'social_security_number?': type('string | null').describe(
          'A unique identifier assigned by the government. This field is considered sensitive information and may be subject to special security and privacy restrictions.',
        ),
        'source?': type('string | null').describe(
          'When the employee is imported as a new hire, this field indicates what system (e.g. the name of the ATS) this employee was imported from.',
        ),
        'source_id?': type('string | null').describe(
          'Unique identifier of the employee in the system this employee was imported from (e.g. the ID in the ATS).',
        ),
        'tags?': type('string[]'),
        'tax_code?': type('string | null'),
        'tax_id?': type('string | null'),
        'team?': type(
          type({
            'id?': type('string | null').describe('The unique identifier of the team.'),
            'name?': type('string | null').describe('The name of the team.'),
            '+': 'reject',
          }),
        )
          .or('null')
          .describe('The team the person is currently in.'),
        'timezone?': type('string | null').describe(
          'The time zone related to the resource. The value is a string containing a standard time zone identifier, e.g. Europe/London.',
        ),
        'title?': TitleSchema,
        'updated_at?': UpdatedAtSchema,
        'updated_by?': UpdatedBySchema,
        'works_remote?': type('boolean | null').describe(
          'Indicates if the employee works from a remote location.',
        ),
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
      type({
        id: type('string'),
        'raw?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'fields?': type('string | null'),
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
    .input(
      type({
        id: type('string'),
        'raw?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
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
      type({
        id: type('string'),
        'raw?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'addresses?': type(AddressSchema).array(),
        'birthday?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        )
          .or('null')
          .describe('The date of birth of the person.'),
        'company_id?': CompanyIdSchema,
        'company_name?': CompanyNameSchema,
        'compensations?': type(
          type({
            'currency?': CurrencySchema,
            'effective_date?': type('string').describe(
              "The date on which a change to an employee's compensation takes effect.",
            ),
            'flsa_status?': type(
              "'exempt' | 'salaried-nonexempt' | 'nonexempt' | 'owner'",
            ).describe('The FLSA status for this compensation.'),
            'id?': IdSchema,
            'job_id?': type('string').describe(
              'The ID of the job to which the compensation belongs.',
            ),
            'payment_unit?': PaymentUnitSchema,
            'rate?': type('number').describe('The amount paid per payment unit.'),
          }),
        ).array(),
        'country_of_birth?': type(
          type('string').narrow(
            (data, ctx) => [...data].length === 2 || ctx.mustBe('exactly 2 characters'),
          ),
        )
          .or('null')
          .describe('Country code according to ISO 3166-1 alpha-2.'),
        'created_at?': CreatedAtSchema,
        'created_by?': CreatedBySchema,
        'custom_fields?': type(CustomFieldSchema).array(),
        'deceased_on?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        )
          .or('null')
          .describe('The date the person deceased.'),
        'deleted?': type('boolean | null'),
        'department?': type('string | null').describe(
          'The department the person is currently in. [Deprecated](https://developers.apideck.com/changelog) in favor of the dedicated department_id and department_name field.',
        ),
        'department_id?': type('string | null').describe(
          'Unique identifier of the department ID this employee belongs to.',
        ),
        'department_name?': type('string | null').describe(
          'Name of the department this employee belongs to.',
        ),
        'description?': DescriptionSchema,
        'dietary_preference?': type('string | null').describe(
          "Indicate the employee's dietary preference.",
        ),
        'direct_reports?': type('string[] | null').describe(
          'The direct reports refer to the individuals who report directly to a person in the organizational hierarchy.',
        ),
        'display_name?': type('string | null').describe(
          'The name used to display the employee, often a combination of their first and last names.',
        ),
        'division?': DivisionSchema,
        'division_id?': type('string | null').describe(
          'Unique identifier of the division this employee belongs to.',
        ),
        'emails?': type(EmailSchema).array(),
        'employee_number?': EmployeeNumberSchema,
        'employment_end_date?': type('string | null').describe(
          'An End Date is the date that the employee ended working at the company',
        ),
        'employment_role?': type({
          'sub_type?': type("'full_time' | 'part_time' | 'hourly' | null").describe(
            'The work schedule of the employee.',
          ),
          'type?': type(
            "'contractor' | 'employee' | 'freelance' | 'temp' | 'internship' | 'other' | null",
          ).describe('The type of employment relationship the employee has with the organization.'),
        }),
        'employment_start_date?': type('string | null').describe(
          'A Start Date is the date that the employee started working at the company',
        ),
        'employment_status?': EmploymentStatusSchema,
        'first_name?': FirstNameSchema,
        'food_allergies?': type('string[] | null').describe(
          "Indicate the employee's food allergies.",
        ),
        'gender?': GenderSchema,
        'initials?': type('string | null').describe(
          'The initials of the person, usually derived from their first, middle, and last names.',
        ),
        'jobs?': type(
          type({
            'compensation_rate?': type('number').describe(
              'The rate of pay for the employee in their current job role.',
            ),
            'currency?': CurrencySchema,
            'employee_id?': IdSchema,
            'end_date?': type(
              type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            )
              .or('null')
              .describe(
                'The date on which the employee leaves or is expected to leave their current job role.',
              ),
            'hired_at?': type(
              type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            )
              .or('null')
              .describe('The date on which the employee was hired by the organization'),
            'id?': IdSchema,
            'is_primary?': type('boolean | null').describe(
              "Indicates whether this the employee's primary job.",
            ),
            'location?': AddressSchema,
            'payment_unit?': PaymentUnitSchema,
            'role?': type('string | null').describe(
              'The position and responsibilities of the person within the organization.',
            ),
            'start_date?': type(
              type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            )
              .or('null')
              .describe('The date on which the employee starts working in their current job role.'),
            'title?': TitleSchema,
          }),
        ).array(),
        'languages?': type(LanguageSchema).array(),
        'last_name?': LastNameSchema,
        'leaving_reason?': type(
          "'dismissed' | 'resigned' | 'redundancy' | 'other' | null",
        ).describe('The reason because the employment ended.'),
        'manager?': type({
          'email?': type('string.email | null').describe('The email address of the manager.'),
          'employment_status?': EmploymentStatusSchema,
          'first_name?': FirstNameSchema,
          'id?': IdSchema,
          'last_name?': LastNameSchema,
          'name?': type('string | null').describe(
            'The name of the manager, often a combination of their first and last names.',
          ),
        }),
        'marital_status?': type('string | null').describe('The marital status of the employee.'),
        'middle_name?': MiddleNameSchema,
        'nationalities?': type(
          type('string | null').describe(
            'The nationality of the person, represented as a two-letter country code according to ISO 3166-1 alpha-2.',
          ),
        ).array(),
        'partner?': type({
          'birthday?': type(
            type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ).or('null'),
          'deceased_on?': type(
            type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ).or('null'),
          'first_name?': FirstNameSchema,
          'gender?': GenderSchema,
          'id?': IdSchema,
          'initials?': 'string | null',
          'last_name?': LastNameSchema,
          'middle_name?': MiddleNameSchema,
          '+': 'reject',
        }),
        'phone_numbers?': type(PhoneNumberSchema).array(),
        'photo_url?': PhotoUrlSchema,
        'preferred_language?': LanguageSchema,
        'preferred_name?': type('string | null').describe(
          'The name the employee prefers to be addressed by, which may be different from their legal name.',
        ),
        'pronouns?': type('string | null').describe('The preferred pronouns of the person.'),
        'record_url?': type('string | null'),
        'row_version?': RowVersionSchema,
        'salutation?': type('string | null').describe(
          "A formal salutation for the person. For example, 'Mr', 'Mrs'",
        ),
        'social_links?': type(
          type({
            'id?': 'string | null',
            'type?': 'string | null',
            url: type('string').narrow(
              (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
            ),
            '+': 'reject',
          }),
        ).array(),
        'social_security_number?': type('string | null').describe(
          'A unique identifier assigned by the government. This field is considered sensitive information and may be subject to special security and privacy restrictions.',
        ),
        'source?': type('string | null').describe(
          'When the employee is imported as a new hire, this field indicates what system (e.g. the name of the ATS) this employee was imported from.',
        ),
        'source_id?': type('string | null').describe(
          'Unique identifier of the employee in the system this employee was imported from (e.g. the ID in the ATS).',
        ),
        'tags?': type('string[]'),
        'tax_code?': type('string | null'),
        'tax_id?': type('string | null'),
        'team?': type(
          type({
            'id?': type('string | null').describe('The unique identifier of the team.'),
            'name?': type('string | null').describe('The name of the team.'),
            '+': 'reject',
          }),
        )
          .or('null')
          .describe('The team the person is currently in.'),
        'timezone?': type('string | null').describe(
          'The time zone related to the resource. The value is a string containing a standard time zone identifier, e.g. Europe/London.',
        ),
        'title?': TitleSchema,
        'updated_at?': UpdatedAtSchema,
        'updated_by?': UpdatedBySchema,
        'works_remote?': type('boolean | null').describe(
          'Indicates if the employee works from a remote location.',
        ),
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
      type({
        employee_id: type('string'),
        'raw?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'fields?': type('string | null'),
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
      type({
        job_id: type('string'),
        employee_id: type('string'),
        'raw?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'fields?': type('string | null'),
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
      type({
        'raw?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'filter?': PayrollsFilterSchema,
        'fields?': type('string | null'),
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
      type({
        employee_id: type('string'),
        'raw?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'filter?': PayrollsFilterSchema,
        'fields?': type('string | null'),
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
      type({
        payroll_id: type('string'),
        employee_id: type('string'),
        'raw?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'fields?': type('string | null'),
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
      type({
        payroll_id: type('string'),
        'raw?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'fields?': type('string | null'),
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
      type({
        employee_id: type('string'),
        'raw?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'fields?': type('string | null'),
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
        'filter?': TimeOffRequestsFilterSchema,
        'fields?': type('string | null'),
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
      type({
        'raw?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'amount?': type('number').describe('The amount of time off requested.'),
        'approval_date?': type('string')
          .and(/^\d{4}-\d{2}-\d{2}$/)
          .describe('The date the request was approved'),
        'created_at?': CreatedAtSchema,
        'created_by?': CreatedBySchema,
        'description?': type('string').describe('Description of the time off request.'),
        'employee_id?': type('string').describe('ID of the employee'),
        'end_date?': type('string')
          .and(/^\d{4}-\d{2}-\d{2}$/)
          .describe('The end date of the time off request.'),
        'id?': IdSchema,
        'notes?': type({ 'employee?': 'string', 'manager?': 'string' }),
        'policy_id?': type('string').describe('ID of the policy'),
        'request_date?': type('string')
          .and(/^\d{4}-\d{2}-\d{2}$/)
          .describe('The date the request was made.'),
        'request_type?': type(
          "'vacation' | 'sick' | 'personal' | 'jury_duty' | 'volunteer' | 'bereavement' | 'other'",
        ).describe('The type of request'),
        'start_date?': type('string')
          .and(/^\d{4}-\d{2}-\d{2}$/)
          .describe('The start date of the time off request.'),
        'status?': type(
          "'requested' | 'approved' | 'declined' | 'cancelled' | 'deleted' | 'other'",
        ).describe('The status of the time off request.'),
        'units?': type("'days' | 'hours' | 'other'").describe(
          'The unit of time off requested. Possible values include: `hours`, `days`, or `other`.',
        ),
        'updated_at?': UpdatedAtSchema,
        'updated_by?': UpdatedBySchema,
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
      type({
        id: type('string'),
        'raw?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'fields?': type('string | null'),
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
    .input(
      type({
        id: type('string'),
        'raw?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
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
      type({
        id: type('string'),
        'raw?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'amount?': type('number').describe('The amount of time off requested.'),
        'approval_date?': type('string')
          .and(/^\d{4}-\d{2}-\d{2}$/)
          .describe('The date the request was approved'),
        'created_at?': CreatedAtSchema,
        'created_by?': CreatedBySchema,
        'description?': type('string').describe('Description of the time off request.'),
        'employee_id?': type('string').describe('ID of the employee'),
        'end_date?': type('string')
          .and(/^\d{4}-\d{2}-\d{2}$/)
          .describe('The end date of the time off request.'),
        'notes?': type({ 'employee?': 'string', 'manager?': 'string' }),
        'policy_id?': type('string').describe('ID of the policy'),
        'request_date?': type('string')
          .and(/^\d{4}-\d{2}-\d{2}$/)
          .describe('The date the request was made.'),
        'request_type?': type(
          "'vacation' | 'sick' | 'personal' | 'jury_duty' | 'volunteer' | 'bereavement' | 'other'",
        ).describe('The type of request'),
        'start_date?': type('string')
          .and(/^\d{4}-\d{2}-\d{2}$/)
          .describe('The start date of the time off request.'),
        'status?': type(
          "'requested' | 'approved' | 'declined' | 'cancelled' | 'deleted' | 'other'",
        ).describe('The status of the time off request.'),
        'units?': type("'days' | 'hours' | 'other'").describe(
          'The unit of time off requested. Possible values include: `hours`, `days`, or `other`.',
        ),
        'updated_at?': UpdatedAtSchema,
        'updated_by?': UpdatedBySchema,
      }),
    )
    .output(UpdateTimeOffRequestResponseSchema),
}
