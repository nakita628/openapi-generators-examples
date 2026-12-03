import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      signinId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.metadata({ examples: [1] }),
      ),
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
    v.object({
      signinId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.metadata({ examples: [1] }),
      ),
      dt: v.optional(
        v.pipe(
          v.number(),
          v.description('The original scan time in number of seconds since 1/1/1970 (GMT)'),
          v.metadata({ examples: [1593409124.23] }),
        ),
      ),
      email: v.optional(
        v.pipe(
          v.string(),
          v.description("The person's email"),
          v.metadata({ examples: ['jqp@example.com'] }),
        ),
      ),
      id: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('The record id'),
          v.metadata({ examples: [125] }),
        ),
      ),
      name: v.pipe(
        v.string(),
        v.description("The person's name"),
        v.metadata({ examples: ['John Q. Public'] }),
      ),
      phone: v.pipe(
        v.string(),
        v.description("The person's phone number"),
        v.metadata({ examples: ['(111)222-3333'] }),
      ),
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
    v.object({
      signinId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.metadata({ examples: [1] }),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
