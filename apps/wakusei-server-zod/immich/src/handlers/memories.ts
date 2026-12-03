import { os } from '@orpc/server'
import * as z from 'zod'
import {
  BulkIdResponseDtoSchema,
  MemoryCreateDtoSchema,
  MemoryResponseDtoSchema,
  MemorySearchOrderSchema,
  MemoryStatisticsResponseDtoSchema,
  MemoryTypeSchema,
} from '../components'

export const getMemories = os
  .route({
    method: 'GET',
    path: '/memories',
    tags: ['Memories'],
    summary: 'Retrieve memories',
    description:
      'Retrieve a list of memories. Memories are sorted descending by creation date by default, although they can also be sorted in ascending order, or randomly.',
  })
  .input(
    z.object({
      for: z.iso
        .date()
        .regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        )
        .meta({ examples: ['2024-01-01'] })
        .exactOptional(),
      id: z
        .uuid()
        .regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
        )
        .exactOptional(),
      isSaved: z.stringbool().exactOptional(),
      isTrashed: z.stringbool().exactOptional(),
      isUpcoming: z.stringbool().exactOptional(),
      order: MemorySearchOrderSchema.exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(9007199254740991),
        )
        .exactOptional(),
      size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(9007199254740991),
        )
        .exactOptional(),
      type: MemoryTypeSchema.exactOptional(),
    }),
  )
  .output(z.array(MemoryResponseDtoSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMemories = os
  .route({
    method: 'POST',
    path: '/memories',
    tags: ['Memories'],
    summary: 'Create a memory',
    description:
      'Create a new memory by providing a name, description, and a list of asset IDs to include in the memory.',
    successStatus: 201,
  })
  .input(MemoryCreateDtoSchema)
  .output(MemoryResponseDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMemoriesStatistics = os
  .route({
    method: 'GET',
    path: '/memories/statistics',
    tags: ['Memories'],
    summary: 'Retrieve memories statistics',
    description:
      'Retrieve statistics about memories, such as total count and other relevant metrics.',
  })
  .input(
    z.object({
      for: z.iso
        .date()
        .regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        )
        .meta({ examples: ['2024-01-01'] })
        .exactOptional(),
      id: z
        .uuid()
        .regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
        )
        .exactOptional(),
      isSaved: z.stringbool().exactOptional(),
      isTrashed: z.stringbool().exactOptional(),
      isUpcoming: z.stringbool().exactOptional(),
      order: MemorySearchOrderSchema.exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(9007199254740991),
        )
        .exactOptional(),
      size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(9007199254740991),
        )
        .exactOptional(),
      type: MemoryTypeSchema.exactOptional(),
    }),
  )
  .output(MemoryStatisticsResponseDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMemoriesId = os
  .route({
    method: 'GET',
    path: '/memories/{id}',
    tags: ['Memories'],
    summary: 'Retrieve a memory',
    description: 'Retrieve a specific memory by its ID.',
  })
  .input(
    z.object({
      id: z
        .uuid()
        .regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
        ),
    }),
  )
  .output(MemoryResponseDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putMemoriesId = os
  .route({
    method: 'PUT',
    path: '/memories/{id}',
    tags: ['Memories'],
    summary: 'Update a memory',
    description: 'Update an existing memory by its ID.',
  })
  .input(
    z.object({
      id: z
        .uuid()
        .regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
        ),
      isSaved: z.boolean().meta({ description: 'Is memory saved' }).exactOptional(),
      memoryAt: z.iso
        .datetime({ offset: true })
        .regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        )
        .meta({ description: 'Memory date', examples: ['2024-01-01T00:00:00.000Z'] })
        .exactOptional(),
      seenAt: z.iso
        .datetime({ offset: true })
        .regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        )
        .meta({ description: 'Date when memory was seen', examples: ['2024-01-01T00:00:00.000Z'] })
        .exactOptional(),
    }),
  )
  .output(MemoryResponseDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteMemoriesId = os
  .route({
    method: 'DELETE',
    path: '/memories/{id}',
    tags: ['Memories'],
    summary: 'Delete a memory',
    description: 'Delete a specific memory by its ID.',
    successStatus: 204,
  })
  .input(
    z.object({
      id: z
        .uuid()
        .regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
        ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putMemoriesIdAssets = os
  .route({
    method: 'PUT',
    path: '/memories/{id}/assets',
    tags: ['Memories'],
    summary: 'Add assets to a memory',
    description: 'Add a list of asset IDs to a specific memory.',
  })
  .input(
    z.object({
      id: z
        .uuid()
        .regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
        ),
      ids: z
        .array(
          z
            .uuid()
            .regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
            ),
        )
        .meta({ description: 'IDs to process' }),
    }),
  )
  .output(z.array(BulkIdResponseDtoSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteMemoriesIdAssets = os
  .route({
    method: 'DELETE',
    path: '/memories/{id}/assets',
    tags: ['Memories'],
    summary: 'Remove assets from a memory',
    description: 'Remove a list of asset IDs from a specific memory.',
  })
  .input(
    z.object({
      id: z
        .uuid()
        .regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
        ),
      ids: z
        .array(
          z
            .uuid()
            .regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
            ),
        )
        .meta({ description: 'IDs to process' }),
    }),
  )
  .output(z.array(BulkIdResponseDtoSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
