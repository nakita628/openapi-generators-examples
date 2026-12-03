import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'fields?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'filter?': type({}),
      'search?': type('string'),
      'sort?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -1'),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'aggregate?': type({
        'count?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string'),
            type('unknown')
              .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
              .to('string[]'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'countDistinct?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string'),
            type('unknown')
              .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
              .to('string[]'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'sum?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string'),
            type('unknown')
              .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
              .to('string[]'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'sumDistinct?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string'),
            type('unknown')
              .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
              .to('string[]'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'avg?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string'),
            type('unknown')
              .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
              .to('string[]'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'avgDistinct?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string'),
            type('unknown')
              .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
              .to('string[]'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'min?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string'),
            type('unknown')
              .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
              .to('string[]'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'max?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string'),
            type('unknown')
              .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
              .to('string[]'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
      }),
      'groupBy?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'deep?': type({}),
      'alias?': type({}),
      'export?': type("'csv' | 'csv_utf8' | 'json' | 'xml' | 'yaml'"),
      'backlink?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'meta?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type('string'),
          type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type("'total_count' | 'filter_count'").array(),
          ),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
    }),
  )
  .output(type({ 'data?': type(PresetsSchema).array(), 'meta?': MetadataSchema }))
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
    type({
      'fields?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      collection: type('string').describe('What collection this collection preset is used for.'),
      'title?': type('string').describe(
        'Name for the bookmark. If this is set, the collection preset will be considered to be a bookmark.',
      ),
      'role?': type('string').describe(
        'The unique identifier of a role in the platform. If user is null, this will be used to apply the collection preset or bookmark for all users in the role.',
      ),
      'search?': type('string').describe(
        'What the user searched for in search/filter in the header bar.',
      ),
      'filters?': type(
        type({
          'key?': 'string',
          'field?': 'string',
          'operator?': 'string',
          'value?': 'number.integer',
        }),
      ).array(),
      'layout?': type('string').describe('Name of the view type that is used.'),
      'layout_query?': type('string').describe(
        "Layout query that's saved per layout type. Controls what data is fetched on load. These follow the same format as the JS SDK parameters.",
      ),
      'layout_options?': type('string').describe(
        'Options of the views. The properties in here are controlled by the layout.',
      ),
    }),
  )
  .output(type({ 'data?': PresetsSchema }))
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
    type({
      'fields?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'filter?': type({}),
      'search?': type('string'),
      'sort?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -1'),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'keys?': type('string[]'),
      'data?': type({
        collection: type('string').describe('What collection this collection preset is used for.'),
        'title?': type('string').describe(
          'Name for the bookmark. If this is set, the collection preset will be considered to be a bookmark.',
        ),
        'role?': type('string').describe(
          'The unique identifier of a role in the platform. If user is null, this will be used to apply the collection preset or bookmark for all users in the role.',
        ),
        'search?': type('string').describe(
          'What the user searched for in search/filter in the header bar.',
        ),
        'filters?': type(
          type({
            'key?': 'string',
            'field?': 'string',
            'operator?': 'string',
            'value?': 'number.integer',
          }),
        ).array(),
        'layout?': type('string').describe('Name of the view type that is used.'),
        'layout_query?': type('string').describe(
          "Layout query that's saved per layout type. Controls what data is fetched on load. These follow the same format as the JS SDK parameters.",
        ),
        'layout_options?': type('string').describe(
          'Options of the views. The properties in here are controlled by the layout.',
        ),
      }),
    }),
  )
  .output(type({ 'data?': type(PresetsSchema).array() }))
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'fields?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
    }),
  )
  .output(type({ 'data?': PresetsSchema }))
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'fields?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      collection: type('string').describe('What collection this collection preset is used for.'),
      'title?': type('string').describe(
        'Name for the bookmark. If this is set, the collection preset will be considered to be a bookmark.',
      ),
      'role?': type('number.integer').describe(
        'The unique identifier of a role in the platform. If user is null, this will be used to apply the collection preset or bookmark for all users in the role.',
      ),
      'search_query?': type('string').describe(
        'What the user searched for in search/filter in the header bar.',
      ),
      'filters?': type(
        type({ 'field?': 'string', 'operator?': 'string', 'value?': 'number.integer' }),
      ).array(),
      'view_type?': type('string').describe(
        'Name of the view type that is used. Defaults to tabular.',
      ),
      'view_query?': type('string').describe(
        "View query that's saved per view type. Controls what data is fetched on load. These follow the same format as the JS SDK parameters.",
      ),
      'view_options?': type('string').describe(
        'Options of the views. The properties in here are controlled by the layout.',
      ),
      'translation?': type({}).describe(
        'Key value pair of language-translation. Can be used to translate the bookmark title in multiple languages.',
      ),
    }),
  )
  .output(type({ 'data?': PresetsSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
