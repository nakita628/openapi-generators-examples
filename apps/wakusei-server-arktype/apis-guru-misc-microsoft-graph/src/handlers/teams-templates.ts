import { os } from '@orpc/server'
import { type } from 'arktype'
import { MicrosoftGraphTeamsTemplateSchema } from '../components'

export const getTeamsTemplates = os
  .route({
    method: 'GET',
    path: '/teamsTemplates',
    tags: ['teamsTemplates.teamsTemplate'],
    summary: 'Get entities from teamsTemplates',
  })
  .input(
    type({
      '$top?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      '$skip?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      '$search?': type('string'),
      '$filter?': type('string'),
      '$count?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      '$orderby?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'id' | 'id desc'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
      ),
      '$select?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'id'[]").narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
      ),
      '$expand?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'*'[]").narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTeamsTemplates = os
  .route({
    method: 'POST',
    path: '/teamsTemplates',
    tags: ['teamsTemplates.teamsTemplate'],
    summary: 'Add new entity to teamsTemplates',
    successStatus: 201,
  })
  .input(MicrosoftGraphTeamsTemplateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTeamsTemplatesCount = os
  .route({
    method: 'GET',
    path: '/teamsTemplates/$count',
    summary: 'Get the number of the resource',
  })
  .input(type({ '$search?': type('string'), '$filter?': type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTeamsTemplatesTeamsTemplateId = os
  .route({
    method: 'GET',
    path: '/teamsTemplates/{teamsTemplate-id}',
    tags: ['teamsTemplates.teamsTemplate'],
    summary: 'Get entity from teamsTemplates by key',
  })
  .input(
    type({
      'teamsTemplate-id': type('string'),
      '$select?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'id'[]").narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
      ),
      '$expand?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'*'[]").narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteTeamsTemplatesTeamsTemplateId = os
  .route({
    method: 'DELETE',
    path: '/teamsTemplates/{teamsTemplate-id}',
    tags: ['teamsTemplates.teamsTemplate'],
    summary: 'Delete entity from teamsTemplates',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(type({ 'teamsTemplate-id': type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchTeamsTemplatesTeamsTemplateId = os
  .route({
    method: 'PATCH',
    path: '/teamsTemplates/{teamsTemplate-id}',
    tags: ['teamsTemplates.teamsTemplate'],
    summary: 'Update entity in teamsTemplates',
  })
  .input(type({ 'teamsTemplate-id': type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
