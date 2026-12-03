import { os } from '@orpc/server'
import * as z from 'zod'
import {
  ShieldListContentRequestSchema,
  ShieldListSchema,
  ShieldListsCreateSchema,
  ShieldListsSchema,
} from '../components'

export const getShieldLists = os
  .route({
    method: 'GET',
    path: '/shield_lists',
    tags: ['Shield lists'],
    summary: 'Get all shield lists in enterprise',
    description: 'Retrieves all shield lists in the enterprise.',
    successDescription: 'Returns the list of shield list objects.',
  })
  .output(ShieldListsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postShieldLists = os
  .route({
    method: 'POST',
    path: '/shield_lists',
    tags: ['Shield lists'],
    summary: 'Create shield list',
    description: 'Creates a shield list.',
    successDescription: 'Returns the shield list object.',
  })
  .input(ShieldListsCreateSchema)
  .output(ShieldListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getShieldListsShieldListId = os
  .route({
    method: 'GET',
    path: '/shield_lists/{shield_list_id}',
    tags: ['Shield lists'],
    summary: 'Get single shield list by shield list id',
    description: 'Retrieves a single shield list by its ID.',
    successDescription: 'Returns the shield list object.',
  })
  .input(z.object({ shield_list_id: z.string() }))
  .output(ShieldListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putShieldListsShieldListId = os
  .route({
    method: 'PUT',
    path: '/shield_lists/{shield_list_id}',
    tags: ['Shield lists'],
    summary: 'Update shield list',
    description: 'Updates a shield list.',
    successDescription: 'Returns the shield list object.',
  })
  .input(
    z.object({
      shield_list_id: z.string(),
      name: z
        .string()
        .meta({ description: 'The name of the shield list.', examples: ['My Shield List'] }),
      description: z
        .string()
        .meta({
          description: 'Optional description of Shield List.',
          examples: ['A list of things that are shielded'],
        })
        .exactOptional(),
      content: z.intersection(
        ShieldListContentRequestSchema,
        z
          .any()
          .meta({
            description:
              'Specifies the type of elements in this Shield List and includes the elements themselves.\nIt is not possible to update Integration Shield Lists by Public API.',
          }),
      ),
    }),
  )
  .output(ShieldListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteShieldListsShieldListId = os
  .route({
    method: 'DELETE',
    path: '/shield_lists/{shield_list_id}',
    tags: ['Shield lists'],
    summary: 'Delete single shield list by shield list id',
    description: 'Delete a single shield list by its ID.',
    successStatus: 204,
    successDescription: 'Shield List correctly removed. No content in response.',
  })
  .input(z.object({ shield_list_id: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
