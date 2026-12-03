import { os } from '@orpc/server'
import * as v from 'valibot'
import { CustomFieldDTOSchema, TimeDTOSchema } from '../components'

export const deleteTasksTaskId = os
  .route({
    method: 'DELETE',
    path: '/tasks/{taskId}',
    tags: ['Tasks (Classic)'],
    summary: 'Removes a task.',
    description: 'Removes a task.',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(
    v.object({
      taskId: v.string(),
      removeFilesFromDisc: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      removeExternalProjects: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      forceJobsRemoval: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putTasksTaskIdClientTaskPONumber = os
  .route({
    method: 'PUT',
    path: '/tasks/{taskId}/clientTaskPONumber',
    tags: ['Tasks (Classic)'],
    summary: 'Updates Client Task PO Number of a given task.',
    description: 'Updates Client Task PO Number of a given task.',
    successDescription: 'Success',
  })
  .input(v.object({ taskId: v.string(), value: v.optional(v.string()) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTasksTaskIdContacts = os
  .route({
    method: 'GET',
    path: '/tasks/{taskId}/contacts',
    tags: ['Tasks (Classic)'],
    summary: 'Returns contacts of a given task.',
    description: 'Returns contacts of a given task.',
    successDescription: 'Success',
  })
  .input(v.object({ taskId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putTasksTaskIdContacts = os
  .route({
    method: 'PUT',
    path: '/tasks/{taskId}/contacts',
    tags: ['Tasks (Classic)'],
    summary: 'Updates contacts of a given task.',
    description: 'Updates contacts of a given task.',
    successDescription: 'Success',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTasksTaskIdCustomFields = os
  .route({
    method: 'GET',
    path: '/tasks/{taskId}/customFields',
    tags: ['Tasks (Classic)'],
    summary: 'Returns custom fields of a given task.',
    description: 'Returns custom fields of a given task.',
    successDescription: 'Success',
  })
  .input(v.object({ taskId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putTasksTaskIdCustomFields = os
  .route({
    method: 'PUT',
    path: '/tasks/{taskId}/customFields',
    tags: ['Tasks (Classic)'],
    summary: 'Updates custom fields of a given task.',
    description: 'Updates custom fields of a given task.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      taskId: v.string(),
      customFields: v.optional(v.array(CustomFieldDTOSchema)),
      empty: v.optional(v.boolean()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTasksTaskIdDates = os
  .route({
    method: 'GET',
    path: '/tasks/{taskId}/dates',
    tags: ['Tasks (Classic)'],
    summary: 'Returns dates of a given task.',
    description: 'Returns dates of a given task.',
    successDescription: 'Success',
  })
  .input(v.object({ taskId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putTasksTaskIdDates = os
  .route({
    method: 'PUT',
    path: '/tasks/{taskId}/dates',
    tags: ['Tasks (Classic)'],
    summary: 'Updates dates of a given task.',
    description: 'Updates dates of a given task.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      taskId: v.string(),
      actualDeliveryDate: v.optional(TimeDTOSchema),
      actualStartDate: v.optional(TimeDTOSchema),
      deadline: v.optional(TimeDTOSchema),
      startDate: v.optional(TimeDTOSchema),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTasksTaskIdFiles = os
  .route({
    method: 'GET',
    path: '/tasks/{taskId}/files',
    tags: ['Tasks (Classic)'],
    summary: 'Returns lists of files of a given task.',
    description:
      'Returns several lists of files for a given task: input files divided by type, output files, bundles, files per job, preview files.',
    successDescription: 'Success',
  })
  .input(v.object({ taskId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTasksTaskIdFilesInput = os
  .route({
    method: 'POST',
    path: '/tasks/{taskId}/files/input',
    tags: ['Tasks (Classic)'],
    summary: 'Adds files to a given task.',
    description: 'Adds files to a given task.',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(
    v.object({
      taskId: v.string(),
      content: v.optional(v.string()),
      name: v.optional(v.string()),
      token: v.optional(v.string()),
      url: v.optional(v.string()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTasksTaskIdInstructions = os
  .route({
    method: 'GET',
    path: '/tasks/{taskId}/instructions',
    tags: ['Tasks (Classic)'],
    summary: 'Returns instructions of a given task.',
    description: 'Returns instructions of a given task.',
    successDescription: 'Success',
  })
  .input(v.object({ taskId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putTasksTaskIdInstructions = os
  .route({
    method: 'PUT',
    path: '/tasks/{taskId}/instructions',
    tags: ['Tasks (Classic)'],
    summary: 'Updates instructions of a given task.',
    description: 'Updates instructions of a given task.',
    successDescription: 'Success',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putTasksTaskIdName = os
  .route({
    method: 'PUT',
    path: '/tasks/{taskId}/name',
    tags: ['Tasks (Classic)'],
    summary: 'Updates name of a given task.',
    description: 'Updates name of a given task.',
    successDescription: 'Success',
  })
  .input(v.object({ taskId: v.string(), value: v.optional(v.string()) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTasksTaskIdProgress = os
  .route({
    method: 'GET',
    path: '/tasks/{taskId}/progress',
    tags: ['Tasks (Classic)'],
    summary: 'Returns progress of a given task.',
    description:
      "Returns progress of a given task. Progress contains information about task's status (ie. opened or ready) and current phase (ie. translation). Workflow phase is defined as the first one which contains not ready jobs (ie. opened or started). When no such job exists then workflow phase is not included.",
    successDescription: 'Success',
  })
  .input(v.object({ taskId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTasksTaskIdStart = os
  .route({
    method: 'POST',
    path: '/tasks/{taskId}/start',
    tags: ['Tasks (Classic)'],
    summary: 'Starts a task.',
    description: 'Starts a task.',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(v.object({ taskId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
