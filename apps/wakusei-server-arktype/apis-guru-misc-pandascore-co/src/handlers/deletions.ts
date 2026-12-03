import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  DeletionIncidentsSchema,
  IncidentModifiedAtSchema,
  TypeOverDeletionIncidentsSchema,
  VideogameOverDeletionIncidentsSchema,
} from '../components'

export const getDeletions = os
  .route({
    method: 'GET',
    path: '/deletions',
    tags: ['Incidents'],
    summary: 'List deletions',
    description: 'Get the latest deleted documents',
    successDescription: 'A list of deleted entities',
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
      'type?': TypeOverDeletionIncidentsSchema,
      'since?': IncidentModifiedAtSchema,
      'videogame?': VideogameOverDeletionIncidentsSchema,
    }),
  )
  .output(DeletionIncidentsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
