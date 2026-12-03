import { os } from '@orpc/server'
import { type } from 'arktype'
import { BaseIndexResponseSchema, PersonaSchema } from '../components'

export const getPersonas = os
  .route({
    method: 'GET',
    path: '/personas',
    tags: ['Persona'],
    summary: 'Get Personas',
    successDescription: 'The personas',
  })
  .input(
    type({
      'name?': type('string'),
      'count?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
      'fields?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'expand?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    }),
  )
  .output(type(BaseIndexResponseSchema).and(type({ 'items?': type(PersonaSchema).array() })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPersonasId = os
  .route({
    method: 'GET',
    path: '/personas/{id}',
    tags: ['Persona'],
    summary: 'Get Persona by id',
    successDescription: 'The Persona',
  })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'fields?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'expand?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    }),
  )
  .output(PersonaSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
