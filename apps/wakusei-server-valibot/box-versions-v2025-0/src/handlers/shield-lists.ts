import { os } from '@orpc/server'
import * as v from 'valibot'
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
  .input(v.object({ shield_list_id: v.string() }))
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
    v.object({
      shield_list_id: v.string(),
      name: v.pipe(
        v.string(),
        v.description('The name of the shield list.'),
        v.metadata({ examples: ['My Shield List'] }),
      ),
      description: v.optional(
        v.pipe(
          v.string(),
          v.description('Optional description of Shield List.'),
          v.metadata({ examples: ['A list of things that are shielded'] }),
        ),
      ),
      content: v.intersect([
        ShieldListContentRequestSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies the type of elements in this Shield List and includes the elements themselves.\nIt is not possible to update Integration Shield Lists by Public API.',
          ),
        ),
      ]),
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
  .input(v.object({ shield_list_id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
