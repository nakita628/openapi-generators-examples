import { os } from '@orpc/server'
import { type } from 'arktype'
import { TaskSchema, TermsOfServiceSchema, TermsOfServicesSchema } from '../components'

export const getTermsOfServices = os
  .route({
    method: 'GET',
    path: '/terms_of_services',
    tags: ['Terms of service'],
    summary: 'List terms of services',
    description: 'Returns the current terms of service text and settings\nfor the enterprise.',
    successDescription:
      'Returns a collection of terms of service text and settings for the\nenterprise.',
  })
  .input(type({ 'tos_type?': type("'external' | 'managed'") }))
  .output(TermsOfServicesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTermsOfServices = os
  .route({
    method: 'POST',
    path: '/terms_of_services',
    tags: ['Terms of service'],
    summary: 'Create terms of service',
    description: 'Creates a terms of service for a given enterprise\nand type of user.',
    successDescription: 'Returns a new task object',
  })
  .input(
    type({
      status: type("'enabled' | 'disabled'").describe('Whether this terms of service is active.'),
      text: type('string').describe(
        'The terms of service text to display to users.\n\nThe text can be set to empty if the `status` is set to `disabled`.',
      ),
      'tos_type?': type("'external' | 'managed'").describe(
        'The type of user to set the terms of\nservice for.',
      ),
    }),
  )
  .output(TaskSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTermsOfServicesTermsOfServiceId = os
  .route({
    method: 'GET',
    path: '/terms_of_services/{terms_of_service_id}',
    tags: ['Terms of service'],
    summary: 'Get terms of service',
    description: 'Fetches a specific terms of service.',
    successDescription: 'Returns a terms of service object.',
  })
  .input(type({ terms_of_service_id: type('string') }))
  .output(TermsOfServiceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putTermsOfServicesTermsOfServiceId = os
  .route({
    method: 'PUT',
    path: '/terms_of_services/{terms_of_service_id}',
    tags: ['Terms of service'],
    summary: 'Update terms of service',
    description: 'Updates a specific terms of service.',
    successDescription: 'Returns an updated terms of service object.',
  })
  .input(
    type({
      terms_of_service_id: type('string'),
      status: type("'enabled' | 'disabled'").describe('Whether this terms of service is active.'),
      text: type('string').describe(
        'The terms of service text to display to users.\n\nThe text can be set to empty if the `status` is set to `disabled`.',
      ),
    }),
  )
  .output(TermsOfServiceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
