import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'AdministratorsOnly?': type('boolean').describe('Permit access to resource only to admins'),
      'Public?': type('boolean').describe('Permit access to the associated resource to any user'),
      'Teams?': type('number.integer[]').describe(
        'List of team identifiers with access to the associated resource',
      ),
      'Users?': type('number.integer[]').describe(
        'List of user identifiers with access to the associated resource',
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
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
