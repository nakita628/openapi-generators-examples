import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      signinId: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ examples: [1] }),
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
    z.object({
      signinId: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ examples: [1] }),
      dt: z
        .number()
        .meta({
          description: 'The original scan time in number of seconds since 1/1/1970 (GMT)',
          examples: [1593409124.23],
        })
        .exactOptional(),
      email: z
        .string()
        .meta({ description: "The person's email", examples: ['jqp@example.com'] })
        .exactOptional(),
      id: z
        .int()
        .meta({ description: 'The record id', examples: [125] })
        .exactOptional(),
      name: z.string().meta({ description: "The person's name", examples: ['John Q. Public'] }),
      phone: z
        .string()
        .meta({ description: "The person's phone number", examples: ['(111)222-3333'] }),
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
    z.object({
      signinId: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ examples: [1] }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
