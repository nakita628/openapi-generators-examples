import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      taskId: z.string(),
      removeFilesFromDisc: z.stringbool().exactOptional(),
      removeExternalProjects: z.stringbool().exactOptional(),
      forceJobsRemoval: z.stringbool().exactOptional(),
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
  .input(z.object({ taskId: z.string(), value: z.string().exactOptional() }))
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
  .input(z.object({ taskId: z.string() }))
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
  .input(z.object({ taskId: z.string() }))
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
    z.object({
      taskId: z.string(),
      customFields: z.array(CustomFieldDTOSchema).exactOptional(),
      empty: z.boolean().exactOptional(),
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
  .input(z.object({ taskId: z.string() }))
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
    z.object({
      taskId: z.string(),
      actualDeliveryDate: TimeDTOSchema.exactOptional(),
      actualStartDate: TimeDTOSchema.exactOptional(),
      deadline: TimeDTOSchema.exactOptional(),
      startDate: TimeDTOSchema.exactOptional(),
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
  .input(z.object({ taskId: z.string() }))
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
    z.object({
      taskId: z.string(),
      content: z.string().exactOptional(),
      name: z.string().exactOptional(),
      token: z.string().exactOptional(),
      url: z.string().exactOptional(),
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
  .input(z.object({ taskId: z.string() }))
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
  .input(z.object({ taskId: z.string(), value: z.string().exactOptional() }))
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
  .input(z.object({ taskId: z.string() }))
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
  .input(z.object({ taskId: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
