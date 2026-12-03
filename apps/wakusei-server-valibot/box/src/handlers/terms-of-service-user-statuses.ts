import { os } from '@orpc/server'
import * as v from 'valibot'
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
  .input(v.object({ tos_id: v.string(), user_id: v.optional(v.string()) }))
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
    v.object({
      tos: v.pipe(
        v.object({
          type: v.pipe(
            v.literal('terms_of_service'),
            v.description('The type of object.'),
            v.metadata({ examples: ['terms_of_service'] }),
          ),
          id: v.pipe(
            v.string(),
            v.description('The ID of terms of service.'),
            v.metadata({ examples: ['1232132'] }),
          ),
        }),
        v.description('The terms of service to set the status for.'),
      ),
      user: v.pipe(
        v.object({
          type: v.pipe(
            v.literal('user'),
            v.description('The type of object.'),
            v.metadata({ examples: ['user'] }),
          ),
          id: v.pipe(
            v.string(),
            v.description('The ID of user.'),
            v.metadata({ examples: ['3423423'] }),
          ),
        }),
        v.description('The user to set the status for.'),
      ),
      is_accepted: v.pipe(
        v.boolean(),
        v.description('Whether the user has accepted the terms.'),
        v.metadata({ examples: [true] }),
      ),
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
    v.object({
      terms_of_service_user_status_id: v.string(),
      is_accepted: v.pipe(
        v.boolean(),
        v.description('Whether the user has accepted the terms.'),
        v.metadata({ examples: [true] }),
      ),
    }),
  )
  .output(TermsOfServiceUserStatusSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
