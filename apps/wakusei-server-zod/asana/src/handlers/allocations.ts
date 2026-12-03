import { os } from '@orpc/server'
import * as z from 'zod'
import {
  AllocationRequestSchema,
  AllocationResponseSchema,
  EmptyResponseSchema,
  NextPageSchema,
} from '../components'

export const getAllocationsAllocationGid = os
  .route({
    method: 'GET',
    path: '/allocations/{allocation_gid}',
    tags: ['Allocations'],
    summary: 'Get an allocation',
    description: 'Returns the complete allocation record for a single allocation.',
    successDescription: 'Successfully retrieved the record for a single allocation.',
  })
  .input(
    z.object({
      allocation_gid: z.string(),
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
            z.array(
              z.enum([
                'assignee',
                'assignee.name',
                'created_by',
                'created_by.name',
                'effort',
                'effort.type',
                'effort.value',
                'end_date',
                'parent',
                'parent.name',
                'parent.resource_subtype',
                'resource_subtype',
                'start_date',
              ]),
            ),
          ),
        )
        .exactOptional(),
    }),
  )
  .output(z.object({ data: AllocationResponseSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAllocationsAllocationGid = os
  .route({
    method: 'PUT',
    path: '/allocations/{allocation_gid}',
    tags: ['Allocations'],
    summary: 'Update an allocation',
    description:
      'An existing allocation can be updated by making a PUT request on the URL for\nthat allocation. Only the fields provided in the `data` block will be updated;\nany unspecified fields will remain unchanged.\n\nReturns the complete updated allocation record.',
    successDescription: 'Successfully updated the allocation.',
  })
  .input(
    z.object({
      allocation_gid: z.string(),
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
            z.array(
              z.enum([
                'assignee',
                'assignee.name',
                'created_by',
                'created_by.name',
                'effort',
                'effort.type',
                'effort.value',
                'end_date',
                'parent',
                'parent.name',
                'parent.resource_subtype',
                'resource_subtype',
                'start_date',
              ]),
            ),
          ),
        )
        .exactOptional(),
      data: AllocationRequestSchema.exactOptional(),
    }),
  )
  .output(z.object({ data: AllocationResponseSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAllocationsAllocationGid = os
  .route({
    method: 'DELETE',
    path: '/allocations/{allocation_gid}',
    tags: ['Allocations'],
    summary: 'Delete an allocation',
    description:
      'A specific, existing allocation can be deleted by making a DELETE request on the URL for that allocation.\n\nReturns an empty data record.',
    successDescription: 'Successfully deleted the specified allocation.',
  })
  .input(
    z.object({
      allocation_gid: z.string(),
      opt_pretty: z
        .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
        .exactOptional(),
    }),
  )
  .output(z.object({ data: EmptyResponseSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAllocations = os
  .route({
    method: 'GET',
    path: '/allocations',
    tags: ['Allocations'],
    summary: 'Get multiple allocations',
    description:
      'Returns a list of allocations filtered to a specific project, user or placeholder.',
    successDescription: 'Successfully retrieved the requested allocations.',
  })
  .input(
    z.object({
      opt_pretty: z
        .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
        .exactOptional(),
      parent: z.string().exactOptional(),
      assignee: z.string().exactOptional(),
      workspace: z.string().exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(100),
        )
        .exactOptional(),
      offset: z.string().exactOptional(),
      opt_fields: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
                'assignee',
                'assignee.name',
                'created_by',
                'created_by.name',
                'effort',
                'effort.type',
                'effort.value',
                'end_date',
                'offset',
                'parent',
                'parent.name',
                'parent.resource_subtype',
                'path',
                'resource_subtype',
                'start_date',
                'uri',
              ]),
            ),
          ),
        )
        .exactOptional(),
    }),
  )
  .output(
    z.object({
      data: z.array(AllocationResponseSchema).exactOptional(),
      next_page: NextPageSchema.exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAllocations = os
  .route({
    method: 'POST',
    path: '/allocations',
    tags: ['Allocations'],
    summary: 'Create an allocation',
    description:
      'Creates a new allocation.\n\nReturns the full record of the newly created allocation.',
    successStatus: 201,
    successDescription: 'Successfully created a new allocation.',
  })
  .input(
    z.object({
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
            z.array(
              z.enum([
                'assignee',
                'assignee.name',
                'created_by',
                'created_by.name',
                'effort',
                'effort.type',
                'effort.value',
                'end_date',
                'parent',
                'parent.name',
                'parent.resource_subtype',
                'resource_subtype',
                'start_date',
              ]),
            ),
          ),
        )
        .exactOptional(),
      data: z
        .intersection(
          AllocationRequestSchema,
          z
            .looseObject({})
            .refine((val) =>
              ['assignee', 'end_date', 'parent', 'start_date'].every((key) => key in val),
            ),
        )
        .exactOptional(),
    }),
  )
  .output(z.object({ data: AllocationResponseSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
