import { os } from '@orpc/server'
import * as z from 'zod'
import { MetadataSchema, PresetsSchema } from '../components'

export const getPresets = os
  .route({
    method: 'GET',
    path: '/presets',
    tags: ['Presets'],
    summary: 'List Presets',
    description: 'List the presets.',
    successDescription: 'Successful request',
  })
  .input(
    z.object({
      fields: z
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
      filter: z.object({}).exactOptional(),
      search: z.string().exactOptional(),
      sort: z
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
          z.number().int().min(-1),
        )
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        )
        .exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        )
        .exactOptional(),
      aggregate: z
        .object({
          count: z
            .union([
              z.string(),
              z.preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.string()),
              ),
            ])
            .exactOptional(),
          countDistinct: z
            .union([
              z.string(),
              z.preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.string()),
              ),
            ])
            .exactOptional(),
          sum: z
            .union([
              z.string(),
              z.preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.string()),
              ),
            ])
            .exactOptional(),
          sumDistinct: z
            .union([
              z.string(),
              z.preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.string()),
              ),
            ])
            .exactOptional(),
          avg: z
            .union([
              z.string(),
              z.preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.string()),
              ),
            ])
            .exactOptional(),
          avgDistinct: z
            .union([
              z.string(),
              z.preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.string()),
              ),
            ])
            .exactOptional(),
          min: z
            .union([
              z.string(),
              z.preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.string()),
              ),
            ])
            .exactOptional(),
          max: z
            .union([
              z.string(),
              z.preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.string()),
              ),
            ])
            .exactOptional(),
        })
        .exactOptional(),
      groupBy: z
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
      deep: z.object({}).exactOptional(),
      alias: z.object({}).exactOptional(),
      export: z.enum(['csv', 'csv_utf8', 'json', 'xml', 'yaml']).exactOptional(),
      backlink: z.stringbool().default(true).exactOptional(),
      meta: z
        .union([
          z.string(),
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['total_count', 'filter_count'])),
          ),
        ])
        .exactOptional(),
    }),
  )
  .output(
    z.object({
      data: z.array(PresetsSchema).exactOptional(),
      meta: MetadataSchema.exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPresets = os
  .route({
    method: 'POST',
    path: '/presets',
    tags: ['Presets'],
    summary: 'Create a Preset',
    description: 'Create a new preset.',
    successDescription: 'Successful request',
  })
  .input(
    z.object({
      fields: z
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
      collection: z
        .string()
        .meta({
          description: 'What collection this collection preset is used for.',
          examples: ['articles'],
        }),
      title: z
        .string()
        .meta({
          description:
            'Name for the bookmark. If this is set, the collection preset will be considered to be a bookmark.',
          examples: ['Highly rated articles'],
        })
        .exactOptional(),
      role: z
        .string()
        .meta({
          description:
            'The unique identifier of a role in the platform. If user is null, this will be used to apply the collection preset or bookmark for all users in the role.',
          examples: [null],
        })
        .exactOptional(),
      search: z
        .string()
        .meta({ description: 'What the user searched for in search/filter in the header bar.' })
        .exactOptional(),
      filters: z
        .array(
          z.object({
            key: z
              .string()
              .meta({ examples: ['aHKLAakdVghzD'] })
              .exactOptional(),
            field: z
              .string()
              .meta({ examples: ['rating'] })
              .exactOptional(),
            operator: z
              .string()
              .meta({ examples: ['gte'] })
              .exactOptional(),
            value: z
              .int()
              .meta({ examples: [4.5] })
              .exactOptional(),
          }),
        )
        .exactOptional(),
      layout: z
        .string()
        .meta({ description: 'Name of the view type that is used.' })
        .exactOptional(),
      layout_query: z
        .string()
        .meta({
          description:
            "Layout query that's saved per layout type. Controls what data is fetched on load. These follow the same format as the JS SDK parameters.",
        })
        .exactOptional(),
      layout_options: z
        .string()
        .meta({
          description: 'Options of the views. The properties in here are controlled by the layout.',
        })
        .exactOptional(),
    }),
  )
  .output(z.object({ data: PresetsSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deletePresets = os
  .route({
    method: 'DELETE',
    path: '/presets',
    tags: ['Presets'],
    summary: 'Delete Multiple Presets',
    description: 'Delete multiple existing presets.',
    successDescription: 'Successful request',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchPresets = os
  .route({
    method: 'PATCH',
    path: '/presets',
    tags: ['Presets'],
    summary: 'Update Multiple Presets',
    description: 'Update multiple presets at the same time.',
    successDescription: 'Successful request',
  })
  .input(
    z.object({
      fields: z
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
      filter: z.object({}).exactOptional(),
      search: z.string().exactOptional(),
      sort: z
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
          z.number().int().min(-1),
        )
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        )
        .exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        )
        .exactOptional(),
      keys: z.array(z.string()).exactOptional(),
      data: z
        .object({
          collection: z
            .string()
            .meta({
              description: 'What collection this collection preset is used for.',
              examples: ['articles'],
            }),
          title: z
            .string()
            .meta({
              description:
                'Name for the bookmark. If this is set, the collection preset will be considered to be a bookmark.',
              examples: ['Highly rated articles'],
            })
            .exactOptional(),
          role: z
            .string()
            .meta({
              description:
                'The unique identifier of a role in the platform. If user is null, this will be used to apply the collection preset or bookmark for all users in the role.',
              examples: [null],
            })
            .exactOptional(),
          search: z
            .string()
            .meta({ description: 'What the user searched for in search/filter in the header bar.' })
            .exactOptional(),
          filters: z
            .array(
              z.object({
                key: z
                  .string()
                  .meta({ examples: ['aHKLAakdVghzD'] })
                  .exactOptional(),
                field: z
                  .string()
                  .meta({ examples: ['rating'] })
                  .exactOptional(),
                operator: z
                  .string()
                  .meta({ examples: ['gte'] })
                  .exactOptional(),
                value: z
                  .int()
                  .meta({ examples: [4.5] })
                  .exactOptional(),
              }),
            )
            .exactOptional(),
          layout: z
            .string()
            .meta({ description: 'Name of the view type that is used.' })
            .exactOptional(),
          layout_query: z
            .string()
            .meta({
              description:
                "Layout query that's saved per layout type. Controls what data is fetched on load. These follow the same format as the JS SDK parameters.",
            })
            .exactOptional(),
          layout_options: z
            .string()
            .meta({
              description:
                'Options of the views. The properties in here are controlled by the layout.',
            })
            .exactOptional(),
        })
        .exactOptional(),
    }),
  )
  .output(z.object({ data: z.array(PresetsSchema).exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPresetsId = os
  .route({
    method: 'GET',
    path: '/presets/{id}',
    tags: ['Presets'],
    summary: 'Retrieve a Preset',
    description: 'Retrieve a single preset by unique identifier.',
    successDescription: 'Successful request',
  })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      fields: z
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
  .output(z.object({ data: PresetsSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deletePresetsId = os
  .route({
    method: 'DELETE',
    path: '/presets/{id}',
    tags: ['Presets'],
    summary: 'Delete a Preset',
    description: 'Delete an existing preset.',
    successDescription: 'Successful request',
  })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchPresetsId = os
  .route({
    method: 'PATCH',
    path: '/presets/{id}',
    tags: ['Presets'],
    summary: 'Update a Preset',
    description: 'Update an existing preset.',
    successDescription: 'Successful request',
  })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      fields: z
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
      collection: z
        .string()
        .meta({
          description: 'What collection this collection preset is used for.',
          examples: ['articles'],
        }),
      title: z
        .string()
        .meta({
          description:
            'Name for the bookmark. If this is set, the collection preset will be considered to be a bookmark.',
          examples: ['Highly rated articles'],
        })
        .exactOptional(),
      role: z
        .int()
        .meta({
          description:
            'The unique identifier of a role in the platform. If user is null, this will be used to apply the collection preset or bookmark for all users in the role.',
        })
        .exactOptional(),
      search_query: z
        .string()
        .meta({ description: 'What the user searched for in search/filter in the header bar.' })
        .exactOptional(),
      filters: z
        .array(
          z.object({
            field: z
              .string()
              .meta({ examples: ['rating'] })
              .exactOptional(),
            operator: z
              .string()
              .meta({ examples: ['gte'] })
              .exactOptional(),
            value: z
              .int()
              .meta({ examples: [4.5] })
              .exactOptional(),
          }),
        )
        .exactOptional(),
      view_type: z
        .string()
        .meta({ description: 'Name of the view type that is used. Defaults to tabular.' })
        .exactOptional(),
      view_query: z
        .string()
        .meta({
          description:
            "View query that's saved per view type. Controls what data is fetched on load. These follow the same format as the JS SDK parameters.",
        })
        .exactOptional(),
      view_options: z
        .string()
        .meta({
          description: 'Options of the views. The properties in here are controlled by the layout.',
        })
        .exactOptional(),
      translation: z
        .object({})
        .meta({
          description:
            'Key value pair of language-translation. Can be used to translate the bookmark title in multiple languages.',
        })
        .exactOptional(),
    }),
  )
  .output(z.object({ data: PresetsSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
