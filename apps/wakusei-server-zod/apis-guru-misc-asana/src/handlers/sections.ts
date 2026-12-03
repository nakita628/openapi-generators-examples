import { os } from '@orpc/server'
import * as z from 'zod'
import {
  EmptyResponseSchema,
  SectionRequestSchema,
  SectionResponseSchema,
  SectionTaskInsertRequestSchema,
  TaskCompactSchema,
} from '../components'

export const getSectionsSectionGid = os
  .route({
    method: 'GET',
    path: '/sections/{section_gid}',
    tags: ['Sections'],
    summary: 'Get a section',
    description: 'Returns the complete record for a single section.',
    successDescription: 'Successfully retrieved section.',
  })
  .input(
    z.object({
      section_gid: z.string(),
      opt_pretty: z
        .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
        .exactOptional(),
      opt_fields: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          ),
        )
        .exactOptional(),
    }),
  )
  .output(z.object({ data: SectionResponseSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putSectionsSectionGid = os
  .route({
    method: 'PUT',
    path: '/sections/{section_gid}',
    tags: ['Sections'],
    summary: 'Update a section',
    description:
      'A specific, existing section can be updated by making a PUT request on\nthe URL for that project. Only the fields provided in the `data` block\nwill be updated; any unspecified fields will remain unchanged. (note that\nat this time, the only field that can be updated is the `name` field.)\n\nWhen using this method, it is best to specify only those fields you wish\nto change, or else you may overwrite changes made by another user since\nyou last retrieved the task.\n\nReturns the complete updated section record.',
    successDescription: 'Successfully updated the specified section.',
  })
  .input(
    z.object({
      section_gid: z.string(),
      opt_pretty: z
        .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
        .exactOptional(),
      opt_fields: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          ),
        )
        .exactOptional(),
      data: SectionRequestSchema.exactOptional(),
    }),
  )
  .output(z.object({ data: SectionResponseSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSectionsSectionGid = os
  .route({
    method: 'DELETE',
    path: '/sections/{section_gid}',
    tags: ['Sections'],
    summary: 'Delete a section',
    description:
      'A specific, existing section can be deleted by making a DELETE request on\nthe URL for that section.\n\nNote that sections must be empty to be deleted.\n\nThe last remaining section cannot be deleted.\n\nReturns an empty data block.',
    successDescription: 'Successfully deleted the specified section.',
  })
  .input(
    z.object({
      section_gid: z.string(),
      opt_pretty: z
        .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
        .exactOptional(),
      opt_fields: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          ),
        )
        .exactOptional(),
    }),
  )
  .output(z.object({ data: EmptyResponseSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSectionsSectionGidAddTask = os
  .route({
    method: 'POST',
    path: '/sections/{section_gid}/addTask',
    tags: ['Sections'],
    summary: 'Add task to section',
    description:
      'Add a task to a specific, existing section. This will remove the task from other sections of the project.\n\nThe task will be inserted at the top of a section unless an insert_before or insert_after parameter is declared.\n\nThis does not work for separators (tasks with the resource_subtype of section).',
    successDescription: 'Successfully added the task.',
  })
  .input(
    z.object({
      section_gid: z.string(),
      opt_pretty: z
        .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
        .exactOptional(),
      opt_fields: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          ),
        )
        .exactOptional(),
      data: SectionTaskInsertRequestSchema.exactOptional(),
    }),
  )
  .output(z.object({ data: EmptyResponseSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSectionsSectionGidTasks = os
  .route({
    method: 'GET',
    path: '/sections/{section_gid}/tasks',
    tags: ['Tasks'],
    summary: 'Get tasks from a section',
    description:
      '*Board view only*: Returns the compact section records for all tasks within the given section.',
    successDescription: "Successfully retrieved the section's tasks.",
  })
  .input(
    z.object({
      section_gid: z.string(),
      opt_pretty: z
        .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
        .exactOptional(),
      opt_fields: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          ),
        )
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      offset: z.string().exactOptional(),
    }),
  )
  .output(z.object({ data: z.array(TaskCompactSchema).exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
