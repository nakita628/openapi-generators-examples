import { os } from '@orpc/server'
import { type } from 'arktype'
import { BusinessGroupSchema } from '../components'

export const getBusinessGroups = os
  .route({
    method: 'GET',
    path: '/business-groups',
    description: 'Returns a list of groups custom ordered by name',
    successDescription: 'A list of groups',
  })
  .input(type({ 'Name?': type('string') }))
  .output(type(BusinessGroupSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postBusinessGroups = os
  .route({
    method: 'POST',
    path: '/business-groups',
    description: 'Adds a group (only for managers and ADN collaborators)',
    successStatus: 201,
    successDescription: 'Id of group created',
  })
  .input(type({ 'Name?': 'string' }))
  .output(type({ 'Id?': 'string' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchBusinessGroups = os
  .route({
    method: 'PATCH',
    path: '/business-groups',
    description: 'Modifies an object',
    successStatus: 204,
  })
  .input(type({ 'Name?': 'string' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBusinessGroupsAll = os
  .route({
    method: 'GET',
    path: '/business-groups/all',
    description: 'Returns list of groups custom for managers',
    successDescription: 'A list of groups',
  })
  .input(type({ 'Name?': type('string') }))
  .output(type(BusinessGroupSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBusinessGroupsId = os
  .route({
    method: 'GET',
    path: '/business-groups/{id}',
    description: 'Returns a group',
    successDescription: 'A group',
  })
  .input(type({ id: type('string') }))
  .output(
    type(type(BusinessGroupSchema).and(type({ 'Id?': 'string' }))).and(
      type({ 'ModificationDate?': 'string' }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBusinessGroupsIdSpaces = os
  .route({
    method: 'GET',
    path: '/business-groups/{id}/spaces',
    description: 'Returns spaces of the business group with id',
    successDescription: 'A list of Spaces',
  })
  .input(
    type({
      id: type('string'),
      'Name?': type('string'),
      'Type?': type("'private' | 'enterprise' | 'company' | 'association'"),
      'RegistrationNumber?': type('string'),
    }),
  )
  .output(
    type(
      type({
        'Id?': 'string',
        'ModificationDate?': 'string',
        'Name?': 'string',
        'RegistrationNumber?': 'string',
        'Type?': "'private' | 'enterprise' | 'company' | 'association'",
      }),
    ).array(),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteBusinessGroupsIdSpacesSpaceId = os
  .route({
    method: 'DELETE',
    path: '/business-groups/{id}/spaces/{spaceId}',
    description: 'Remove a customer space from partner',
    successStatus: 204,
  })
  .input(type({ id: type('string'), spaceId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postBusinessGroupsIdSpacesSpaceIdLegalEntitiesPersonIdCustomersFolderIdGuestInSpace =
  os
    .route({
      method: 'POST',
      path: '/business-groups/{id}/spaces/{spaceId}/legal-entities/{personId}/customers/{folderId}/guest-in-space',
      description: 'send an invitation to manager the private space of personId',
      successStatus: 201,
      successDescription: 'Id of space created',
    })
    .input(
      type({
        id: type('string'),
        spaceId: type('string'),
        personId: type('string'),
        folderId: type('string'),
      }),
    )
    .output(type({ 'Id?': 'string' }))
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postBusinessGroupsIdSpacesSpaceIdLegalEntitiesPersonIdCustomersFolderIdSpaces = os
  .route({
    method: 'POST',
    path: '/business-groups/{id}/spaces/{spaceId}/legal-entities/{personId}/customers/{folderId}/spaces',
    description: 'Add a Space in a group',
    successStatus: 201,
    successDescription: 'Id of space created',
  })
  .input(
    type({
      id: type('string'),
      spaceId: type('string'),
      personId: type('string'),
      folderId: type('string'),
    }),
  )
  .output(type({ 'Id?': 'string' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
