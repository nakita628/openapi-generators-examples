import { os } from '@orpc/server'
import * as v from 'valibot'
import { FileSchema, FullItemSchema, ItemSchema, VaultSchema } from '../components'

export const getVaults = os
  .route({ method: 'GET', path: '/vaults', tags: ['Vaults'], summary: 'Get all Vaults' })
  .input(
    v.object({
      filter: v.optional(
        v.pipe(v.string(), v.metadata({ examples: ['name eq "Some Vault Name"'] })),
      ),
    }),
  )
  .output(v.array(VaultSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getVaultsVaultUuid = os
  .route({
    method: 'GET',
    path: '/vaults/{vaultUuid}',
    tags: ['Vaults'],
    summary: 'Get Vault details and metadata',
  })
  .input(v.object({ vaultUuid: v.pipe(v.string(), v.regex(/^[\da-z]{26}$/)) }))
  .output(VaultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getVaultsVaultUuidItems = os
  .route({
    method: 'GET',
    path: '/vaults/{vaultUuid}/items',
    tags: ['Items'],
    summary: 'Get all items for inside a Vault',
  })
  .input(
    v.object({
      vaultUuid: v.pipe(v.string(), v.regex(/^[\da-z]{26}$/)),
      filter: v.optional(
        v.pipe(v.string(), v.metadata({ examples: ['title eq "Some Item Name"'] })),
      ),
    }),
  )
  .output(v.array(ItemSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postVaultsVaultUuidItems = os
  .route({
    method: 'POST',
    path: '/vaults/{vaultUuid}/items',
    tags: ['Items'],
    summary: 'Create a new Item',
  })
  .input(v.object({ vaultUuid: v.pipe(v.string(), v.regex(/^[\da-z]{26}$/)) }))
  .output(FullItemSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getVaultsVaultUuidItemsItemUuid = os
  .route({
    method: 'GET',
    path: '/vaults/{vaultUuid}/items/{itemUuid}',
    tags: ['Items'],
    summary: 'Get the details of an Item',
  })
  .input(
    v.object({
      vaultUuid: v.pipe(v.string(), v.regex(/^[\da-z]{26}$/)),
      itemUuid: v.pipe(v.string(), v.regex(/^[\da-z]{26}$/)),
    }),
  )
  .output(FullItemSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putVaultsVaultUuidItemsItemUuid = os
  .route({
    method: 'PUT',
    path: '/vaults/{vaultUuid}/items/{itemUuid}',
    tags: ['Items'],
    summary: 'Update an Item',
  })
  .input(
    v.object({
      vaultUuid: v.pipe(v.string(), v.regex(/^[\da-z]{26}$/)),
      itemUuid: v.pipe(v.string(), v.regex(/^[\da-z]{26}$/)),
    }),
  )
  .output(FullItemSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteVaultsVaultUuidItemsItemUuid = os
  .route({
    method: 'DELETE',
    path: '/vaults/{vaultUuid}/items/{itemUuid}',
    tags: ['Items'],
    summary: 'Delete an Item',
    successStatus: 204,
    successDescription: 'Successfully deleted an item',
  })
  .input(
    v.object({
      vaultUuid: v.pipe(v.string(), v.regex(/^[\da-z]{26}$/)),
      itemUuid: v.pipe(v.string(), v.regex(/^[\da-z]{26}$/)),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchVaultsVaultUuidItemsItemUuid = os
  .route({
    method: 'PATCH',
    path: '/vaults/{vaultUuid}/items/{itemUuid}',
    tags: ['Items'],
    summary: 'Update a subset of Item attributes',
    description:
      "Applies a modified [RFC6902 JSON Patch](https://tools.ietf.org/html/rfc6902) document to an Item or ItemField. This endpoint only supports `add`, `remove` and `replace` operations.\n\nWhen modifying a specific ItemField, the ItemField's ID in the `path` attribute of the operation object: `/fields/{fieldId}`\n",
    successDescription:
      'OK - Item updated. If no Patch operations were provided, Item is unmodified.',
  })
  .input(
    v.object({
      vaultUuid: v.pipe(v.string(), v.regex(/^[\da-z]{26}$/)),
      itemUuid: v.pipe(v.string(), v.regex(/^[\da-z]{26}$/)),
    }),
  )
  .output(FullItemSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getVaultsVaultUuidItemsItemUuidFiles = os
  .route({
    method: 'GET',
    path: '/vaults/{vaultUuid}/items/{itemUuid}/files',
    tags: ['Files'],
    summary: 'Get all the files inside an Item',
  })
  .input(
    v.object({
      vaultUuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      itemUuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      inline_files: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          v.metadata({ examples: [true] }),
        ),
      ),
    }),
  )
  .output(v.array(FileSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getVaultsVaultUuidItemsItemUuidFilesFileUuid = os
  .route({
    method: 'GET',
    path: '/vaults/{vaultUuid}/items/{itemUuid}/files/{fileUuid}',
    tags: ['Files'],
    summary: 'Get the details of a File',
  })
  .input(
    v.object({
      vaultUuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      itemUuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      fileUuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      inline_files: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          v.metadata({ examples: [true] }),
        ),
      ),
    }),
  )
  .output(FileSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getVaultsVaultUuidItemsItemUuidFilesFileUuidContent = os
  .route({
    method: 'GET',
    path: '/vaults/{vaultUuid}/items/{itemUuid}/files/{fileUuid}/content',
    tags: ['Files'],
    summary: 'Get the content of a File',
    successDescription: 'Success',
  })
  .input(
    v.object({
      vaultUuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      itemUuid: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      fileUuid: v.string(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
