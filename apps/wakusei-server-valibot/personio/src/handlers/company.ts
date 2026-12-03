import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  AbsencePeriodResponseSchema,
  AbsencePeriodsResponseSchema,
  AttendanceCreateRequestSchema,
  AttendancePeriodsResponseSchema,
  DeletedAbsenceResponseSchema,
  DeletedAttendanceResponseSchema,
  DocumentCategoriesResponseSchema,
  DocumentUploadSuccessResponseSchema,
  EmployeeAbsenceBalanceSchema,
  EmployeeCreatedResponseSchema,
  EmployeeResponseSchema,
  EmployeeUpdatedResponseSchema,
  EmployeesResponseSchema,
  HourlyAbsencePeriodResponseSchema,
  HourlyAbsencePeriodsResponseSchema,
  NewAttendancePeriodResponseSchema,
  ProjectSchema,
  PublicListColumnsResponseSchema,
  PublicListReportsResponseSchema,
  PublicReportResponseSchema,
  TimeOffTypeResourceSchema,
  UpdatedAttendanceResponseSchema,
} from '../components'

export const getCompanyEmployees = os
  .route({
    method: 'GET',
    path: '/company/employees',
    tags: ['Employees'],
    summary: 'List Employees',
    description: 'List Company Employees',
  })
  .input(
    v.object({
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
            ),
            '10',
          ),
          v.metadata({ examples: [10], default: 10 }),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
            ),
            '0',
          ),
          v.metadata({ examples: [0], default: 0 }),
        ),
      ),
      email: v.optional(v.string()),
      'attributes[]': v.optional(
        v.pipe(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          v.metadata({ examples: [['first_name', 'last_name']] }),
        ),
      ),
      updated_since: v.optional(
        v.pipe(v.string(), v.metadata({ examples: ['2022-12-24T08:15:30'] })),
      ),
    }),
  )
  .output(EmployeesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCompanyEmployees = os
  .route({
    method: 'POST',
    path: '/company/employees',
    tags: ['Employees'],
    summary: 'Create an Employee',
    description:
      "Creates a new employee. If the employee's status is not provided, it will be set based on the `hire_date` value - if it is in the past, status will be `active`, otherwise `onboarding`. This endpoint responds with the `id` of the created employee in case of success.\n",
    successDescription: 'Successful creation of a employee',
  })
  .input(
    v.partial(
      v.object({
        employee: v.object({
          email: v.pipe(
            v.string(),
            v.description(
              'The e-mail field is required for the employee creation. Updating of this field is not currently supported.',
            ),
            v.metadata({ examples: ['john.dou@demo.com'] }),
          ),
          first_name: v.pipe(v.string(), v.metadata({ examples: ['John'] })),
          last_name: v.pipe(v.string(), v.metadata({ examples: ['Dou'] })),
          preferred_name: v.optional(v.pipe(v.string(), v.metadata({ examples: ['John Dou'] }))),
          gender: v.optional(v.pipe(v.string(), v.metadata({ examples: ['male'] }))),
          position: v.optional(v.pipe(v.string(), v.metadata({ examples: ['developer'] }))),
          subcompany: v.optional(
            v.pipe(
              v.string(),
              v.description(
                'The subcompany employee belongs to. Should be predefined in Personio. Otherwise will be ignored with showing meta error in the response.',
              ),
              v.metadata({ examples: ['ACME'] }),
            ),
          ),
          department: v.optional(
            v.pipe(
              v.string(),
              v.description(
                'The department employee belongs to. Should be predefined in Personio. Otherwise will be ignored with showing meta error in the response.',
              ),
              v.metadata({ examples: ['IT'] }),
            ),
          ),
          office: v.optional(
            v.pipe(
              v.string(),
              v.description(
                'The workplace employee belongs to. Should be predefined in Personio. Otherwise will be ignored with showing meta error in the response.',
              ),
              v.metadata({ examples: ['Madrid'] }),
            ),
          ),
          hire_date: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                ),
                v.regex(/^\d{4}-\d{2}-\d{2}$/),
              ),
              v.description(
                'Employee hire date. Format: "yyyy-mm-dd". If `status` is not provided, it will be set to `active` if the hire date is in the past, or to `onboarding` if it\'s in the future.',
              ),
              v.metadata({ examples: ['2020-01-31'] }),
            ),
          ),
          weekly_working_hours: v.optional(v.pipe(v.number(), v.metadata({ examples: [40] }))),
          status: v.optional(
            v.pipe(
              v.string(),
              v.description(
                'Status of the employee. Overrides the status determined based on the value of `hire_date`.',
              ),
              v.metadata({ examples: ['active'] }),
            ),
          ),
          supervisor_id: v.optional(
            v.pipe(
              v.number(),
              v.description(
                'Employee ID of the Supervisor to be assigned. It needs to belong to a current existing employee, otherwise an error will be returned. If not present, no supervisor will be assigned.',
              ),
              v.metadata({ examples: [5] }),
            ),
          ),
          custom_attributes: v.optional(
            v.partial(
              v.object({
                'dynamic_{{ field uid }}': v.pipe(
                  v.string(),
                  v.description('Dynamic field, represented by unique id.'),
                  v.metadata({ examples: ['German'] }),
                ),
              }),
            ),
          ),
        }),
      }),
    ),
  )
  .output(EmployeeCreatedResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCompanyEmployeesEmployeeId = os
  .route({
    method: 'GET',
    path: '/company/employees/{employee_id}',
    tags: ['Employees'],
    summary: 'Get Employee by ID',
    description: 'Get Employee by ID',
  })
  .input(
    v.object({
      employee_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .output(EmployeeResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchCompanyEmployeesEmployeeId = os
  .route({
    method: 'PATCH',
    path: '/company/employees/{employee_id}',
    tags: ['Employees'],
    summary: 'Update Employee by ID',
    description:
      "Updates an existing employee. Note: Only the fields that are listed in the body example are updatable. Attributes that are not part of the sample request body but are present inside the request are ignored. It's not possible to update the Email field.\n",
    successDescription: 'Employee is updated',
  })
  .input(
    v.object({
      employee_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      employee: v.optional(
        v.partial(
          v.object({
            first_name: v.pipe(v.string(), v.metadata({ examples: ['John'] })),
            last_name: v.pipe(v.string(), v.metadata({ examples: ['Dou'] })),
            preferred_name: v.pipe(v.string(), v.metadata({ examples: ['John Dou'] })),
            gender: v.pipe(v.string(), v.metadata({ examples: ['male'] })),
            position: v.pipe(v.string(), v.metadata({ examples: ['developer'] })),
            subcompany: v.pipe(
              v.string(),
              v.description(
                'The subcompany employee belongs to. Should be predefined in Personio. Otherwise will be ignored with showing meta error in the response.',
              ),
              v.metadata({ examples: ['ACME'] }),
            ),
            department: v.pipe(
              v.string(),
              v.description(
                'The department employee belongs to. Should be predefined in Personio. Otherwise will be ignored with showing meta error in the response.',
              ),
              v.metadata({ examples: ['IT'] }),
            ),
            office: v.pipe(
              v.string(),
              v.description(
                'The workplace employee belongs to. Should be predefined in Personio. Otherwise will be ignored with showing meta error in the response.',
              ),
              v.metadata({ examples: ['Madrid'] }),
            ),
            hire_date: v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                ),
                v.regex(/^\d{4}-\d{2}-\d{2}$/),
              ),
              v.description(
                'Employee hire date. Format: "yyyy-mm-dd". Update of the `hire_date` will not update employee status on its own (for that you\'ll need to update the `status` field)',
              ),
              v.metadata({ examples: ['2020-01-31'] }),
            ),
            weekly_working_hours: v.pipe(v.number(), v.metadata({ examples: [40] })),
            status: v.pipe(
              v.string(),
              v.description('Status of the employee.'),
              v.metadata({ examples: ['active'] }),
            ),
            supervisor_id: v.pipe(
              v.number(),
              v.description(
                "Employee ID of the Supervisor to be assigned. It needs to belong to a current existing employee and not the same as the one of the employee being updated, otherwise an error will be returned. If sent as null, will unset the employee's supervisor.",
              ),
              v.metadata({ examples: [5] }),
            ),
            custom_attributes: v.partial(
              v.object({
                'dynamic_{{ field uid }}': v.pipe(
                  v.string(),
                  v.description('Dynamic field, represented by unique id.'),
                  v.metadata({ examples: ['German'] }),
                ),
              }),
            ),
          }),
        ),
      ),
    }),
  )
  .output(EmployeeUpdatedResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCompanyEmployeesEmployeeIdAbsencesBalance = os
  .route({
    method: 'GET',
    path: '/company/employees/{employee_id}/absences/balance',
    tags: ['Employees'],
    summary: 'Get Absence Balance for Employee',
    description: 'Retrieve the absence balance for a specific employee',
  })
  .input(
    v.object({
      employee_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .output(EmployeeAbsenceBalanceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCompanyEmployeesCustomAttributes = os
  .route({
    method: 'GET',
    path: '/company/employees/custom-attributes',
    tags: ['Employees'],
    summary: 'List Allowed Custom Attributes',
    description: 'This endpoint is an alias for `/company/employees/attributes`.',
    successDescription: 'Please refer to `/company/employees/attributes`',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCompanyEmployeesAttributes = os
  .route({
    method: 'GET',
    path: '/company/employees/attributes',
    tags: ['Employees'],
    summary: 'List Allowed Attributes',
    description:
      'Lists all the allowed atrributes per API credentials including custom (dynamic) attributes.',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCompanyEmployeesEmployeeIdProfilePictureWidth = os
  .route({
    method: 'GET',
    path: '/company/employees/{employee_id}/profile-picture/{width}',
    tags: ['Employees'],
    summary: 'Get Employee Profile Picture',
    description:
      "Show employee's profile picture. If profile picture is missing, the 404 error will be thrown. The `Profile Picture` attribute has to be whitelisted.",
  })
  .input(
    v.object({
      employee_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      width: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCompanyAttendances = os
  .route({
    method: 'GET',
    path: '/company/attendances',
    tags: ['Attendances'],
    summary: 'List Attendances (deprecated)',
    description:
      'This endpoint is deprecated, please use v2. Fetch attendance data for the company employees. The result can be `paginated` and `filtered` by period, the date and/or time they were updated, and/or specific employee/employees. The result contains a list of attendances.',
    deprecated: true,
    successDescription: 'The Attendance periods matching the provided filters',
  })
  .input(
    v.object({
      start_date: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      end_date: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      updated_from: v.optional(v.string()),
      updated_to: v.optional(v.string()),
      includePending: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      'employees[]': v.optional(
        v.pipe(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
            ),
          ),
          v.metadata({ examples: ['?employees[]=1&employees[]=2'] }),
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
            ),
            '200',
          ),
          v.metadata({ default: 200 }),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
      ),
    }),
  )
  .output(AttendancePeriodsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCompanyAttendances = os
  .route({
    method: 'POST',
    path: '/company/attendances',
    tags: ['Attendances'],
    summary: 'Create an Attendance (deprecated)',
    description:
      'This endpoint is deprecated, please use v2. The endpoint is responsible for adding attendance data for the company employees. It is possible to add attendances for one or many employees at the same time. The payload sent on the request should be a list of attendance periods, in the form of an array containing attendance period objects.',
    deprecated: true,
    successDescription: 'The attendance periods are successfully created',
  })
  .input(AttendanceCreateRequestSchema)
  .output(NewAttendancePeriodResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteCompanyAttendancesId = os
  .route({
    method: 'DELETE',
    path: '/company/attendances/{id}',
    tags: ['Attendances'],
    summary: 'Delete Attendance by ID (deprecated)',
    description:
      'This endpoint is deprecated, please use v2. It deletes attendance data for the company employees.',
    deprecated: true,
    successDescription: 'Success response',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      skip_approval: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      ),
    }),
  )
  .output(DeletedAttendanceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchCompanyAttendancesId = os
  .route({
    method: 'PATCH',
    path: '/company/attendances/{id}',
    tags: ['Attendances'],
    summary: 'Update Attendance by ID (deprecated)',
    description:
      'This endpoint is deprecated, please use v2. It is responsible for updating attendance data for the company employees. Attributes are not required and if not specified, the current value will be used. It is not possible to change the employee id.',
    deprecated: true,
    successDescription: 'Success response',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      date: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      start_time: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/^\d\d:\d\d$/)),
          v.description('Format: hh:mm'),
          v.metadata({ examples: ['08:00'] }),
        ),
      ),
      end_time: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.string(), v.regex(/^\d\d:\d\d$/))),
          v.description('Format: hh:mm'),
          v.metadata({ examples: ['17:00'] }),
        ),
      ),
      break: v.optional(
        v.pipe(v.pipe(v.number(), v.integer(), v.minValue(0)), v.metadata({ examples: [60] })),
      ),
      comment: v.optional(
        v.pipe(v.nullable(v.string()), v.metadata({ examples: ['I was productive as hell'] })),
      ),
      project_id: v.optional(
        v.pipe(v.nullable(v.pipe(v.number(), v.integer())), v.metadata({ examples: [5] })),
      ),
      skip_approval: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'Optional, default value is true. If set to false, the approval status of the attendance period will be "pending" if an approval rule is set for the attendances type. The respective approval flow will be triggered.',
          ),
        ),
      ),
    }),
  )
  .output(UpdatedAttendanceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCompanyAttendancesProjects = os
  .route({
    method: 'GET',
    path: '/company/attendances/projects',
    tags: ['Projects'],
    summary: 'List Projects (deprecated)',
    description:
      'This endpoint is deprecated, please use v2. Provides a list of all company projects.',
    deprecated: true,
    successDescription: 'List of projects returned',
  })
  .output(v.partial(v.object({ success: v.boolean(), data: v.array(ProjectSchema) })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCompanyAttendancesProjects = os
  .route({
    method: 'POST',
    path: '/company/attendances/projects',
    tags: ['Projects'],
    summary: 'Create a Project (deprecated)',
    description:
      'This endpoint is deprecated, please use v2. Creates a project into the company account',
    deprecated: true,
    successDescription: 'Project created successfully',
  })
  .input(
    v.object({
      name: v.pipe(v.string(), v.metadata({ examples: ['A project name'] })),
      active: v.pipe(v.optional(v.boolean(), false), v.metadata({ examples: [true] })),
    }),
  )
  .output(v.partial(v.object({ success: v.boolean(), data: ProjectSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteCompanyAttendancesProjectsId = os
  .route({
    method: 'DELETE',
    path: '/company/attendances/projects/{id}',
    tags: ['Projects'],
    summary: 'Delete Project by ID (deprecated)',
    description:
      'This endpoint is deprecated, please use v2. Deletes a project from the company account',
    deprecated: true,
    successStatus: 204,
    successDescription: 'Project was successfully deleted',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchCompanyAttendancesProjectsId = os
  .route({
    method: 'PATCH',
    path: '/company/attendances/projects/{id}',
    tags: ['Projects'],
    summary: 'Update Project by ID (deprecated)',
    description:
      'This endpoint is deprecated, please use v2. Updates a project with the given data.',
    deprecated: true,
    successDescription: 'Project updated successfully',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      name: v.optional(v.pipe(v.string(), v.metadata({ examples: ['A project name'] }))),
      active: v.optional(
        v.pipe(
          v.boolean(),
          v.description('Marks the availability of the project'),
          v.metadata({ examples: [true] }),
        ),
      ),
    }),
  )
  .output(v.partial(v.object({ success: v.boolean(), data: ProjectSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCompanyTimeOffTypes = os
  .route({
    method: 'GET',
    path: '/company/time-off-types',
    tags: ['Absences'],
    summary: 'List Time-Off Types',
    description:
      "Provides a list of absence types for absences **time unit** set to either **days** or **hours**. For example 'Paid vacation', 'Parental leave' or 'Home office'.",
  })
  .input(
    v.object({
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
            ),
            '200',
          ),
          v.metadata({ default: 200 }),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
      ),
    }),
  )
  .output(v.partial(v.object({ success: v.boolean(), data: v.array(TimeOffTypeResourceSchema) })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCompanyTimeOffs = os
  .route({
    method: 'GET',
    path: '/company/time-offs',
    tags: ['Absences'],
    summary: 'List Time-Offs',
    description:
      'Fetches absence periods for absences with **time unit** set to **days**. The result can be `paginated` and `filtered` by period and/or specific employee/employees. The result contains a list of absence periods.',
  })
  .input(
    v.object({
      start_date: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      end_date: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      updated_from: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      updated_to: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      'employees[]': v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
          ),
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
            ),
            '200',
          ),
          v.metadata({ default: 200 }),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
      ),
    }),
  )
  .output(AbsencePeriodsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCompanyTimeOffs = os
  .route({
    method: 'POST',
    path: '/company/time-offs',
    tags: ['Absences'],
    summary: 'Create a Time-Off',
    description: 'Adds absence data for absence types with **time unit** set to **days**.',
    successDescription: 'The absence period is successfully created',
  })
  .output(v.partial(v.object({ data: AbsencePeriodResponseSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCompanyTimeOffsId = os
  .route({
    method: 'GET',
    path: '/company/time-offs/{id}',
    tags: ['Absences'],
    summary: 'Get Time-Off by ID',
    description: 'Gets an absence period for absences with **time unit** set to **days**.',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .output(AbsencePeriodResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteCompanyTimeOffsId = os
  .route({
    method: 'DELETE',
    path: '/company/time-offs/{id}',
    tags: ['Absences'],
    summary: 'Delete Time-Off by ID',
    description:
      'Deletes absence period data for absence types with **time unit** set to **days**.',
    successDescription: 'Success response',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .output(DeletedAbsenceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCompanyAbsencePeriods = os
  .route({
    method: 'GET',
    path: '/company/absence-periods',
    tags: ['Absences'],
    summary: 'List Absence Periods',
    description:
      'Fetches absence periods for absences with **time unit** set to **hours**. The result can be `paginated` and `filtered` by period and/or specific employee/employees. The result contains a list of hourly absence periods.',
  })
  .input(
    v.object({
      start_date: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      end_date: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      updated_from: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      updated_to: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      'employees[]': v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
          ),
        ),
      ),
      'absence_types[]': v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      'absence_periods[]': v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
            ),
            '200',
          ),
          v.metadata({ default: 200 }),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
      ),
    }),
  )
  .output(HourlyAbsencePeriodsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCompanyAbsencePeriods = os
  .route({
    method: 'POST',
    path: '/company/absence-periods',
    tags: ['Absences'],
    summary: 'Create an Absence Period',
    description:
      'Adds absence data for absence types with **time unit** set to **hours**. Note that creating periods for absence types with certificate requirement enabled is not supported!',
    successStatus: 201,
    successDescription: 'The absence period was successfully created',
  })
  .output(v.partial(v.object({ data: HourlyAbsencePeriodResponseSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteCompanyAbsencePeriodsId = os
  .route({
    method: 'DELETE',
    path: '/company/absence-periods/{id}',
    tags: ['Absences'],
    summary: 'Delete Absence Period by ID',
    description:
      'Deletes absence period data for absence types with **time unit** set to **hours**.',
    successDescription: 'Success response',
  })
  .input(
    v.object({
      id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.metadata({ examples: ['61fe126b-a7b3-449a-b5ee-3865a6fcc546'] }),
      ),
    }),
  )
  .output(DeletedAbsenceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCompanyDocumentCategories = os
  .route({
    method: 'GET',
    path: '/company/document-categories',
    tags: ['Documents'],
    summary: 'List Document Categories',
    description:
      'This endpoint is responsible for fetching all document categories of the company. The result contains a list of document categories.',
  })
  .output(DocumentCategoriesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCompanyDocuments = os
  .route({
    method: 'POST',
    path: '/company/documents',
    tags: ['Documents'],
    summary: 'Upload Document',
    description:
      'This endpoint is responsible for uploading documents for the company employees.\nThe Documents endpoint has a rate limit of 60 requests per minute.\n',
    successStatus: 201,
    successDescription: 'The document was successfully uploaded to the employees profile',
  })
  .output(DocumentUploadSuccessResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCompanyCustomReportsReports = os
  .route({
    method: 'GET',
    path: '/company/custom-reports/reports',
    tags: ['Custom Reports'],
    summary: 'List Custom Reports',
    description:
      '> 🚧 This endpoint will be deprecated, please use [v2](https://developer.personio.de/reference/listcompanyreports). See the [deprecation announcement](https://developer.personio.de/changelog/deprecation-of-custom-reports-api-v1) for the timeline.\n\nThis endpoint provides you with metadata about existing custom reports in your Personio account, such as report name, report type, report date / timeframe.\n',
    successDescription: 'Ok',
  })
  .input(
    v.object({
      report_ids: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      status: v.optional(v.string()),
    }),
  )
  .output(PublicListReportsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCompanyCustomReportsReportsReportId = os
  .route({
    method: 'GET',
    path: '/company/custom-reports/reports/{report_id}',
    tags: ['Custom Reports'],
    summary: 'Get Custom Report by ID',
    description:
      '> 🚧 This endpoint will be deprecated, please use [v2](https://developer.personio.de/reference/getreport). See the [deprecation announcement](https://developer.personio.de/changelog/deprecation-of-custom-reports-api-v1) for the timeline.\n\nThis endpoint provides you with the data of an existing Custom Report.\n',
    successDescription: 'Ok',
  })
  .input(
    v.object({
      report_id: v.string(),
      locale: v.optional(v.string()),
      page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
    }),
  )
  .output(PublicReportResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCompanyCustomReportsColumns = os
  .route({
    method: 'GET',
    path: '/company/custom-reports/columns',
    tags: ['Custom Reports'],
    summary: 'List Custom Report Column Labels',
    description:
      '> 🚧 This endpoint will be deprecated, please use [v2](https://developer.personio.de/reference/listreportsattributes). See the [deprecation announcement](https://developer.personio.de/changelog/deprecation-of-custom-reports-api-v1) for the timeline.\n\nThis endpoint provides human-readable labels for report table columns. It is particularly important if you get a report with custom attributes or absence data to match the column IDs to the translation.\n',
    successDescription: 'Ok',
  })
  .input(
    v.object({
      columns: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      locale: v.optional(v.string()),
      report_id: v.optional(v.string()),
    }),
  )
  .output(PublicListColumnsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
