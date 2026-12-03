import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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

const t = initTRPC.create()

export const companyRouter = t.router({
  getCompanyAttendances: t.procedure
    .input(
      z.object({
        start_date: z.iso.date(),
        end_date: z.iso.date(),
        updated_from: z.string().exactOptional(),
        updated_to: z.string().exactOptional(),
        employees: z.array(z.int()).exactOptional(),
        limit: z.int().min(1).default(200).exactOptional(),
        offset: z.int().min(0).default(0).exactOptional(),
      }),
    )
    .output(AttendancePeriodsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCompanyAttendances: t.procedure
    .input(NewAttendancePeriodRequestSchema)
    .output(NewAttendancePeriodResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCompanyAttendancesId: t.procedure
    .input(z.object({ id: z.int32() }))
    .output(ResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchCompanyAttendancesId: t.procedure
    .input(
      z.object({
        id: z.int32(),
        break: z.int32().meta({ description: 'Break in minutes' }).exactOptional(),
        comment: z.string().meta({ description: 'Optional comment' }).exactOptional(),
        date: z.iso.date().meta({ description: 'Attendance date as YYYY-MM-DD' }).exactOptional(),
        end_time: z
          .string()
          .regex(/^\d\d:\d\d$/)
          .meta({ description: 'End time as HH:MM' })
          .exactOptional(),
        start_time: z
          .string()
          .regex(/^\d\d:\d\d$/)
          .meta({ description: 'Start time as HH:MM' })
          .exactOptional(),
      }),
    )
    .output(ResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCompanyEmployees: t.procedure.output(EmployeesResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postCompanyEmployees: t.procedure.output(ResponseSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getCompanyEmployeesEmployeeId: t.procedure
    .input(z.object({ employee_id: z.int32() }))
    .output(EmployeeResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCompanyEmployeesEmployeeIdProfilePictureWidth: t.procedure
    .input(z.object({ employee_id: z.int32(), width: z.int32() }))
    .query(() => {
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
        data: z.array(TimeOffTypeResourceSchema).exactOptional(),
        success: z.boolean().exactOptional(),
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
        updated_from: z.string().exactOptional(),
        updated_to: z.string().exactOptional(),
        employees: z.array(z.int()).exactOptional(),
        limit: z.int().min(1).default(200).exactOptional(),
        offset: z.int().min(0).default(0).exactOptional(),
      }),
    )
    .output(AbsencePeriodsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCompanyTimeOffs: t.procedure
    .input(CreateTimeOffPeriodRequestSchema)
    .output(z.object({ data: CreateTimeOffPeriodResponseSchema.exactOptional() }))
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
    .output(ResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
