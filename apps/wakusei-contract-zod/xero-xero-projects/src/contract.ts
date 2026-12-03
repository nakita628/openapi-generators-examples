import { oc } from '@orpc/contract'
import * as z from 'zod'
import {
  AmountSchema,
  ChargeTypeSchema,
  ProjectCreateOrUpdateSchema,
  ProjectSchema,
  ProjectStatusSchema,
  ProjectUsersSchema,
  ProjectsSchema,
  TaskSchema,
  TasksSchema,
  TimeEntriesSchema,
  TimeEntrySchema,
} from './components'

export const contract = {
  getProjects: oc
    .route({
      method: 'GET',
      path: '/Projects',
      tags: ['Project'],
      summary: 'Retrieves all projects',
      description: 'Allows you to retrieve, create and update projects.',
      successDescription: 'OK/success, returns a list of project objects',
    })
    .input(
      z.object({
        projectIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.uuid()),
          )
          .exactOptional(),
        contactID: z.uuid().exactOptional(),
        states: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(1)
          .meta({ examples: [1] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(500),
          )
          .default(50)
          .meta({ examples: [100] })
          .exactOptional(),
      }),
    )
    .output(ProjectsSchema),
  postProjects: oc
    .route({
      method: 'POST',
      path: '/Projects',
      tags: ['Project'],
      summary: 'Create one or more new projects',
      successStatus: 201,
      successDescription: 'OK/success, returns the new project object',
    })
    .input(ProjectCreateOrUpdateSchema)
    .output(ProjectSchema),
  getProjectsProjectId: oc
    .route({
      method: 'GET',
      path: '/Projects/{projectId}',
      tags: ['Project'],
      summary: 'Retrieves a single project',
      description: 'Allows you to retrieve a specific project using the projectId',
      successDescription: 'OK/success, returns the specified project object',
    })
    .input(z.object({ projectId: z.uuid() }))
    .output(ProjectSchema),
  putProjectsProjectId: oc
    .route({
      method: 'PUT',
      path: '/Projects/{projectId}',
      tags: ['Project'],
      summary: 'Updates a specific project',
      description: 'Allows you to update a specific projects.',
      successStatus: 204,
      successDescription: 'Success - return response 204 no content',
    })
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
    ),
  patchProjectsProjectId: oc
    .route({
      method: 'PATCH',
      path: '/Projects/{projectId}',
      tags: ['Project'],
      summary: 'creates a project for the specified contact',
      description: 'Allows you to update a specific projects.',
      successStatus: 204,
      successDescription: 'Success - return response 204 no content',
    })
    .input(z.object({ projectId: z.uuid(), status: ProjectStatusSchema })),
  getProjectsUsers: oc
    .route({
      method: 'GET',
      path: '/ProjectsUsers',
      tags: ['Project'],
      summary: 'Retrieves a list of all project users',
      description: 'Allows you to retrieve the users on a projects.',
      successDescription: 'OK/success, returns a list of project users',
    })
    .input(
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(1)
          .meta({ examples: [1] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(500),
          )
          .default(50)
          .meta({ examples: [100] })
          .exactOptional(),
      }),
    )
    .output(ProjectUsersSchema),
  getProjectsProjectIdTasks: oc
    .route({
      method: 'GET',
      path: '/Projects/{projectId}/Tasks',
      tags: ['Project'],
      summary: 'Retrieves all project tasks',
      description: 'Allows you to retrieve a specific project',
      successDescription: 'OK/success, returns a list of task objects',
    })
    .input(
      z.object({
        projectId: z.uuid(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [1] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [10] })
          .exactOptional(),
        taskIds: z.string().exactOptional(),
        chargeType: ChargeTypeSchema.exactOptional(),
      }),
    )
    .output(TasksSchema),
  postProjectsProjectIdTasks: oc
    .route({
      method: 'POST',
      path: '/Projects/{projectId}/Tasks',
      tags: ['Project'],
      summary: 'Allows you to create a task',
      description: 'Allows you to create a specific task',
      successStatus: 201,
      successDescription: 'OK/success, returns the new task object',
    })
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
    .output(TaskSchema),
  getProjectsProjectIdTasksTaskId: oc
    .route({
      method: 'GET',
      path: '/Projects/{projectId}/Tasks/{taskId}',
      tags: ['Project'],
      summary: 'Retrieves a single project task',
      description: 'Allows you to retrieve a specific project',
      successDescription: 'OK/success, returns the specified task object',
    })
    .input(z.object({ projectId: z.uuid(), taskId: z.uuid() }))
    .output(TaskSchema),
  putProjectsProjectIdTasksTaskId: oc
    .route({
      method: 'PUT',
      path: '/Projects/{projectId}/Tasks/{taskId}',
      tags: ['Project'],
      summary: 'Allows you to update a task',
      description: 'Allows you to update a specific task',
      successStatus: 204,
      successDescription: 'OK/Success - return response 204 no content',
    })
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
    ),
  deleteProjectsProjectIdTasksTaskId: oc
    .route({
      method: 'DELETE',
      path: '/Projects/{projectId}/Tasks/{taskId}',
      tags: ['Project'],
      summary: 'Allows you to delete a task',
      description: 'Allows you to delete a specific task',
      successStatus: 204,
      successDescription: 'Success - return response 204 no content',
    })
    .input(z.object({ projectId: z.uuid(), taskId: z.uuid() })),
  getProjectsProjectIdTime: oc
    .route({
      method: 'GET',
      path: '/Projects/{projectId}/Time',
      tags: ['Project'],
      summary: 'Retrieves all time entries associated with a specific project',
      description: 'Allows you to retrieve the time entries associated with a specific project',
      successDescription: 'OK/success, returns a list of time entry objects',
    })
    .input(
      z.object({
        projectId: z.uuid(),
        userId: z.uuid().exactOptional(),
        taskId: z.uuid().exactOptional(),
        invoiceId: z.uuid().exactOptional(),
        contactId: z.uuid().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [1] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [10] })
          .exactOptional(),
        states: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        isChargeable: z.stringbool().exactOptional(),
        dateAfterUtc: z.iso.datetime({ offset: true }).exactOptional(),
        dateBeforeUtc: z.iso.datetime({ offset: true }).exactOptional(),
      }),
    )
    .output(TimeEntriesSchema),
  postProjectsProjectIdTime: oc
    .route({
      method: 'POST',
      path: '/Projects/{projectId}/Time',
      tags: ['Project'],
      summary: 'Creates a time entry for a specific project',
      description: 'Allows you to create a specific task',
      successDescription: 'OK/success, returns the newly created time entry',
    })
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
    .output(TimeEntrySchema),
  getProjectsProjectIdTimeTimeEntryId: oc
    .route({
      method: 'GET',
      path: '/Projects/{projectId}/Time/{timeEntryId}',
      tags: ['Project'],
      summary: 'Retrieves a single time entry for a specific project',
      description: 'Allows you to get a single time entry in a project',
      successDescription: 'OK/success, returns the specified time entry',
    })
    .input(z.object({ projectId: z.uuid(), timeEntryId: z.uuid() }))
    .output(TimeEntrySchema),
  putProjectsProjectIdTimeTimeEntryId: oc
    .route({
      method: 'PUT',
      path: '/Projects/{projectId}/Time/{timeEntryId}',
      tags: ['Project'],
      summary: 'Updates a time entry for a specific project',
      description: 'Allows you to update time entry in a project',
      successStatus: 204,
      successDescription: 'Success - return response 204 no content',
    })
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
    ),
  deleteProjectsProjectIdTimeTimeEntryId: oc
    .route({
      method: 'DELETE',
      path: '/Projects/{projectId}/Time/{timeEntryId}',
      tags: ['Project'],
      summary: 'Deletes a time entry for a specific project',
      description: 'Allows you to delete a specific time entry',
      successStatus: 204,
      successDescription: 'Success - return response 204 no content',
    })
    .input(z.object({ projectId: z.uuid(), timeEntryId: z.uuid() })),
}
