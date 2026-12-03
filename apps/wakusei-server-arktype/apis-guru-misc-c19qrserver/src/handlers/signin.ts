import { os } from '@orpc/server'
import { type } from 'arktype'
import { SigninResponseSchema, SigninSchema, UserRecordSchema } from '../components'

export const postSignin = os
  .route({
    method: 'POST',
    path: '/signin',
    tags: ['Attendees signins'],
    description: 'Create a new signin record',
    successDescription: 'Success',
  })
  .input(SigninSchema)
  .output(SigninResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSigninSigninId = os
  .route({
    method: 'GET',
    path: '/signin/{signinId}',
    tags: ['Attendees signins'],
    summary: 'Retrieve the information associated with a signin record',
    description: 'Retrieve the information associated with a signin record\n',
    successDescription: 'Success',
  })
  .input(
    type({
      signinId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(SigninSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putSigninSigninId = os
  .route({
    method: 'PUT',
    path: '/signin/{signinId}',
    tags: ['Attendees signins'],
    summary: 'Update a signin record',
    description: 'Update a signin record\n',
    successDescription: 'Success',
  })
  .input(
    type({
      signinId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'dt?': type('number').describe(
        'The original scan time in number of seconds since 1/1/1970 (GMT)',
      ),
      'email?': type('string').describe("The person's email"),
      'id?': type('number.integer').describe('The record id'),
      name: type('string').describe("The person's name"),
      phone: type('string').describe("The person's phone number"),
    }),
  )
  .output(UserRecordSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSigninSigninId = os
  .route({
    method: 'DELETE',
    path: '/signin/{signinId}',
    tags: ['Attendees signins'],
    summary: 'Delete a signin record',
    description: 'Delete a signin record      \n',
    successDescription: 'Success',
  })
  .input(
    type({
      signinId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
