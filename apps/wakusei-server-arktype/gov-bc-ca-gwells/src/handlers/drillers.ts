import { os } from '@orpc/server'
import { type } from 'arktype'
import { PersonListSchema, PersonNameSchema } from '../components'

export const getDrillers = os
  .route({
    method: 'GET',
    path: '/drillers/',
    tags: ['drillers'],
    description: 'Returns a list of all person records',
  })
  .input(
    type({
      'search?': type('string'),
      'ordering?': type('string'),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(type(PersonListSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDrillersNames = os
  .route({
    method: 'GET',
    path: '/drillers/names/',
    tags: ['drillers'],
    description: 'Search for a person in the Register',
  })
  .input(type({ 'search?': type('string') }))
  .output(type(PersonNameSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDrillersPersonGuidFiles = os
  .route({
    method: 'GET',
    path: '/drillers/{person_guid}/files/',
    tags: ['drillers'],
    description: 'list files found for the aquifer identified in the uri',
  })
  .input(type({ person_guid: type('string') }))
  .output(
    type({
      'private?': type(type({ 'name?': 'string', 'url?': 'string' })).array(),
      'public?': type(type({ 'name?': 'string', 'url?': 'string' })).array(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
