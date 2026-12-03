import { os } from '@orpc/server'
import { type } from 'arktype'
import { UserSchema } from '../components'

export const getUsers = os
  .route({ method: 'GET', path: '/users', tags: ['Users'], summary: 'Fetch a list of Users' })
  .input(type({ 'userId?': type('string') }))
  .output(type(UserSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUsers = os
  .route({ method: 'POST', path: '/users', tags: ['Users'], summary: 'Create a User' })
  .input(UserSchema)
  .output(UserSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putUsersId = os
  .route({ method: 'PUT', path: '/users/{id}', tags: ['Users'], summary: 'Update a User' })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'administrator?': type('boolean'),
      'attributes?': type({}),
      'coordinateFormat?': type('string'),
      'deviceLimit?': type('number.integer'),
      'deviceReadonly?': type('boolean'),
      'disabled?': type('boolean'),
      'email?': type('string'),
      'expirationTime?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('in IS0 8601 format. eg. `1963-11-22T18:30:00Z`'),
      'latitude?': type('number'),
      'limitCommands?': type('boolean'),
      'longitude?': type('number'),
      'map?': type('string'),
      'name?': type('string'),
      'password?': type('string'),
      'phone?': type('string'),
      'poiLayer?': type('string'),
      'readonly?': type('boolean'),
      'twelveHourFormat?': type('boolean'),
      'userLimit?': type('number.integer'),
      'zoom?': type('number.integer'),
    }),
  )
  .output(UserSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteUsersId = os
  .route({
    method: 'DELETE',
    path: '/users/{id}',
    tags: ['Users'],
    summary: 'Delete a User',
    successStatus: 204,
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
