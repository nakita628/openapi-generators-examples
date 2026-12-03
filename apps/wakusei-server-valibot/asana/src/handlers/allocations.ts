import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      allocation_gid: v.string(),
      opt_pretty: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      opt_fields: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist([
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
      ),
    }),
  )
  .output(v.partial(v.object({ data: AllocationResponseSchema })))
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
    v.object({
      allocation_gid: v.string(),
      opt_pretty: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      opt_fields: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist([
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
      ),
      data: v.optional(AllocationRequestSchema),
    }),
  )
  .output(v.partial(v.object({ data: AllocationResponseSchema })))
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
    v.object({
      allocation_gid: v.string(),
      opt_pretty: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    }),
  )
  .output(v.partial(v.object({ data: EmptyResponseSchema })))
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
    v.object({
      opt_pretty: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      parent: v.optional(v.string()),
      assignee: v.optional(v.string()),
      workspace: v.optional(v.string()),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(100),
        ),
      ),
      offset: v.optional(v.string()),
      opt_fields: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist([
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
      ),
    }),
  )
  .output(
    v.partial(v.object({ data: v.array(AllocationResponseSchema), next_page: NextPageSchema })),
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
    v.object({
      opt_pretty: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      opt_fields: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist([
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
      ),
      data: v.optional(
        v.intersect([
          AllocationRequestSchema,
          v.pipe(
            v.looseObject({}),
            v.check((input) =>
              ['assignee', 'end_date', 'parent', 'start_date'].every((key) => key in input),
            ),
          ),
        ]),
      ),
    }),
  )
  .output(v.partial(v.object({ data: AllocationResponseSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
