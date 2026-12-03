import { os } from '@orpc/server'
import * as v from 'valibot'
import { BusinessGroupSchema } from '../components'

export const getBusinessGroups = os
  .route({
    method: 'GET',
    path: '/business-groups',
    description: 'Returns a list of groups custom ordered by name',
    successDescription: 'A list of groups',
  })
  .input(v.object({ Name: v.optional(v.pipe(v.string(), v.metadata({ examples: ['Dupond'] }))) }))
  .output(v.array(BusinessGroupSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postBusinessGroups = os
  .route({
    method: 'POST',
    path: '/business-groups',
    description: 'Adds a group (only for managers and ADN collaborators)',
    successStatus: 201,
    successDescription: 'Id of group created',
  })
  .input(
    v.partial(v.object({ Name: v.pipe(v.string(), v.metadata({ examples: ['Client Durand'] })) })),
  )
  .output(v.partial(v.object({ Id: v.pipe(v.string(), v.metadata({ examples: ['P1234'] })) })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchBusinessGroups = os
  .route({
    method: 'PATCH',
    path: '/business-groups',
    description: 'Modifies an object',
    successStatus: 204,
  })
  .input(
    v.partial(v.object({ Name: v.pipe(v.string(), v.metadata({ examples: ['Client Durand'] })) })),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBusinessGroupsAll = os
  .route({
    method: 'GET',
    path: '/business-groups/all',
    description: 'Returns list of groups custom for managers',
    successDescription: 'A list of groups',
  })
  .input(v.object({ Name: v.optional(v.string()) }))
  .output(v.array(BusinessGroupSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBusinessGroupsId = os
  .route({
    method: 'GET',
    path: '/business-groups/{id}',
    description: 'Returns a group',
    successDescription: 'A group',
  })
  .input(v.object({ id: v.pipe(v.string(), v.metadata({ examples: ['P18784'] })) }))
  .output(
    v.intersect([
      BusinessGroupSchema,
      v.partial(v.object({ Id: v.pipe(v.string(), v.metadata({ examples: ['P45IHFA'] })) })),
      v.partial(
        v.object({
          ModificationDate: v.pipe(v.string(), v.metadata({ examples: ['20190325125042'] })),
        }),
      ),
    ]),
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
    v.object({
      id: v.pipe(v.string(), v.metadata({ examples: ['P18784'] })),
      Name: v.optional(v.pipe(v.string(), v.metadata({ examples: ['Mon Entreprise'] }))),
      Type: v.optional(
        v.pipe(
          v.picklist(['private', 'enterprise', 'company', 'association']),
          v.metadata({ examples: ['private'] }),
        ),
      ),
      RegistrationNumber: v.optional(v.pipe(v.string(), v.metadata({ examples: ['12345'] }))),
    }),
  )
  .output(
    v.array(
      v.partial(
        v.object({
          Id: v.pipe(v.string(), v.metadata({ examples: ['P12345'] })),
          ModificationDate: v.pipe(v.string(), v.metadata({ examples: ['20190325125042'] })),
          Name: v.pipe(v.string(), v.metadata({ examples: ['Mon Entreprise'] })),
          RegistrationNumber: v.pipe(v.string(), v.metadata({ examples: ['123456'] })),
          Type: v.pipe(
            v.picklist(['private', 'enterprise', 'company', 'association']),
            v.metadata({ examples: ['company'] }),
          ),
        }),
      ),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteBusinessGroupsIdSpacesSpaceId = os
  .route({
    method: 'DELETE',
    path: '/business-groups/{id}/spaces/{spaceId}',
    description: 'Remove a customer space from partner',
    successStatus: 204,
  })
  .input(
    v.object({
      id: v.pipe(v.string(), v.metadata({ examples: ['P18784'] })),
      spaceId: v.pipe(v.string(), v.metadata({ examples: ['P18784'] })),
    }),
  )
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
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['P18784'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P18784'] })),
        personId: v.pipe(v.string(), v.metadata({ examples: ['P18784'] })),
        folderId: v.pipe(v.string(), v.metadata({ examples: ['P18784'] })),
      }),
    )
    .output(v.partial(v.object({ Id: v.pipe(v.string(), v.metadata({ examples: ['P1234'] })) })))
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
    v.object({
      id: v.pipe(v.string(), v.metadata({ examples: ['P18784'] })),
      spaceId: v.pipe(v.string(), v.metadata({ examples: ['P18784'] })),
      personId: v.pipe(v.string(), v.metadata({ examples: ['P18784'] })),
      folderId: v.pipe(v.string(), v.metadata({ examples: ['P18784'] })),
    }),
  )
  .output(v.partial(v.object({ Id: v.pipe(v.string(), v.metadata({ examples: ['P1234'] })) })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
