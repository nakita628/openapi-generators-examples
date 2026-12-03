import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  PortainerResourceControlSchema,
  ResourcecontrolsResourceControlCreatePayloadSchema,
} from '../components'

export const postResourceControls = os
  .route({
    method: 'POST',
    path: '/resource_controls',
    tags: ['resource_controls'],
    summary: 'Create a new resource control',
    description:
      'Create a new resource control to restrict access to a Docker resource.\n**Access policy**: administrator',
    successDescription: 'Success',
  })
  .input(ResourcecontrolsResourceControlCreatePayloadSchema)
  .output(PortainerResourceControlSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putResourceControlsId = os
  .route({
    method: 'PUT',
    path: '/resource_controls/{id}',
    tags: ['resource_controls'],
    summary: 'Update a resource control',
    description: 'Update a resource control\n**Access policy**: authenticated',
    successDescription: 'Success',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      AdministratorsOnly: v.optional(
        v.pipe(
          v.boolean(),
          v.description('Permit access to resource only to admins'),
          v.metadata({ examples: [true] }),
        ),
      ),
      Public: v.optional(
        v.pipe(
          v.boolean(),
          v.description('Permit access to the associated resource to any user'),
          v.metadata({ examples: [true] }),
        ),
      ),
      Teams: v.optional(
        v.pipe(
          v.array(v.pipe(v.number(), v.integer())),
          v.description('List of team identifiers with access to the associated resource'),
          v.metadata({ examples: [[7]] }),
        ),
      ),
      Users: v.optional(
        v.pipe(
          v.array(v.pipe(v.number(), v.integer())),
          v.description('List of user identifiers with access to the associated resource'),
          v.metadata({ examples: [[4]] }),
        ),
      ),
    }),
  )
  .output(PortainerResourceControlSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteResourceControlsId = os
  .route({
    method: 'DELETE',
    path: '/resource_controls/{id}',
    tags: ['resource_controls'],
    summary: 'Remove a resource control',
    description: 'Remove a resource control.\n**Access policy**: administrator',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
