import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  AdditionIncidentsSchema,
  IncidentModifiedAtSchema,
  TypeOverAdditionIncidentsSchema,
  VideogameOverAdditionIncidentsSchema,
} from '../components'

export const getAdditions = os
  .route({
    method: 'GET',
    path: '/additions',
    tags: ['Incidents'],
    summary: 'List additions',
    description: 'Get the latest additions.\n\nThis endpoint only shows unchanged objects.',
    successDescription: 'A list of created entities',
  })
  .input(
    type({
      'page?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= 1'),
          type({
            'number?': type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= 1'),
            'size?': type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= 1 & number.integer <= 100'),
            '+': 'reject',
          }),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'type?': TypeOverAdditionIncidentsSchema,
      'since?': IncidentModifiedAtSchema,
      'videogame?': VideogameOverAdditionIncidentsSchema,
    }),
  )
  .output(AdditionIncidentsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
