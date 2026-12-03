import { os } from '@orpc/server'
import * as z from 'zod'
import { FileSchema, FullItemSchema, ItemSchema, VaultSchema } from '../components'

export const getVaults = os
  .route({ method: 'GET', path: '/vaults', tags: ['Vaults'], summary: 'Get all Vaults' })
  .input(
    z.object({
      filter: z
        .string()
        .meta({ examples: ['name eq "Some Vault Name"'] })
        .exactOptional(),
    }),
  )
  .output(z.array(VaultSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getVaultsVaultUuid = os
  .route({
    method: 'GET',
    path: '/vaults/{vaultUuid}',
    tags: ['Vaults'],
    summary: 'Get Vault details and metadata',
  })
  .input(z.object({ vaultUuid: z.string().regex(/^[\da-z]{26}$/) }))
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
    z.object({
      vaultUuid: z.string().regex(/^[\da-z]{26}$/),
      filter: z
        .string()
        .meta({ examples: ['title eq "Some Item Name"'] })
        .exactOptional(),
    }),
  )
  .output(z.array(ItemSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postVaultsVaultUuidItems = os
  .route({
    method: 'POST',
    path: '/vaults/{vaultUuid}/items',
    tags: ['Items'],
    summary: 'Create a new Item',
  })
  .input(z.object({ vaultUuid: z.string().regex(/^[\da-z]{26}$/) }))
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
    z.object({
      vaultUuid: z.string().regex(/^[\da-z]{26}$/),
      itemUuid: z.string().regex(/^[\da-z]{26}$/),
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
    z.object({
      vaultUuid: z.string().regex(/^[\da-z]{26}$/),
      itemUuid: z.string().regex(/^[\da-z]{26}$/),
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
    z.object({
      vaultUuid: z.string().regex(/^[\da-z]{26}$/),
      itemUuid: z.string().regex(/^[\da-z]{26}$/),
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
    z.object({
      vaultUuid: z.string().regex(/^[\da-z]{26}$/),
      itemUuid: z.string().regex(/^[\da-z]{26}$/),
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
    z.object({
      vaultUuid: z.uuid(),
      itemUuid: z.uuid(),
      inline_files: z
        .stringbool()
        .meta({ examples: [true] })
        .exactOptional(),
    }),
  )
  .output(z.array(FileSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getVaultsVaultUuidItemsItemUuidFilesFileUuid = os
  .route({
    method: 'GET',
    path: '/vaults/{vaultUuid}/items/{itemUuid}/files/{fileUuid}',
    tags: ['Files'],
    summary: 'Get the details of a File',
  })
  .input(
    z.object({
      vaultUuid: z.uuid(),
      itemUuid: z.uuid(),
      fileUuid: z.uuid(),
      inline_files: z
        .stringbool()
        .meta({ examples: [true] })
        .exactOptional(),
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
  .input(z.object({ vaultUuid: z.uuid(), itemUuid: z.uuid(), fileUuid: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
