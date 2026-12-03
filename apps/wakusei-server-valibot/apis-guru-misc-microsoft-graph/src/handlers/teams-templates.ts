import { os } from '@orpc/server'
import * as v from 'valibot'
import { MicrosoftGraphTeamsTemplateSchema } from '../components'

export const getTeamsTemplates = os
  .route({
    method: 'GET',
    path: '/teamsTemplates',
    tags: ['teamsTemplates.teamsTemplate'],
    summary: 'Get entities from teamsTemplates',
  })
  .input(
    v.object({
      $top: v.optional(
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
      $skip: v.optional(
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
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
      $count: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      $orderby: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['id', 'id desc'])),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      $select: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.literal('id')),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      $expand: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.literal('*')),
          v.check((input) => new Set(input).size === input.length),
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
  .input(v.object({ $search: v.optional(v.string()), $filter: v.optional(v.string()) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTeamsTemplatesTeamsTemplateId = os
  .route({
    method: 'GET',
    path: '/teamsTemplates/{teamsTemplate-id}',
    tags: ['teamsTemplates.teamsTemplate'],
    summary: 'Get entity from teamsTemplates by key',
  })
  .input(
    v.object({
      'teamsTemplate-id': v.string(),
      $select: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.literal('id')),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      $expand: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.literal('*')),
          v.check((input) => new Set(input).size === input.length),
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
  .input(v.object({ 'teamsTemplate-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchTeamsTemplatesTeamsTemplateId = os
  .route({
    method: 'PATCH',
    path: '/teamsTemplates/{teamsTemplate-id}',
    tags: ['teamsTemplates.teamsTemplate'],
    summary: 'Update entity in teamsTemplates',
  })
  .input(v.object({ 'teamsTemplate-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
