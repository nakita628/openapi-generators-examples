import { initTRPC, TRPCError } from '@trpc/server'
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

const t = initTRPC.create()

export const companyRouter = t.router({
  getCompanyEmployees: t.procedure
    .input(
      z.object({
        limit: z
          .int()
          .min(1)
          .default(10)
          .meta({ examples: [10] })
          .exactOptional(),
        offset: z
          .int()
          .min(0)
          .default(0)
          .meta({ examples: [0] })
          .exactOptional(),
        email: z.string().exactOptional(),
        'attributes[]': z
          .array(z.string())
          .meta({ examples: [['first_name', 'last_name']] })
          .exactOptional(),
        updated_since: z
          .string()
          .meta({ examples: ['2022-12-24T08:15:30'] })
          .exactOptional(),
      }),
    )
    .output(EmployeesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCompanyEmployees: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCompanyEmployeesEmployeeId: t.procedure
    .input(z.object({ employee_id: z.int32() }))
    .output(EmployeeResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchCompanyEmployeesEmployeeId: t.procedure
    .input(
      z.object({
        employee_id: z.int32(),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCompanyEmployeesEmployeeIdAbsencesBalance: t.procedure
    .input(z.object({ employee_id: z.int32() }))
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
    .input(z.object({ employee_id: z.int32(), width: z.int32() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCompanyAttendances: t.procedure
    .input(
      z.object({
        start_date: z.iso.date(),
        end_date: z.iso.date(),
        updated_from: z.string().exactOptional(),
        updated_to: z.string().exactOptional(),
        includePending: z.boolean().exactOptional(),
        'employees[]': z
          .array(z.int())
          .meta({ examples: ['?employees[]=1&employees[]=2'] })
          .exactOptional(),
        limit: z.int().min(1).default(200).exactOptional(),
        offset: z.int().min(0).default(0).exactOptional(),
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
    .input(z.object({ id: z.int32(), skip_approval: z.boolean().default(true).exactOptional() }))
    .output(DeletedAttendanceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchCompanyAttendancesId: t.procedure
    .input(
      z.object({
        id: z.int32(),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCompanyAttendancesProjects: t.procedure
    .output(
      z.object({
        success: z.boolean().exactOptional(),
        data: z.array(ProjectSchema).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCompanyAttendancesProjects: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCompanyAttendancesProjectsId: t.procedure
    .input(z.object({ id: z.int32() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchCompanyAttendancesProjectsId: t.procedure
    .input(
      z.object({
        id: z.int32(),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCompanyTimeOffTypes: t.procedure
    .input(
      z.object({
        limit: z.int().min(1).default(200).exactOptional(),
        offset: z.int().min(0).default(0).exactOptional(),
      }),
    )
    .output(
      z.object({
        success: z.boolean().exactOptional(),
        data: z.array(TimeOffTypeResourceSchema).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCompanyTimeOffs: t.procedure
    .input(
      z.object({
        start_date: z.iso.date().exactOptional(),
        end_date: z.iso.date().exactOptional(),
        updated_from: z.iso.date().exactOptional(),
        updated_to: z.iso.date().exactOptional(),
        'employees[]': z.array(z.int()).exactOptional(),
        limit: z.int().min(1).default(200).exactOptional(),
        offset: z.int().min(0).default(0).exactOptional(),
      }),
    )
    .output(AbsencePeriodsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCompanyTimeOffs: t.procedure
    .output(z.object({ data: AbsencePeriodResponseSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCompanyTimeOffsId: t.procedure
    .input(z.object({ id: z.int32() }))
    .output(AbsencePeriodResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCompanyTimeOffsId: t.procedure
    .input(z.object({ id: z.int32() }))
    .output(DeletedAbsenceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCompanyAbsencePeriods: t.procedure
    .input(
      z.object({
        start_date: z.iso.date().exactOptional(),
        end_date: z.iso.date().exactOptional(),
        updated_from: z.iso.datetime({ offset: true }).exactOptional(),
        updated_to: z.iso.datetime({ offset: true }).exactOptional(),
        'employees[]': z.array(z.int()).exactOptional(),
        'absence_types[]': z.array(z.string()).exactOptional(),
        'absence_periods[]': z.array(z.string()).exactOptional(),
        limit: z.int().min(1).default(200).exactOptional(),
        offset: z.int().min(0).default(0).exactOptional(),
      }),
    )
    .output(HourlyAbsencePeriodsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCompanyAbsencePeriods: t.procedure
    .output(z.object({ data: HourlyAbsencePeriodResponseSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCompanyAbsencePeriodsId: t.procedure
    .input(z.object({ id: z.uuid().meta({ examples: ['61fe126b-a7b3-449a-b5ee-3865a6fcc546'] }) }))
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
    .input(
      z.object({
        report_ids: z.array(z.string()).exactOptional(),
        status: z.string().exactOptional(),
      }),
    )
    .output(PublicListReportsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCompanyCustomReportsReportsReportId: t.procedure
    .input(
      z.object({
        report_id: z.string(),
        locale: z.string().exactOptional(),
        page: z.int().exactOptional(),
        limit: z.int().exactOptional(),
      }),
    )
    .output(PublicReportResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCompanyCustomReportsColumns: t.procedure
    .input(
      z.object({
        columns: z.array(z.string()).exactOptional(),
        locale: z.string().exactOptional(),
        report_id: z.string().exactOptional(),
      }),
    )
    .output(PublicListColumnsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
