import { os } from '@orpc/server'
import * as v from 'valibot'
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
  .input(v.object({ tos_type: v.optional(v.picklist(['external', 'managed'])) }))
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
    v.object({
      status: v.pipe(
        v.picklist(['enabled', 'disabled']),
        v.description('Whether this terms of service is active.'),
        v.metadata({ examples: ['enabled'] }),
      ),
      text: v.pipe(
        v.string(),
        v.description(
          'The terms of service text to display to users.\n\nThe text can be set to empty if the `status` is set to `disabled`.',
        ),
        v.metadata({ examples: ['By collaborating on this file you are accepting...'] }),
      ),
      tos_type: v.optional(
        v.pipe(
          v.picklist(['external', 'managed']),
          v.description('The type of user to set the terms of\nservice for.'),
          v.metadata({ examples: ['managed'] }),
        ),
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
  .input(v.object({ terms_of_service_id: v.string() }))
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
    v.object({
      terms_of_service_id: v.string(),
      status: v.pipe(
        v.picklist(['enabled', 'disabled']),
        v.description('Whether this terms of service is active.'),
        v.metadata({ examples: ['enabled'] }),
      ),
      text: v.pipe(
        v.string(),
        v.description(
          'The terms of service text to display to users.\n\nThe text can be set to empty if the `status` is set to `disabled`.',
        ),
        v.metadata({ examples: ['By collaborating on this file you are accepting...'] }),
      ),
    }),
  )
  .output(TermsOfServiceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
