import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      allocation_gid: type('string'),
      'opt_pretty?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      ),
      'opt_fields?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            "'assignee' | 'assignee.name' | 'created_by' | 'created_by.name' | 'effort' | 'effort.type' | 'effort.value' | 'end_date' | 'parent' | 'parent.name' | 'parent.resource_subtype' | 'resource_subtype' | 'start_date'",
          ).array(),
        ),
      ),
    }),
  )
  .output(type({ 'data?': AllocationResponseSchema }))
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
    type({
      allocation_gid: type('string'),
      'opt_pretty?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      ),
      'opt_fields?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            "'assignee' | 'assignee.name' | 'created_by' | 'created_by.name' | 'effort' | 'effort.type' | 'effort.value' | 'end_date' | 'parent' | 'parent.name' | 'parent.resource_subtype' | 'resource_subtype' | 'start_date'",
          ).array(),
        ),
      ),
      'data?': AllocationRequestSchema,
    }),
  )
  .output(type({ 'data?': AllocationResponseSchema }))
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
    type({
      allocation_gid: type('string'),
      'opt_pretty?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      ),
    }),
  )
  .output(type({ 'data?': EmptyResponseSchema }))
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
    type({
      'opt_pretty?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      ),
      'parent?': type('string'),
      'assignee?': type('string'),
      'workspace?': type('string'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'offset?': type('string'),
      'opt_fields?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            "'assignee' | 'assignee.name' | 'created_by' | 'created_by.name' | 'effort' | 'effort.type' | 'effort.value' | 'end_date' | 'offset' | 'parent' | 'parent.name' | 'parent.resource_subtype' | 'path' | 'resource_subtype' | 'start_date' | 'uri'",
          ).array(),
        ),
      ),
    }),
  )
  .output(type({ 'data?': type(AllocationResponseSchema).array(), 'next_page?': NextPageSchema }))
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
    type({
      'opt_pretty?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      ),
      'opt_fields?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            "'assignee' | 'assignee.name' | 'created_by' | 'created_by.name' | 'effort' | 'effort.type' | 'effort.value' | 'end_date' | 'parent' | 'parent.name' | 'parent.resource_subtype' | 'resource_subtype' | 'start_date'",
          ).array(),
        ),
      ),
      'data?': type(AllocationRequestSchema).and(
        type({
          assignee: 'unknown',
          end_date: 'unknown',
          parent: 'unknown',
          start_date: 'unknown',
        }),
      ),
    }),
  )
  .output(type({ 'data?': AllocationResponseSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
