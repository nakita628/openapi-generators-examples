import { os } from '@orpc/server'
import * as z from 'zod'
import { TermsOfServiceUserStatusSchema, TermsOfServiceUserStatusesSchema } from '../components'

export const getTermsOfServiceUserStatuses = os
  .route({
    method: 'GET',
    path: '/terms_of_service_user_statuses',
    tags: ['Terms of service user statuses'],
    summary: 'List terms of service user statuses',
    description:
      'Retrieves an overview of users and their status for a\nterms of service, including Whether they have accepted\nthe terms and when.',
    successDescription: 'Returns a list of terms of service statuses.',
  })
  .input(z.object({ tos_id: z.string(), user_id: z.string().exactOptional() }))
  .output(TermsOfServiceUserStatusesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTermsOfServiceUserStatuses = os
  .route({
    method: 'POST',
    path: '/terms_of_service_user_statuses',
    tags: ['Terms of service user statuses'],
    summary: 'Create terms of service status for new user',
    description: 'Sets the status for a terms of service for a user.',
    successStatus: 201,
    successDescription: 'Returns a terms of service status object.',
  })
  .input(
    z.object({
      tos: z
        .object({
          type: z
            .literal('terms_of_service')
            .meta({ description: 'The type of object.', examples: ['terms_of_service'] }),
          id: z
            .string()
            .meta({ description: 'The ID of terms of service.', examples: ['1232132'] }),
        })
        .meta({ description: 'The terms of service to set the status for.' }),
      user: z
        .object({
          type: z.literal('user').meta({ description: 'The type of object.', examples: ['user'] }),
          id: z.string().meta({ description: 'The ID of user.', examples: ['3423423'] }),
        })
        .meta({ description: 'The user to set the status for.' }),
      is_accepted: z
        .boolean()
        .meta({ description: 'Whether the user has accepted the terms.', examples: [true] }),
    }),
  )
  .output(TermsOfServiceUserStatusSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putTermsOfServiceUserStatusesTermsOfServiceUserStatusId = os
  .route({
    method: 'PUT',
    path: '/terms_of_service_user_statuses/{terms_of_service_user_status_id}',
    tags: ['Terms of service user statuses'],
    summary: 'Update terms of service status for existing user',
    description: 'Updates the status for a terms of service for a user.',
    successDescription: 'Returns the updated terms of service status object.',
  })
  .input(
    z.object({
      terms_of_service_user_status_id: z.string(),
      is_accepted: z
        .boolean()
        .meta({ description: 'Whether the user has accepted the terms.', examples: [true] }),
    }),
  )
  .output(TermsOfServiceUserStatusSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
