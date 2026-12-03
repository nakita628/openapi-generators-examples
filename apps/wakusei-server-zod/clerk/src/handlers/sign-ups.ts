import { os } from '@orpc/server'
import * as z from 'zod'
import { SignUpSchema } from '../components'

export const getSignUpsId = os
  .route({
    method: 'GET',
    path: '/sign_ups/{id}',
    tags: ['Sign Ups'],
    summary: 'Retrieve a sign-up by ID',
    description: 'Retrieve the details of the sign-up with the given ID',
    successDescription: 'Success',
  })
  .input(z.object({ id: z.string() }))
  .output(SignUpSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchSignUpsId = os
  .route({
    method: 'PATCH',
    path: '/sign_ups/{id}',
    tags: ['Sign Ups'],
    summary: 'Update a sign-up',
    description: 'Update the sign-up with the given ID',
    successDescription: 'Success',
  })
  .input(
    z.object({
      id: z.string(),
      external_id: z
        .string()
        .nullable()
        .meta({
          description:
            'The ID of the guest attempting to sign up as used in your external systems or your previous authentication solution.\nThis will be copied to the resulting user when the sign-up is completed.',
        })
        .exactOptional(),
      custom_action: z
        .boolean()
        .nullable()
        .meta({ description: 'If true, the sign-up will be marked as a custom action.' })
        .exactOptional(),
    }),
  )
  .output(SignUpSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
