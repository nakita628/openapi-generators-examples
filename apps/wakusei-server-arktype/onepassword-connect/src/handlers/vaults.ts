import { os } from '@orpc/server'
import { type } from 'arktype'
import { FileSchema, FullItemSchema, ItemSchema, VaultSchema } from '../components'

export const getVaults = os
  .route({ method: 'GET', path: '/vaults', tags: ['Vaults'], summary: 'Get all Vaults' })
  .input(type({ 'filter?': type('string') }))
  .output(type(VaultSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getVaultsVaultUuid = os
  .route({
    method: 'GET',
    path: '/vaults/{vaultUuid}',
    tags: ['Vaults'],
    summary: 'Get Vault details and metadata',
  })
  .input(type({ vaultUuid: type('string').and(/^[\da-z]{26}$/) }))
  .output(VaultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getVaultsVaultUuidItems = os
  .route({
    method: 'GET',
    path: '/vaults/{vaultUuid}/items',
    tags: ['Items'],
    summary: 'Get all items for inside a Vault',
  })
  .input(type({ vaultUuid: type('string').and(/^[\da-z]{26}$/), 'filter?': type('string') }))
  .output(type(ItemSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postVaultsVaultUuidItems = os
  .route({
    method: 'POST',
    path: '/vaults/{vaultUuid}/items',
    tags: ['Items'],
    summary: 'Create a new Item',
  })
  .input(type({ vaultUuid: type('string').and(/^[\da-z]{26}$/) }))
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
    type({
      vaultUuid: type('string').and(/^[\da-z]{26}$/),
      itemUuid: type('string').and(/^[\da-z]{26}$/),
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
    type({
      vaultUuid: type('string').and(/^[\da-z]{26}$/),
      itemUuid: type('string').and(/^[\da-z]{26}$/),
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
    type({
      vaultUuid: type('string').and(/^[\da-z]{26}$/),
      itemUuid: type('string').and(/^[\da-z]{26}$/),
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
    type({
      vaultUuid: type('string').and(/^[\da-z]{26}$/),
      itemUuid: type('string').and(/^[\da-z]{26}$/),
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
    type({
      vaultUuid: type('string.uuid'),
      itemUuid: type('string.uuid'),
      'inline_files?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(type(FileSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getVaultsVaultUuidItemsItemUuidFilesFileUuid = os
  .route({
    method: 'GET',
    path: '/vaults/{vaultUuid}/items/{itemUuid}/files/{fileUuid}',
    tags: ['Files'],
    summary: 'Get the details of a File',
  })
  .input(
    type({
      vaultUuid: type('string.uuid'),
      itemUuid: type('string.uuid'),
      fileUuid: type('string.uuid'),
      'inline_files?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
    type({
      vaultUuid: type('string.uuid'),
      itemUuid: type('string.uuid'),
      fileUuid: type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
