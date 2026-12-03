import { os } from '@orpc/server'
import * as v from 'valibot'
import { CollectionAliasSchema, CollectionAliasesResponseSchema } from '../components'

export const getAliases = os
  .route({
    method: 'GET',
    path: '/aliases',
    tags: ['collections'],
    summary: 'List all aliases',
    description: 'List all aliases and the corresponding collections that they map to.',
    successDescription: 'List of all collection aliases',
  })
  .output(CollectionAliasesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAliasesAliasName = os
  .route({
    method: 'GET',
    path: '/aliases/{aliasName}',
    tags: ['collections'],
    summary: 'Retrieve an alias',
    description: 'Find out which collection an alias points to by fetching it',
    successDescription: 'Collection alias fetched',
  })
  .input(v.object({ aliasName: v.string() }))
  .output(CollectionAliasSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAliasesAliasName = os
  .route({
    method: 'PUT',
    path: '/aliases/{aliasName}',
    tags: ['collections'],
    summary: 'Create or update a collection alias',
    description:
      "Create or update a collection alias. An alias is a virtual collection name that points to a real collection. If you're familiar with symbolic links on Linux, it's very similar to that. Aliases are useful when you want to reindex your data in the background on a new collection and switch your application to it without any changes to your code.",
    successDescription: 'The collection alias was created/updated',
  })
  .input(
    v.object({
      aliasName: v.string(),
      collection_name: v.pipe(
        v.string(),
        v.description('Name of the collection you wish to map the alias to'),
      ),
    }),
  )
  .output(CollectionAliasSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAliasesAliasName = os
  .route({
    method: 'DELETE',
    path: '/aliases/{aliasName}',
    tags: ['collections'],
    summary: 'Delete an alias',
    successDescription: 'Collection alias was deleted',
  })
  .input(v.object({ aliasName: v.string() }))
  .output(CollectionAliasSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
