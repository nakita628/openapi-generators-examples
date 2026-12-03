import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      fields: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      filter: v.optional(v.object({})),
      search: v.optional(v.string()),
      sort: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -1 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-1),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      aggregate: v.optional(
        v.partial(
          v.object({
            count: v.union([
              v.string(),
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(v.string()),
              ),
            ]),
            countDistinct: v.union([
              v.string(),
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(v.string()),
              ),
            ]),
            sum: v.union([
              v.string(),
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(v.string()),
              ),
            ]),
            sumDistinct: v.union([
              v.string(),
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(v.string()),
              ),
            ]),
            avg: v.union([
              v.string(),
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(v.string()),
              ),
            ]),
            avgDistinct: v.union([
              v.string(),
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(v.string()),
              ),
            ]),
            min: v.union([
              v.string(),
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(v.string()),
              ),
            ]),
            max: v.union([
              v.string(),
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(v.string()),
              ),
            ]),
          }),
        ),
      ),
      groupBy: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      deep: v.optional(v.object({})),
      alias: v.optional(v.object({})),
      export: v.optional(v.picklist(['csv', 'csv_utf8', 'json', 'xml', 'yaml'])),
      backlink: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      ),
      meta: v.optional(
        v.union([
          v.string(),
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['total_count', 'filter_count'])),
          ),
        ]),
      ),
    }),
  )
  .output(v.partial(v.object({ data: v.array(PresetsSchema), meta: MetadataSchema })))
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
    v.object({
      fields: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      collection: v.pipe(
        v.string(),
        v.description('What collection this collection preset is used for.'),
        v.metadata({ examples: ['articles'] }),
      ),
      title: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Name for the bookmark. If this is set, the collection preset will be considered to be a bookmark.',
          ),
          v.metadata({ examples: ['Highly rated articles'] }),
        ),
      ),
      role: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The unique identifier of a role in the platform. If user is null, this will be used to apply the collection preset or bookmark for all users in the role.',
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
      search: v.optional(
        v.pipe(
          v.string(),
          v.description('What the user searched for in search/filter in the header bar.'),
        ),
      ),
      filters: v.optional(
        v.array(
          v.partial(
            v.object({
              key: v.pipe(v.string(), v.metadata({ examples: ['aHKLAakdVghzD'] })),
              field: v.pipe(v.string(), v.metadata({ examples: ['rating'] })),
              operator: v.pipe(v.string(), v.metadata({ examples: ['gte'] })),
              value: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [4.5] })),
            }),
          ),
        ),
      ),
      layout: v.optional(v.pipe(v.string(), v.description('Name of the view type that is used.'))),
      layout_query: v.optional(
        v.pipe(
          v.string(),
          v.description(
            "Layout query that's saved per layout type. Controls what data is fetched on load. These follow the same format as the JS SDK parameters.",
          ),
        ),
      ),
      layout_options: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Options of the views. The properties in here are controlled by the layout.',
          ),
        ),
      ),
    }),
  )
  .output(v.partial(v.object({ data: PresetsSchema })))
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
    v.object({
      fields: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      filter: v.optional(v.object({})),
      search: v.optional(v.string()),
      sort: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -1 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-1),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      keys: v.optional(v.array(v.string())),
      data: v.optional(
        v.object({
          collection: v.pipe(
            v.string(),
            v.description('What collection this collection preset is used for.'),
            v.metadata({ examples: ['articles'] }),
          ),
          title: v.optional(
            v.pipe(
              v.string(),
              v.description(
                'Name for the bookmark. If this is set, the collection preset will be considered to be a bookmark.',
              ),
              v.metadata({ examples: ['Highly rated articles'] }),
            ),
          ),
          role: v.optional(
            v.pipe(
              v.string(),
              v.description(
                'The unique identifier of a role in the platform. If user is null, this will be used to apply the collection preset or bookmark for all users in the role.',
              ),
              v.metadata({ examples: [null] }),
            ),
          ),
          search: v.optional(
            v.pipe(
              v.string(),
              v.description('What the user searched for in search/filter in the header bar.'),
            ),
          ),
          filters: v.optional(
            v.array(
              v.partial(
                v.object({
                  key: v.pipe(v.string(), v.metadata({ examples: ['aHKLAakdVghzD'] })),
                  field: v.pipe(v.string(), v.metadata({ examples: ['rating'] })),
                  operator: v.pipe(v.string(), v.metadata({ examples: ['gte'] })),
                  value: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [4.5] })),
                }),
              ),
            ),
          ),
          layout: v.optional(
            v.pipe(v.string(), v.description('Name of the view type that is used.')),
          ),
          layout_query: v.optional(
            v.pipe(
              v.string(),
              v.description(
                "Layout query that's saved per layout type. Controls what data is fetched on load. These follow the same format as the JS SDK parameters.",
              ),
            ),
          ),
          layout_options: v.optional(
            v.pipe(
              v.string(),
              v.description(
                'Options of the views. The properties in here are controlled by the layout.',
              ),
            ),
          ),
        }),
      ),
    }),
  )
  .output(v.partial(v.object({ data: v.array(PresetsSchema) })))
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
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      fields: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
    }),
  )
  .output(v.partial(v.object({ data: PresetsSchema })))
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
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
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
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      fields: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      collection: v.pipe(
        v.string(),
        v.description('What collection this collection preset is used for.'),
        v.metadata({ examples: ['articles'] }),
      ),
      title: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Name for the bookmark. If this is set, the collection preset will be considered to be a bookmark.',
          ),
          v.metadata({ examples: ['Highly rated articles'] }),
        ),
      ),
      role: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            'The unique identifier of a role in the platform. If user is null, this will be used to apply the collection preset or bookmark for all users in the role.',
          ),
        ),
      ),
      search_query: v.optional(
        v.pipe(
          v.string(),
          v.description('What the user searched for in search/filter in the header bar.'),
        ),
      ),
      filters: v.optional(
        v.array(
          v.partial(
            v.object({
              field: v.pipe(v.string(), v.metadata({ examples: ['rating'] })),
              operator: v.pipe(v.string(), v.metadata({ examples: ['gte'] })),
              value: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [4.5] })),
            }),
          ),
        ),
      ),
      view_type: v.optional(
        v.pipe(
          v.string(),
          v.description('Name of the view type that is used. Defaults to tabular.'),
        ),
      ),
      view_query: v.optional(
        v.pipe(
          v.string(),
          v.description(
            "View query that's saved per view type. Controls what data is fetched on load. These follow the same format as the JS SDK parameters.",
          ),
        ),
      ),
      view_options: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Options of the views. The properties in here are controlled by the layout.',
          ),
        ),
      ),
      translation: v.optional(
        v.pipe(
          v.object({}),
          v.description(
            'Key value pair of language-translation. Can be used to translate the bookmark title in multiple languages.',
          ),
        ),
      ),
    }),
  )
  .output(v.partial(v.object({ data: PresetsSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
