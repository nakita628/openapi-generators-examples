import { os } from '@orpc/server'
import { type } from 'arktype'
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
  .input(type({ tos_id: type('string'), 'user_id?': type('string') }))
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
    type({
      tos: type({
        type: type("'terms_of_service'").describe('The type of object.'),
        id: type('string').describe('The ID of terms of service.'),
      }).describe('The terms of service to set the status for.'),
      user: type({
        type: type("'user'").describe('The type of object.'),
        id: type('string').describe('The ID of user.'),
      }).describe('The user to set the status for.'),
      is_accepted: type('boolean').describe('Whether the user has accepted the terms.'),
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
    type({
      terms_of_service_user_status_id: type('string'),
      is_accepted: type('boolean').describe('Whether the user has accepted the terms.'),
    }),
  )
  .output(TermsOfServiceUserStatusSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
