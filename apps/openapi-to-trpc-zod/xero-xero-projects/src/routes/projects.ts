import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  AmountSchema,
  ChargeTypeSchema,
  ProjectCreateOrUpdateSchema,
  ProjectSchema,
  ProjectStatusSchema,
  ProjectsSchema,
  TaskSchema,
  TasksSchema,
  TimeEntriesSchema,
  TimeEntrySchema,
} from '../components'

const t = initTRPC.create()

export const ProjectsRouter = t.router({
  getProjects: t.procedure
    .input(
      z.object({
        projectIds: z.array(z.uuid()).exactOptional(),
        contactID: z.uuid().exactOptional(),
        states: z.string().exactOptional(),
        page: z
          .int()
          .default(1)
          .meta({ examples: [1] })
          .exactOptional(),
        pageSize: z
          .int()
          .min(1)
          .max(500)
          .default(50)
          .meta({ examples: [100] })
          .exactOptional(),
      }),
    )
    .output(ProjectsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjects: t.procedure
    .input(ProjectCreateOrUpdateSchema)
    .output(ProjectSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsProjectId: t.procedure
    .input(z.object({ projectId: z.uuid() }))
    .output(ProjectSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putProjectsProjectId: t.procedure
    .input(
      z.object({
        projectId: z.uuid(),
        contactId: z
          .uuid()
          .meta({
            description: 'Identifier of the contact this project was created for.',
            examples: ['01234567-89ab-cdef-0123-456789abcdef'],
            externalDocs: { url: 'https://developer.xero.com/documentation/api/contacts' },
          })
          .exactOptional(),
        name: z.string().meta({ description: 'Name of the project.', examples: ['New Kitchen'] }),
        estimateAmount: z
          .number()
          .meta({ examples: [1] })
          .exactOptional(),
        deadlineUtc: z.iso
          .datetime({ offset: true })
          .meta({
            description: 'Deadline for the project. UTC Date Time in ISO-8601 format.',
            examples: ['2019-12-10T12:59:59Z'],
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchProjectsProjectId: t.procedure
    .input(z.object({ projectId: z.uuid(), status: ProjectStatusSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsProjectIdTasks: t.procedure
    .input(
      z.object({
        projectId: z.uuid(),
        page: z
          .int()
          .meta({ examples: [1] })
          .exactOptional(),
        pageSize: z
          .int()
          .meta({ examples: [10] })
          .exactOptional(),
        taskIds: z.string().exactOptional(),
        chargeType: ChargeTypeSchema.exactOptional(),
      }),
    )
    .output(TasksSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectsProjectIdTasks: t.procedure
    .input(
      z.object({
        projectId: z.uuid(),
        name: z.string().meta({ description: 'Name of the task. Max length 100 characters.' }),
        rate: AmountSchema,
        chargeType: ChargeTypeSchema,
        estimateMinutes: z
          .int()
          .meta({ description: 'An estimated time to perform the task' })
          .exactOptional(),
      }),
    )
    .output(TaskSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsProjectIdTasksTaskId: t.procedure
    .input(z.object({ projectId: z.uuid(), taskId: z.uuid() }))
    .output(TaskSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putProjectsProjectIdTasksTaskId: t.procedure
    .input(
      z.object({
        projectId: z.uuid(),
        taskId: z.uuid(),
        name: z.string().meta({ description: 'Name of the task. Max length 100 characters.' }),
        rate: AmountSchema,
        chargeType: ChargeTypeSchema,
        estimateMinutes: z
          .int()
          .meta({ description: 'An estimated time to perform the task' })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProjectsProjectIdTasksTaskId: t.procedure
    .input(z.object({ projectId: z.uuid(), taskId: z.uuid() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsProjectIdTime: t.procedure
    .input(
      z.object({
        projectId: z.uuid(),
        userId: z.uuid().exactOptional(),
        taskId: z.uuid().exactOptional(),
        invoiceId: z.uuid().exactOptional(),
        contactId: z.uuid().exactOptional(),
        page: z
          .int()
          .meta({ examples: [1] })
          .exactOptional(),
        pageSize: z
          .int()
          .meta({ examples: [10] })
          .exactOptional(),
        states: z.array(z.string()).exactOptional(),
        isChargeable: z.boolean().exactOptional(),
        dateAfterUtc: z.iso.datetime({ offset: true }).exactOptional(),
        dateBeforeUtc: z.iso.datetime({ offset: true }).exactOptional(),
      }),
    )
    .output(TimeEntriesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectsProjectIdTime: t.procedure
    .input(
      z.object({
        projectId: z.uuid(),
        userId: z
          .uuid()
          .meta({
            description: 'The xero user identifier of the person logging the time.',
            examples: ['00000000-0000-0000-000-000000000000'],
          }),
        taskId: z
          .uuid()
          .meta({
            description: 'Identifier of the task that time entry is logged against.',
            examples: ['00000000-0000-0000-000-000000000000'],
          }),
        dateUtc: z.iso
          .datetime({ offset: true })
          .meta({ description: 'Date time entry is logged on. UTC Date Time in ISO-8601 format.' }),
        duration: z
          .int()
          .meta({
            description:
              'Number of minutes to be logged. Duration is between 1 and 59940 inclusively.',
          }),
        description: z
          .string()
          .meta({
            description:
              'An optional description of the time entry, will be set to null if not provided during update.',
          })
          .exactOptional(),
      }),
    )
    .output(TimeEntrySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsProjectIdTimeTimeEntryId: t.procedure
    .input(z.object({ projectId: z.uuid(), timeEntryId: z.uuid() }))
    .output(TimeEntrySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putProjectsProjectIdTimeTimeEntryId: t.procedure
    .input(
      z.object({
        projectId: z.uuid(),
        timeEntryId: z.uuid(),
        userId: z
          .uuid()
          .meta({
            description: 'The xero user identifier of the person logging the time.',
            examples: ['00000000-0000-0000-000-000000000000'],
          }),
        taskId: z
          .uuid()
          .meta({
            description: 'Identifier of the task that time entry is logged against.',
            examples: ['00000000-0000-0000-000-000000000000'],
          }),
        dateUtc: z.iso
          .datetime({ offset: true })
          .meta({ description: 'Date time entry is logged on. UTC Date Time in ISO-8601 format.' }),
        duration: z
          .int()
          .meta({
            description:
              'Number of minutes to be logged. Duration is between 1 and 59940 inclusively.',
          }),
        description: z
          .string()
          .meta({
            description:
              'An optional description of the time entry, will be set to null if not provided during update.',
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProjectsProjectIdTimeTimeEntryId: t.procedure
    .input(z.object({ projectId: z.uuid(), timeEntryId: z.uuid() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
