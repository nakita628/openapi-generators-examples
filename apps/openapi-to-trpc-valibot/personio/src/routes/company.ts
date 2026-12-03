import { initTRPC, TRPCError } from '@trpc/server'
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

const t = initTRPC.create()

export const companyRouter = t.router({
  getCompanyEmployees: t.procedure
    .input(
      v.object({
        limit: v.pipe(
          v.optional(v.pipe(v.number(), v.integer(), v.minValue(1)), 10),
          v.metadata({ examples: [10] }),
        ),
        offset: v.pipe(
          v.optional(v.pipe(v.number(), v.integer(), v.minValue(0)), 0),
          v.metadata({ examples: [0] }),
        ),
        email: v.optional(v.string()),
        'attributes[]': v.optional(
          v.pipe(v.array(v.string()), v.metadata({ examples: [['first_name', 'last_name']] })),
        ),
        updated_since: v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['2022-12-24T08:15:30'] })),
        ),
      }),
    )
    .output(EmployeesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCompanyEmployees: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCompanyEmployeesEmployeeId: t.procedure
    .input(
      v.object({
        employee_id: v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    )
    .output(EmployeeResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchCompanyEmployeesEmployeeId: t.procedure
    .input(
      v.object({
        employee_id: v.pipe(
          v.number(),
          v.integer(),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCompanyEmployeesEmployeeIdAbsencesBalance: t.procedure
    .input(
      v.object({
        employee_id: v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    )
    .output(EmployeeAbsenceBalanceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCompanyEmployeesCustomAttributes: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getCompanyEmployeesAttributes: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getCompanyEmployeesEmployeeIdProfilePictureWidth: t.procedure
    .input(
      v.object({
        employee_id: v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        width: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCompanyAttendances: t.procedure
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
        includePending: v.optional(v.boolean()),
        'employees[]': v.optional(
          v.pipe(
            v.array(v.pipe(v.number(), v.integer())),
            v.metadata({ examples: ['?employees[]=1&employees[]=2'] }),
          ),
        ),
        limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1)), 200),
        offset: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0)), 0),
      }),
    )
    .output(AttendancePeriodsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCompanyAttendances: t.procedure
    .input(AttendanceCreateRequestSchema)
    .output(NewAttendancePeriodResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCompanyAttendancesId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        skip_approval: v.optional(v.boolean(), true),
      }),
    )
    .output(DeletedAttendanceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchCompanyAttendancesId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCompanyAttendancesProjects: t.procedure
    .output(v.partial(v.object({ success: v.boolean(), data: v.array(ProjectSchema) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCompanyAttendancesProjects: t.procedure
    .input(
      v.object({
        name: v.pipe(v.string(), v.metadata({ examples: ['A project name'] })),
        active: v.pipe(v.optional(v.boolean(), false), v.metadata({ examples: [true] })),
      }),
    )
    .output(v.partial(v.object({ success: v.boolean(), data: ProjectSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCompanyAttendancesProjectsId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchCompanyAttendancesProjectsId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCompanyTimeOffTypes: t.procedure
    .input(
      v.object({
        limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1)), 200),
        offset: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0)), 0),
      }),
    )
    .output(v.partial(v.object({ success: v.boolean(), data: v.array(TimeOffTypeResourceSchema) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCompanyTimeOffs: t.procedure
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
        'employees[]': v.optional(v.array(v.pipe(v.number(), v.integer()))),
        limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1)), 200),
        offset: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0)), 0),
      }),
    )
    .output(AbsencePeriodsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCompanyTimeOffs: t.procedure
    .output(v.partial(v.object({ data: AbsencePeriodResponseSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCompanyTimeOffsId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      }),
    )
    .output(AbsencePeriodResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCompanyTimeOffsId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      }),
    )
    .output(DeletedAbsenceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCompanyAbsencePeriods: t.procedure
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
        'employees[]': v.optional(v.array(v.pipe(v.number(), v.integer()))),
        'absence_types[]': v.optional(v.array(v.string())),
        'absence_periods[]': v.optional(v.array(v.string())),
        limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1)), 200),
        offset: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0)), 0),
      }),
    )
    .output(HourlyAbsencePeriodsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCompanyAbsencePeriods: t.procedure
    .output(v.partial(v.object({ data: HourlyAbsencePeriodResponseSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCompanyAbsencePeriodsId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCompanyDocumentCategories: t.procedure.output(DocumentCategoriesResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postCompanyDocuments: t.procedure.output(DocumentUploadSuccessResponseSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getCompanyCustomReportsReports: t.procedure
    .input(v.partial(v.object({ report_ids: v.array(v.string()), status: v.string() })))
    .output(PublicListReportsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCompanyCustomReportsReportsReportId: t.procedure
    .input(
      v.object({
        report_id: v.string(),
        locale: v.optional(v.string()),
        page: v.optional(v.pipe(v.number(), v.integer())),
        limit: v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .output(PublicReportResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCompanyCustomReportsColumns: t.procedure
    .input(
      v.partial(
        v.object({ columns: v.array(v.string()), locale: v.string(), report_id: v.string() }),
      ),
    )
    .output(PublicListColumnsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
