import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  AbsencePeriodResponseSchema,
  AbsencePeriodsResponseSchema,
  AttendancePeriodsResponseSchema,
  CreateTimeOffPeriodRequestSchema,
  CreateTimeOffPeriodResponseSchema,
  EmployeeResponseSchema,
  EmployeesResponseSchema,
  NewAttendancePeriodRequestSchema,
  NewAttendancePeriodResponseSchema,
  ResponseSchema,
  TimeOffTypeResourceSchema,
} from '../components'

export const getCompanyAttendances = os
  .route({
    method: 'GET',
    path: '/company/attendances',
    description:
      'This endpoint is responsible for fetching attendance data for the company employees. It is possible to paginate results, filter by period, the date and/or time it was updated, and/or specific employees. The result will contain a list of attendance periods, structured as defined here.',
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
      employees: v.optional(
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
  .output(AttendancePeriodsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCompanyAttendances = os
  .route({
    method: 'POST',
    path: '/company/attendances',
    description:
      'This endpoint is responsible for adding attendance data for the company employees. It is possible to add attendances for one or many employees at the same time. The payload sent on the request should be a list of attendance periods, in the form of an array containing attendance period objects.',
    successDescription: 'The attendance periods were created successfully',
  })
  .input(NewAttendancePeriodRequestSchema)
  .output(NewAttendancePeriodResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteCompanyAttendancesId = os
  .route({
    method: 'DELETE',
    path: '/company/attendances/{id}',
    description:
      'This endpoint is responsible for deleting attendance data for the company employees.',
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
  .output(ResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchCompanyAttendancesId = os
  .route({
    method: 'PATCH',
    path: '/company/attendances/{id}',
    description:
      'This endpoint is responsible for updating attendance data for the company employees. Attributes are not required and if not specified, the current value will be used. It is not possible to change the employee id.',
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
      break: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('Break in minutes'),
        ),
      ),
      comment: v.optional(v.pipe(v.string(), v.description('Optional comment'))),
      date: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          v.description('Attendance date as YYYY-MM-DD'),
        ),
      ),
      end_time: v.optional(
        v.pipe(v.pipe(v.string(), v.regex(/^\d\d:\d\d$/)), v.description('End time as HH:MM')),
      ),
      start_time: v.optional(
        v.pipe(v.pipe(v.string(), v.regex(/^\d\d:\d\d$/)), v.description('Start time as HH:MM')),
      ),
    }),
  )
  .output(ResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCompanyEmployees = os
  .route({ method: 'GET', path: '/company/employees', description: 'List Employees' })
  .output(EmployeesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCompanyEmployees = os
  .route({
    method: 'POST',
    path: '/company/employees',
    summary: 'Create an employee',
    description:
      'Creates new employee. Status of the employee will be set to `active` if `hire_date` provided is in past. Otherwise status will be set to `onboarding`. This endpoint will respond with `id` of created employee in case of success.\n',
    successDescription: 'Successful creation of a employee',
  })
  .output(ResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCompanyEmployeesEmployeeId = os
  .route({
    method: 'GET',
    path: '/company/employees/{employee_id}',
    description: 'Show employee by ID',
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

export const getCompanyEmployeesEmployeeIdProfilePictureWidth = os
  .route({
    method: 'GET',
    path: '/company/employees/{employee_id}/profile-picture/{width}',
    description: 'Show employee profile picture',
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

export const getCompanyTimeOffTypes = os
  .route({
    method: 'GET',
    path: '/company/time-off-types',
    description:
      "Provides a list of available time-off types, for example 'Paid vacation', 'Parental leave' or 'Home office'",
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
  .output(v.partial(v.object({ data: v.array(TimeOffTypeResourceSchema), success: v.boolean() })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCompanyTimeOffs = os
  .route({
    method: 'GET',
    path: '/company/time-offs',
    description:
      'This endpoint is responsible for fetching absence data for the company employees. It is possible to paginate results, filter by period and/or specific employees. The result will contain a list of absence periods, structured as defined here.',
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
      updated_from: v.optional(v.string()),
      updated_to: v.optional(v.string()),
      employees: v.optional(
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
    description: 'This endpoint is responsible for adding absence data for the company employees.',
    successStatus: 201,
    successDescription: 'The absence period was created successfully',
  })
  .input(CreateTimeOffPeriodRequestSchema)
  .output(v.partial(v.object({ data: CreateTimeOffPeriodResponseSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCompanyTimeOffsId = os
  .route({ method: 'GET', path: '/company/time-offs/{id}', description: 'Absence Period' })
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
    description:
      'This endpoint is responsible for deleting absence period data for the company employees.',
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
  .output(ResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
