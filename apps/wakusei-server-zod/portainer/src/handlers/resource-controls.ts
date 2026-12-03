import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      AdministratorsOnly: z
        .boolean()
        .meta({ description: 'Permit access to resource only to admins', examples: [true] })
        .exactOptional(),
      Public: z
        .boolean()
        .meta({
          description: 'Permit access to the associated resource to any user',
          examples: [true],
        })
        .exactOptional(),
      Teams: z
        .array(z.int())
        .meta({
          description: 'List of team identifiers with access to the associated resource',
          examples: [[7]],
        })
        .exactOptional(),
      Users: z
        .array(z.int())
        .meta({
          description: 'List of user identifiers with access to the associated resource',
          examples: [[4]],
        })
        .exactOptional(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
