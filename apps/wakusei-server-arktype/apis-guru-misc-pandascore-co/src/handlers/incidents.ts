import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  IncidentModifiedAtSchema,
  IncidentsSchema,
  TypeOverIncidentsSchema,
  VideogameOverIncidentsSchema,
} from '../components'

export const getIncidents = os
  .route({
    method: 'GET',
    path: '/incidents',
    tags: ['Incidents'],
    summary: 'List changes, additions and deletions',
    description:
      ' Get the latest updates and additions.\n\nThis endpoint only provides the latest incident for an object. It does not keep track of previous incidents.',
    successDescription: 'A list of created or updated entities',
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
      'type?': TypeOverIncidentsSchema,
      'since?': IncidentModifiedAtSchema,
      'videogame?': VideogameOverIncidentsSchema,
    }),
  )
  .output(IncidentsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
