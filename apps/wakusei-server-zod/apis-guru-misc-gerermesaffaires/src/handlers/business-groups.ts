import { os } from '@orpc/server'
import * as z from 'zod'
import { BusinessGroupSchema } from '../components'

export const getBusinessGroups = os
  .route({
    method: 'GET',
    path: '/business-groups',
    description: 'Returns a list of groups custom ordered by name',
    successDescription: 'A list of groups',
  })
  .input(
    z.object({
      Name: z
        .string()
        .meta({ examples: ['Dupond'] })
        .exactOptional(),
    }),
  )
  .output(z.array(BusinessGroupSchema))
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
    z.object({
      Name: z
        .string()
        .meta({ examples: ['Client Durand'] })
        .exactOptional(),
    }),
  )
  .output(
    z.object({
      Id: z
        .string()
        .meta({ examples: ['P1234'] })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchBusinessGroups = os
  .route({
    method: 'PATCH',
    path: '/business-groups',
    description: 'Modifies an object',
    successStatus: 204,
  })
  .input(
    z.object({
      Name: z
        .string()
        .meta({ examples: ['Client Durand'] })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBusinessGroupsAll = os
  .route({
    method: 'GET',
    path: '/business-groups/all',
    description: 'Returns list of groups custom for managers',
    successDescription: 'A list of groups',
  })
  .input(z.object({ Name: z.string().exactOptional() }))
  .output(z.array(BusinessGroupSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBusinessGroupsId = os
  .route({
    method: 'GET',
    path: '/business-groups/{id}',
    description: 'Returns a group',
    successDescription: 'A group',
  })
  .input(z.object({ id: z.string().meta({ examples: ['P18784'] }) }))
  .output(
    z.intersection(
      z.intersection(
        BusinessGroupSchema,
        z.object({
          Id: z
            .string()
            .meta({ examples: ['P45IHFA'] })
            .exactOptional(),
        }),
      ),
      z.object({
        ModificationDate: z
          .string()
          .meta({ examples: ['20190325125042'] })
          .exactOptional(),
      }),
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
    z.object({
      id: z.string().meta({ examples: ['P18784'] }),
      Name: z
        .string()
        .meta({ examples: ['Mon Entreprise'] })
        .exactOptional(),
      Type: z
        .enum(['private', 'enterprise', 'company', 'association'])
        .meta({ examples: ['private'] })
        .exactOptional(),
      RegistrationNumber: z
        .string()
        .meta({ examples: ['12345'] })
        .exactOptional(),
    }),
  )
  .output(
    z.array(
      z.object({
        Id: z
          .string()
          .meta({ examples: ['P12345'] })
          .exactOptional(),
        ModificationDate: z
          .string()
          .meta({ examples: ['20190325125042'] })
          .exactOptional(),
        Name: z
          .string()
          .meta({ examples: ['Mon Entreprise'] })
          .exactOptional(),
        RegistrationNumber: z
          .string()
          .meta({ examples: ['123456'] })
          .exactOptional(),
        Type: z
          .enum(['private', 'enterprise', 'company', 'association'])
          .meta({ examples: ['company'] })
          .exactOptional(),
      }),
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
    z.object({
      id: z.string().meta({ examples: ['P18784'] }),
      spaceId: z.string().meta({ examples: ['P18784'] }),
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
      z.object({
        id: z.string().meta({ examples: ['P18784'] }),
        spaceId: z.string().meta({ examples: ['P18784'] }),
        personId: z.string().meta({ examples: ['P18784'] }),
        folderId: z.string().meta({ examples: ['P18784'] }),
      }),
    )
    .output(
      z.object({
        Id: z
          .string()
          .meta({ examples: ['P1234'] })
          .exactOptional(),
      }),
    )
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
    z.object({
      id: z.string().meta({ examples: ['P18784'] }),
      spaceId: z.string().meta({ examples: ['P18784'] }),
      personId: z.string().meta({ examples: ['P18784'] }),
      folderId: z.string().meta({ examples: ['P18784'] }),
    }),
  )
  .output(
    z.object({
      Id: z
        .string()
        .meta({ examples: ['P1234'] })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
