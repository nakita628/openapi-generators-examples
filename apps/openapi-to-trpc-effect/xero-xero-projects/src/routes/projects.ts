import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectIds: Schema.optionalKey(Schema.Array(Schema.String.check(Schema.isUUID()))),
          contactID: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          states: Schema.optionalKey(Schema.String),
          page: Schema.Number.check(Schema.isInt())
            .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
            .annotate({ jsonSchemaExamples: [1] }),
          pageSize: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(500),
          )
            .pipe(Schema.withDecodingDefault(Effect.succeed(50)))
            .annotate({ jsonSchemaExamples: [100] }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ProjectsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjects: t.procedure
    .input(Schema.toStandardSchemaV1(ProjectCreateOrUpdateSchema))
    .output(Schema.toStandardSchemaV1(ProjectSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsProjectId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String.check(Schema.isUUID()) })),
    )
    .output(Schema.toStandardSchemaV1(ProjectSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putProjectsProjectId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectId: Schema.String.check(Schema.isUUID()),
          contactId: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({
              description: 'Identifier of the contact this project was created for.',
              jsonSchemaExamples: ['01234567-89ab-cdef-0123-456789abcdef'],
              jsonSchemaExternalDocs: {
                url: 'https://developer.xero.com/documentation/api/contacts',
              },
            }),
          ),
          name: Schema.String.annotate({
            description: 'Name of the project.',
            jsonSchemaExamples: ['New Kitchen'],
          }),
          estimateAmount: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [1] })),
          deadlineUtc: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description: 'Deadline for the project. UTC Date Time in ISO-8601 format.',
              jsonSchemaExamples: ['2019-12-10T12:59:59Z'],
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchProjectsProjectId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectId: Schema.String.check(Schema.isUUID()),
          status: ProjectStatusSchema,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsProjectIdTasks: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectId: Schema.String.check(Schema.isUUID()),
          page: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
          ),
          pageSize: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [10] }),
          ),
          taskIds: Schema.optionalKey(Schema.String),
          chargeType: Schema.optionalKey(ChargeTypeSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TasksSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectsProjectIdTasks: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectId: Schema.String.check(Schema.isUUID()),
          name: Schema.String.annotate({
            description: 'Name of the task. Max length 100 characters.',
          }),
          rate: AmountSchema,
          chargeType: ChargeTypeSchema,
          estimateMinutes: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'An estimated time to perform the task',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TaskSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsProjectIdTasksTaskId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectId: Schema.String.check(Schema.isUUID()),
          taskId: Schema.String.check(Schema.isUUID()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TaskSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putProjectsProjectIdTasksTaskId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectId: Schema.String.check(Schema.isUUID()),
          taskId: Schema.String.check(Schema.isUUID()),
          name: Schema.String.annotate({
            description: 'Name of the task. Max length 100 characters.',
          }),
          rate: AmountSchema,
          chargeType: ChargeTypeSchema,
          estimateMinutes: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'An estimated time to perform the task',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProjectsProjectIdTasksTaskId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectId: Schema.String.check(Schema.isUUID()),
          taskId: Schema.String.check(Schema.isUUID()),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsProjectIdTime: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectId: Schema.String.check(Schema.isUUID()),
          userId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          taskId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          invoiceId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          contactId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          page: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
          ),
          pageSize: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [10] }),
          ),
          states: Schema.optionalKey(Schema.Array(Schema.String)),
          isChargeable: Schema.optionalKey(Schema.Boolean),
          dateAfterUtc: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          dateBeforeUtc: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TimeEntriesSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectsProjectIdTime: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectId: Schema.String.check(Schema.isUUID()),
          userId: Schema.String.check(Schema.isUUID()).annotate({
            description: 'The xero user identifier of the person logging the time.',
            jsonSchemaExamples: ['00000000-0000-0000-000-000000000000'],
          }),
          taskId: Schema.String.check(Schema.isUUID()).annotate({
            description: 'Identifier of the task that time entry is logged against.',
            jsonSchemaExamples: ['00000000-0000-0000-000-000000000000'],
          }),
          dateUtc: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).annotate({
            description: 'Date time entry is logged on. UTC Date Time in ISO-8601 format.',
          }),
          duration: Schema.Number.check(Schema.isInt()).annotate({
            description:
              'Number of minutes to be logged. Duration is between 1 and 59940 inclusively.',
          }),
          description: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'An optional description of the time entry, will be set to null if not provided during update.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TimeEntrySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectsProjectIdTimeTimeEntryId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectId: Schema.String.check(Schema.isUUID()),
          timeEntryId: Schema.String.check(Schema.isUUID()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TimeEntrySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putProjectsProjectIdTimeTimeEntryId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectId: Schema.String.check(Schema.isUUID()),
          timeEntryId: Schema.String.check(Schema.isUUID()),
          userId: Schema.String.check(Schema.isUUID()).annotate({
            description: 'The xero user identifier of the person logging the time.',
            jsonSchemaExamples: ['00000000-0000-0000-000-000000000000'],
          }),
          taskId: Schema.String.check(Schema.isUUID()).annotate({
            description: 'Identifier of the task that time entry is logged against.',
            jsonSchemaExamples: ['00000000-0000-0000-000-000000000000'],
          }),
          dateUtc: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).annotate({
            description: 'Date time entry is logged on. UTC Date Time in ISO-8601 format.',
          }),
          duration: Schema.Number.check(Schema.isInt()).annotate({
            description:
              'Number of minutes to be logged. Duration is between 1 and 59940 inclusively.',
          }),
          description: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'An optional description of the time entry, will be set to null if not provided during update.',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProjectsProjectIdTimeTimeEntryId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectId: Schema.String.check(Schema.isUUID()),
          timeEntryId: Schema.String.check(Schema.isUUID()),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
