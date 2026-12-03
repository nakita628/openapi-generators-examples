import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  CreateAudienceOptionsSchema,
  CreateAudienceResponseSuccessSchema,
  GetAudienceResponseSuccessSchema,
  ListAudiencesResponseSuccessSchema,
  RemoveAudienceResponseSuccessSchema,
} from '../components'

export const getAudiences = os
  .route({
    method: 'GET',
    path: '/audiences',
    tags: ['Audiences'],
    summary: 'Retrieve a list of audiences',
    description:
      'Deprecated: Use Segments instead. These endpoints still work, but will be removed in the future.',
    deprecated: true,
  })
  .output(ListAudiencesResponseSuccessSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAudiences = os
  .route({
    method: 'POST',
    path: '/audiences',
    tags: ['Audiences'],
    summary: 'Create a list of contacts',
    description:
      'Deprecated: Use Segments instead. These endpoints still work, but will be removed in the future.',
    deprecated: true,
    successStatus: 201,
  })
  .input(CreateAudienceOptionsSchema)
  .output(CreateAudienceResponseSuccessSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAudiencesId = os
  .route({
    method: 'GET',
    path: '/audiences/{id}',
    tags: ['Audiences'],
    summary: 'Retrieve a single audience',
    description:
      'Deprecated: Use Segments instead. These endpoints still work, but will be removed in the future.',
    deprecated: true,
  })
  .input(type({ id: type('string') }))
  .output(GetAudienceResponseSuccessSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAudiencesId = os
  .route({
    method: 'DELETE',
    path: '/audiences/{id}',
    tags: ['Audiences'],
    summary: 'Remove an existing audience',
    description:
      'Deprecated: Use Segments instead. These endpoints still work, but will be removed in the future.',
    deprecated: true,
  })
  .input(type({ id: type('string') }))
  .output(RemoveAudienceResponseSuccessSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
