import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  CreateRelationshipBodySchema,
  RelationshipPatchSchema,
  RelationshipSchema,
} from '../components'

export const putAdminRelationTuples = os
  .route({
    method: 'PUT',
    path: '/admin/relation-tuples',
    tags: ['relationship'],
    summary: 'Create a Relationship',
    description: 'Use this endpoint to create a relationship.',
    successStatus: 201,
    successDescription: 'relationship',
  })
  .input(CreateRelationshipBodySchema)
  .output(RelationshipSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAdminRelationTuples = os
  .route({
    method: 'DELETE',
    path: '/admin/relation-tuples',
    tags: ['relationship'],
    summary: 'Delete Relationships',
    description: 'Use this endpoint to delete relationships',
    successStatus: 204,
    successDescription:
      'Empty responses are sent when, for example, resources are deleted. The HTTP status code for empty responses is typically 204.',
  })
  .input(
    type({
      'namespace?': type('string'),
      'object?': type('string'),
      'relation?': type('string'),
      'subject_id?': type('string'),
      'subject_set.namespace?': type('string'),
      'subject_set.object?': type('string'),
      'subject_set.relation?': type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchAdminRelationTuples = os
  .route({
    method: 'PATCH',
    path: '/admin/relation-tuples',
    tags: ['relationship'],
    summary: 'Patch Multiple Relationships',
    description: 'Use this endpoint to patch one or more relationships.',
    successStatus: 204,
    successDescription:
      'Empty responses are sent when, for example, resources are deleted. The HTTP status code for empty responses is typically 204.',
  })
  .input(type(RelationshipPatchSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })
