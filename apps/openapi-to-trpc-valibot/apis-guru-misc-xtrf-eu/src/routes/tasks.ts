import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.object({
        taskId: v.string(),
        removeFilesFromDisc: v.optional(v.boolean()),
        removeExternalProjects: v.optional(v.boolean()),
        forceJobsRemoval: v.optional(v.boolean()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putTasksTaskIdClientTaskPONumber: t.procedure
    .input(v.object({ taskId: v.string(), value: v.optional(v.string()) }))
    .output(StringDTOSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTasksTaskIdContacts: t.procedure
    .input(v.object({ taskId: v.string() }))
    .output(ContactsDTOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putTasksTaskIdContacts: t.procedure
    .input(
      v.object({
        taskId: v.string(),
        additionalIds: v.optional(
          v.pipe(
            v.array(
              v.pipe(
                v.union([
                  v.bigint(),
                  v.pipe(v.number(), v.integer()),
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                ]),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        primaryId: v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        sendBackToId: v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
      }),
    )
    .output(ContactsDTOSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTasksTaskIdCustomFields: t.procedure
    .input(v.object({ taskId: v.string() }))
    .output(CustomFieldsDTOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putTasksTaskIdCustomFields: t.procedure
    .input(
      v.object({
        taskId: v.string(),
        customFields: v.optional(v.array(CustomFieldDTOSchema)),
        empty: v.optional(v.boolean()),
      }),
    )
    .output(CustomFieldsDTOSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTasksTaskIdDates: t.procedure
    .input(v.object({ taskId: v.string() }))
    .output(ProjectDatesDTOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putTasksTaskIdDates: t.procedure
    .input(
      v.object({
        taskId: v.string(),
        actualDeliveryDate: v.optional(TimeDTOSchema),
        actualStartDate: v.optional(TimeDTOSchema),
        deadline: v.optional(TimeDTOSchema),
        startDate: v.optional(TimeDTOSchema),
      }),
    )
    .output(ProjectDatesDTOSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTasksTaskIdFiles: t.procedure
    .input(v.object({ taskId: v.string() }))
    .output(TaskFilesDTOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTasksTaskIdFilesInput: t.procedure
    .input(
      v.object({
        taskId: v.string(),
        content: v.optional(v.string()),
        name: v.optional(v.string()),
        token: v.optional(v.string()),
        url: v.optional(v.string()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTasksTaskIdInstructions: t.procedure
    .input(v.object({ taskId: v.string() }))
    .output(InstructionsDTOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putTasksTaskIdInstructions: t.procedure
    .input(
      v.object({
        taskId: v.string(),
        forProvider: v.optional(v.string()),
        fromCustomer: v.optional(v.string()),
        internal: v.optional(v.string()),
        notes: v.optional(v.string()),
        paymentNoteForCustomer: v.optional(v.string()),
        paymentNoteForVendor: v.optional(v.string()),
      }),
    )
    .output(InstructionsDTOSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putTasksTaskIdName: t.procedure
    .input(v.object({ taskId: v.string(), value: v.optional(v.string()) }))
    .output(StringDTOSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTasksTaskIdProgress: t.procedure
    .input(v.object({ taskId: v.string() }))
    .output(TaskProgressDTOSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTasksTaskIdStart: t.procedure.input(v.object({ taskId: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
