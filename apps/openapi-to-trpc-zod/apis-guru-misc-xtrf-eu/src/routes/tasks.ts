import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  ContactsDTOSchema,
  CustomFieldDTOSchema,
  CustomFieldsDTOSchema,
  InstructionsDTOSchema,
  ProjectDatesDTOSchema,
  StringDTOSchema,
  TaskFilesDTOSchema,
  TaskProgressDTOSchema,
  TimeDTOSchema,
} from '../components'

const t = initTRPC.create()

export const tasksRouter = t.router({
  deleteTasksTaskId: t.procedure
    .input(
      z.object({
        taskId: z.string(),
        removeFilesFromDisc: z.boolean().exactOptional(),
        removeExternalProjects: z.boolean().exactOptional(),
        forceJobsRemoval: z.boolean().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putTasksTaskIdClientTaskPONumber: t.procedure
    .input(z.object({ taskId: z.string(), value: z.string().exactOptional() }))
    .output(StringDTOSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTasksTaskIdContacts: t.procedure
    .input(z.object({ taskId: z.string() }))
    .output(ContactsDTOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putTasksTaskIdContacts: t.procedure
    .input(
      z.object({
        taskId: z.string(),
        additionalIds: z
          .array(
            z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64()),
          )
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        primaryId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        sendBackToId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
      }),
    )
    .output(ContactsDTOSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTasksTaskIdCustomFields: t.procedure
    .input(z.object({ taskId: z.string() }))
    .output(CustomFieldsDTOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putTasksTaskIdCustomFields: t.procedure
    .input(
      z.object({
        taskId: z.string(),
        customFields: z.array(CustomFieldDTOSchema).exactOptional(),
        empty: z.boolean().exactOptional(),
      }),
    )
    .output(CustomFieldsDTOSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTasksTaskIdDates: t.procedure
    .input(z.object({ taskId: z.string() }))
    .output(ProjectDatesDTOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putTasksTaskIdDates: t.procedure
    .input(
      z.object({
        taskId: z.string(),
        actualDeliveryDate: TimeDTOSchema.exactOptional(),
        actualStartDate: TimeDTOSchema.exactOptional(),
        deadline: TimeDTOSchema.exactOptional(),
        startDate: TimeDTOSchema.exactOptional(),
      }),
    )
    .output(ProjectDatesDTOSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTasksTaskIdFiles: t.procedure
    .input(z.object({ taskId: z.string() }))
    .output(TaskFilesDTOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTasksTaskIdFilesInput: t.procedure
    .input(
      z.object({
        taskId: z.string(),
        content: z.string().exactOptional(),
        name: z.string().exactOptional(),
        token: z.string().exactOptional(),
        url: z.string().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTasksTaskIdInstructions: t.procedure
    .input(z.object({ taskId: z.string() }))
    .output(InstructionsDTOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putTasksTaskIdInstructions: t.procedure
    .input(
      z.object({
        taskId: z.string(),
        forProvider: z.string().exactOptional(),
        fromCustomer: z.string().exactOptional(),
        internal: z.string().exactOptional(),
        notes: z.string().exactOptional(),
        paymentNoteForCustomer: z.string().exactOptional(),
        paymentNoteForVendor: z.string().exactOptional(),
      }),
    )
    .output(InstructionsDTOSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putTasksTaskIdName: t.procedure
    .input(z.object({ taskId: z.string(), value: z.string().exactOptional() }))
    .output(StringDTOSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTasksTaskIdProgress: t.procedure
    .input(z.object({ taskId: z.string() }))
    .output(TaskProgressDTOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTasksTaskIdStart: t.procedure.input(z.object({ taskId: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
