import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'email?': type('string'),
      'attributes[]?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'updated_since?': type('string'),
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
    type({
      'employee?': type({
        email: type('string').describe(
          'The e-mail field is required for the employee creation. Updating of this field is not currently supported.',
        ),
        first_name: 'string',
        last_name: 'string',
        'preferred_name?': 'string',
        'gender?': 'string',
        'position?': 'string',
        'subcompany?': type('string').describe(
          'The subcompany employee belongs to. Should be predefined in Personio. Otherwise will be ignored with showing meta error in the response.',
        ),
        'department?': type('string').describe(
          'The department employee belongs to. Should be predefined in Personio. Otherwise will be ignored with showing meta error in the response.',
        ),
        'office?': type('string').describe(
          'The workplace employee belongs to. Should be predefined in Personio. Otherwise will be ignored with showing meta error in the response.',
        ),
        'hire_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        )
          .and(/^\d{4}-\d{2}-\d{2}$/)
          .describe(
            'Employee hire date. Format: "yyyy-mm-dd". If `status` is not provided, it will be set to `active` if the hire date is in the past, or to `onboarding` if it\'s in the future.',
          ),
        'weekly_working_hours?': 'number',
        'status?': type('string').describe(
          'Status of the employee. Overrides the status determined based on the value of `hire_date`.',
        ),
        'supervisor_id?': type('number').describe(
          'Employee ID of the Supervisor to be assigned. It needs to belong to a current existing employee, otherwise an error will be returned. If not present, no supervisor will be assigned.',
        ),
        'custom_attributes?': type({
          'dynamic_{{ field uid }}?': type('string').describe(
            'Dynamic field, represented by unique id.',
          ),
        }),
      }),
    }),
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
    type({
      employee_id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
    type({
      employee_id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'employee?': type({
        'first_name?': 'string',
        'last_name?': 'string',
        'preferred_name?': 'string',
        'gender?': 'string',
        'position?': 'string',
        'subcompany?': type('string').describe(
          'The subcompany employee belongs to. Should be predefined in Personio. Otherwise will be ignored with showing meta error in the response.',
        ),
        'department?': type('string').describe(
          'The department employee belongs to. Should be predefined in Personio. Otherwise will be ignored with showing meta error in the response.',
        ),
        'office?': type('string').describe(
          'The workplace employee belongs to. Should be predefined in Personio. Otherwise will be ignored with showing meta error in the response.',
        ),
        'hire_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        )
          .and(/^\d{4}-\d{2}-\d{2}$/)
          .describe(
            'Employee hire date. Format: "yyyy-mm-dd". Update of the `hire_date` will not update employee status on its own (for that you\'ll need to update the `status` field)',
          ),
        'weekly_working_hours?': 'number',
        'status?': type('string').describe('Status of the employee.'),
        'supervisor_id?': type('number').describe(
          "Employee ID of the Supervisor to be assigned. It needs to belong to a current existing employee and not the same as the one of the employee being updated, otherwise an error will be returned. If sent as null, will unset the employee's supervisor.",
        ),
        'custom_attributes?': type({
          'dynamic_{{ field uid }}?': type('string').describe(
            'Dynamic field, represented by unique id.',
          ),
        }),
      }),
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
    type({
      employee_id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
    type({
      employee_id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      width: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
    type({
      start_date: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      end_date: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'updated_from?': type('string'),
      'updated_to?': type('string'),
      'includePending?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'employees[]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
        ).array(),
      ),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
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
    type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'skip_approval?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
    type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'start_time?': type('string')
        .and(/^\d\d:\d\d$/)
        .describe('Format: hh:mm'),
      'end_time?': type(type('string').and(/^\d\d:\d\d$/))
        .or('null')
        .describe('Format: hh:mm'),
      'break?': type('number.integer >= 0'),
      'comment?': type('string | null'),
      'project_id?': type('number.integer | null'),
      'skip_approval?': type('boolean').describe(
        'Optional, default value is true. If set to false, the approval status of the attendance period will be "pending" if an approval rule is set for the attendances type. The respective approval flow will be triggered.',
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
  .output(type({ 'success?': 'boolean', 'data?': type(ProjectSchema).array() }))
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
  .input(type({ name: 'string', 'active?': 'boolean' }))
  .output(type({ 'success?': 'boolean', 'data?': ProjectSchema }))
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
    type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
    type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'name?': type('string'),
      'active?': type('boolean').describe('Marks the availability of the project'),
    }),
  )
  .output(type({ 'success?': 'boolean', 'data?': ProjectSchema }))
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
    type({
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
    }),
  )
  .output(type({ 'success?': 'boolean', 'data?': type(TimeOffTypeResourceSchema).array() }))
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
    type({
      'start_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'end_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'updated_from?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'updated_to?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'employees[]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
        ).array(),
      ),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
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
  .output(type({ 'data?': AbsencePeriodResponseSchema }))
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
    type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
    type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
    type({
      'start_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'end_date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'updated_from?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'updated_to?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'employees[]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
        ).array(),
      ),
      'absence_types[]?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'absence_periods[]?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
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
  .output(type({ 'data?': HourlyAbsencePeriodResponseSchema }))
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
  .input(type({ id: type('string.uuid') }))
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
    type({
      'report_ids?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'status?': type('string'),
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
    type({
      report_id: type('string'),
      'locale?': type('string'),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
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
    type({
      'columns?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'locale?': type('string'),
      'report_id?': type('string'),
    }),
  )
  .output(PublicListColumnsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
