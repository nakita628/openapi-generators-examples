import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1),
        )
        .default(10)
        .meta({ examples: [10] })
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        )
        .default(0)
        .meta({ examples: [0] })
        .exactOptional(),
      email: z.string().exactOptional(),
      'attributes[]': z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .meta({ examples: [['first_name', 'last_name']] })
        .exactOptional(),
      updated_since: z
        .string()
        .meta({ examples: ['2022-12-24T08:15:30'] })
        .exactOptional(),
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
    z.object({
      employee: z
        .object({
          email: z
            .string()
            .meta({
              description:
                'The e-mail field is required for the employee creation. Updating of this field is not currently supported.',
              examples: ['john.dou@demo.com'],
            }),
          first_name: z.string().meta({ examples: ['John'] }),
          last_name: z.string().meta({ examples: ['Dou'] }),
          preferred_name: z
            .string()
            .meta({ examples: ['John Dou'] })
            .exactOptional(),
          gender: z
            .string()
            .meta({ examples: ['male'] })
            .exactOptional(),
          position: z
            .string()
            .meta({ examples: ['developer'] })
            .exactOptional(),
          subcompany: z
            .string()
            .meta({
              description:
                'The subcompany employee belongs to. Should be predefined in Personio. Otherwise will be ignored with showing meta error in the response.',
              examples: ['ACME'],
            })
            .exactOptional(),
          department: z
            .string()
            .meta({
              description:
                'The department employee belongs to. Should be predefined in Personio. Otherwise will be ignored with showing meta error in the response.',
              examples: ['IT'],
            })
            .exactOptional(),
          office: z
            .string()
            .meta({
              description:
                'The workplace employee belongs to. Should be predefined in Personio. Otherwise will be ignored with showing meta error in the response.',
              examples: ['Madrid'],
            })
            .exactOptional(),
          hire_date: z.iso
            .date()
            .regex(/^\d{4}-\d{2}-\d{2}$/)
            .meta({
              description:
                'Employee hire date. Format: "yyyy-mm-dd". If `status` is not provided, it will be set to `active` if the hire date is in the past, or to `onboarding` if it\'s in the future.',
              examples: ['2020-01-31'],
            })
            .exactOptional(),
          weekly_working_hours: z
            .number()
            .meta({ examples: [40] })
            .exactOptional(),
          status: z
            .string()
            .meta({
              description:
                'Status of the employee. Overrides the status determined based on the value of `hire_date`.',
              examples: ['active'],
            })
            .exactOptional(),
          supervisor_id: z
            .number()
            .meta({
              description:
                'Employee ID of the Supervisor to be assigned. It needs to belong to a current existing employee, otherwise an error will be returned. If not present, no supervisor will be assigned.',
              examples: [5],
            })
            .exactOptional(),
          custom_attributes: z
            .object({
              'dynamic_{{ field uid }}': z
                .string()
                .meta({
                  description: 'Dynamic field, represented by unique id.',
                  examples: ['German'],
                })
                .exactOptional(),
            })
            .exactOptional(),
        })
        .exactOptional(),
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
    z.object({
      employee_id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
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
    z.object({
      employee_id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
      employee: z
        .object({
          first_name: z
            .string()
            .meta({ examples: ['John'] })
            .exactOptional(),
          last_name: z
            .string()
            .meta({ examples: ['Dou'] })
            .exactOptional(),
          preferred_name: z
            .string()
            .meta({ examples: ['John Dou'] })
            .exactOptional(),
          gender: z
            .string()
            .meta({ examples: ['male'] })
            .exactOptional(),
          position: z
            .string()
            .meta({ examples: ['developer'] })
            .exactOptional(),
          subcompany: z
            .string()
            .meta({
              description:
                'The subcompany employee belongs to. Should be predefined in Personio. Otherwise will be ignored with showing meta error in the response.',
              examples: ['ACME'],
            })
            .exactOptional(),
          department: z
            .string()
            .meta({
              description:
                'The department employee belongs to. Should be predefined in Personio. Otherwise will be ignored with showing meta error in the response.',
              examples: ['IT'],
            })
            .exactOptional(),
          office: z
            .string()
            .meta({
              description:
                'The workplace employee belongs to. Should be predefined in Personio. Otherwise will be ignored with showing meta error in the response.',
              examples: ['Madrid'],
            })
            .exactOptional(),
          hire_date: z.iso
            .date()
            .regex(/^\d{4}-\d{2}-\d{2}$/)
            .meta({
              description:
                'Employee hire date. Format: "yyyy-mm-dd". Update of the `hire_date` will not update employee status on its own (for that you\'ll need to update the `status` field)',
              examples: ['2020-01-31'],
            })
            .exactOptional(),
          weekly_working_hours: z
            .number()
            .meta({ examples: [40] })
            .exactOptional(),
          status: z
            .string()
            .meta({ description: 'Status of the employee.', examples: ['active'] })
            .exactOptional(),
          supervisor_id: z
            .number()
            .meta({
              description:
                "Employee ID of the Supervisor to be assigned. It needs to belong to a current existing employee and not the same as the one of the employee being updated, otherwise an error will be returned. If sent as null, will unset the employee's supervisor.",
              examples: [5],
            })
            .exactOptional(),
          custom_attributes: z
            .object({
              'dynamic_{{ field uid }}': z
                .string()
                .meta({
                  description: 'Dynamic field, represented by unique id.',
                  examples: ['German'],
                })
                .exactOptional(),
            })
            .exactOptional(),
        })
        .exactOptional(),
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
    z.object({
      employee_id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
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
    z.object({
      employee_id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
      width: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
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
    z.object({
      start_date: z.iso.date(),
      end_date: z.iso.date(),
      updated_from: z.string().exactOptional(),
      updated_to: z.string().exactOptional(),
      includePending: z.stringbool().exactOptional(),
      'employees[]': z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int(),
            ),
          ),
        )
        .meta({ examples: ['?employees[]=1&employees[]=2'] })
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1),
        )
        .default(200)
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        )
        .default(0)
        .exactOptional(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
      skip_approval: z.stringbool().default(true).exactOptional(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
      date: z.iso.date().exactOptional(),
      start_time: z
        .string()
        .regex(/^\d\d:\d\d$/)
        .meta({ description: 'Format: hh:mm', examples: ['08:00'] })
        .exactOptional(),
      end_time: z
        .string()
        .regex(/^\d\d:\d\d$/)
        .nullable()
        .meta({ description: 'Format: hh:mm', examples: ['17:00'] })
        .exactOptional(),
      break: z
        .int()
        .min(0)
        .meta({ examples: [60] })
        .exactOptional(),
      comment: z
        .string()
        .nullable()
        .meta({ examples: ['I was productive as hell'] })
        .exactOptional(),
      project_id: z
        .int()
        .nullable()
        .meta({ examples: [5] })
        .exactOptional(),
      skip_approval: z
        .boolean()
        .meta({
          description:
            'Optional, default value is true. If set to false, the approval status of the attendance period will be "pending" if an approval rule is set for the attendances type. The respective approval flow will be triggered.',
        })
        .exactOptional(),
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
  .output(
    z.object({
      success: z.boolean().exactOptional(),
      data: z.array(ProjectSchema).exactOptional(),
    }),
  )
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
    z.object({
      name: z.string().meta({ examples: ['A project name'] }),
      active: z
        .boolean()
        .default(false)
        .meta({ examples: [true] })
        .exactOptional(),
    }),
  )
  .output(z.object({ success: z.boolean().exactOptional(), data: ProjectSchema.exactOptional() }))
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
      name: z
        .string()
        .meta({ examples: ['A project name'] })
        .exactOptional(),
      active: z
        .boolean()
        .meta({ description: 'Marks the availability of the project', examples: [true] })
        .exactOptional(),
    }),
  )
  .output(z.object({ success: z.boolean().exactOptional(), data: ProjectSchema.exactOptional() }))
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
    z.object({
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1),
        )
        .default(200)
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        )
        .default(0)
        .exactOptional(),
    }),
  )
  .output(
    z.object({
      success: z.boolean().exactOptional(),
      data: z.array(TimeOffTypeResourceSchema).exactOptional(),
    }),
  )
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
    z.object({
      start_date: z.iso.date().exactOptional(),
      end_date: z.iso.date().exactOptional(),
      updated_from: z.iso.date().exactOptional(),
      updated_to: z.iso.date().exactOptional(),
      'employees[]': z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int(),
            ),
          ),
        )
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1),
        )
        .default(200)
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        )
        .default(0)
        .exactOptional(),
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
  .output(z.object({ data: AbsencePeriodResponseSchema.exactOptional() }))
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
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
    z.object({
      start_date: z.iso.date().exactOptional(),
      end_date: z.iso.date().exactOptional(),
      updated_from: z.iso.datetime({ offset: true }).exactOptional(),
      updated_to: z.iso.datetime({ offset: true }).exactOptional(),
      'employees[]': z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int(),
            ),
          ),
        )
        .exactOptional(),
      'absence_types[]': z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      'absence_periods[]': z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1),
        )
        .default(200)
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        )
        .default(0)
        .exactOptional(),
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
  .output(z.object({ data: HourlyAbsencePeriodResponseSchema.exactOptional() }))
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
  .input(z.object({ id: z.uuid().meta({ examples: ['61fe126b-a7b3-449a-b5ee-3865a6fcc546'] }) }))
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
    z.object({
      report_ids: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      status: z.string().exactOptional(),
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
    z.object({
      report_id: z.string(),
      locale: z.string().exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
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
    z.object({
      columns: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      locale: z.string().exactOptional(),
      report_id: z.string().exactOptional(),
    }),
  )
  .output(PublicListColumnsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
