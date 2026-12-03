import { oc } from '@orpc/contract'
import { type } from 'arktype'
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
      type({
        'projectIds?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string.uuid[]'),
        'contactID?': type('string.uuid'),
        'states?': type('string'),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 500'),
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
    .input(type({ projectId: type('string.uuid') }))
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
      type({
        projectId: type('string.uuid'),
        'contactId?': type('string.uuid').describe(
          'Identifier of the contact this project was created for.',
        ),
        name: type('string').describe('Name of the project.'),
        'estimateAmount?': type('number'),
        'deadlineUtc?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('Deadline for the project. UTC Date Time in ISO-8601 format.'),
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
    .input(type({ projectId: type('string.uuid'), status: ProjectStatusSchema })),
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
      type({
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 500'),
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
      type({
        projectId: type('string.uuid'),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'pageSize?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'taskIds?': type('string'),
        'chargeType?': ChargeTypeSchema,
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
      type({
        projectId: type('string.uuid'),
        name: type('string').describe('Name of the task. Max length 100 characters.'),
        rate: AmountSchema,
        chargeType: ChargeTypeSchema,
        'estimateMinutes?': type('number.integer').describe(
          'An estimated time to perform the task',
        ),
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
    .input(type({ projectId: type('string.uuid'), taskId: type('string.uuid') }))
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
      type({
        projectId: type('string.uuid'),
        taskId: type('string.uuid'),
        name: type('string').describe('Name of the task. Max length 100 characters.'),
        rate: AmountSchema,
        chargeType: ChargeTypeSchema,
        'estimateMinutes?': type('number.integer').describe(
          'An estimated time to perform the task',
        ),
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
    .input(type({ projectId: type('string.uuid'), taskId: type('string.uuid') })),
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
      type({
        projectId: type('string.uuid'),
        'userId?': type('string.uuid'),
        'taskId?': type('string.uuid'),
        'invoiceId?': type('string.uuid'),
        'contactId?': type('string.uuid'),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'pageSize?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'states?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'isChargeable?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'dateAfterUtc?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'dateBeforeUtc?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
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
      type({
        projectId: type('string.uuid'),
        userId: type('string.uuid').describe(
          'The xero user identifier of the person logging the time.',
        ),
        taskId: type('string.uuid').describe(
          'Identifier of the task that time entry is logged against.',
        ),
        dateUtc: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('Date time entry is logged on. UTC Date Time in ISO-8601 format.'),
        duration: type('number.integer').describe(
          'Number of minutes to be logged. Duration is between 1 and 59940 inclusively.',
        ),
        'description?': type('string').describe(
          'An optional description of the time entry, will be set to null if not provided during update.',
        ),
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
    .input(type({ projectId: type('string.uuid'), timeEntryId: type('string.uuid') }))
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
      type({
        projectId: type('string.uuid'),
        timeEntryId: type('string.uuid'),
        userId: type('string.uuid').describe(
          'The xero user identifier of the person logging the time.',
        ),
        taskId: type('string.uuid').describe(
          'Identifier of the task that time entry is logged against.',
        ),
        dateUtc: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('Date time entry is logged on. UTC Date Time in ISO-8601 format.'),
        duration: type('number.integer').describe(
          'Number of minutes to be logged. Duration is between 1 and 59940 inclusively.',
        ),
        'description?': type('string').describe(
          'An optional description of the time entry, will be set to null if not provided during update.',
        ),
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
    .input(type({ projectId: type('string.uuid'), timeEntryId: type('string.uuid') })),
}
