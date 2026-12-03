import { oc } from '@orpc/contract'
import * as z from 'zod'
import {
  APIRequestSchema,
  FileSchema,
  FullItemSchema,
  ItemSchema,
  ServiceDependencySchema,
  VaultSchema,
} from './components'

export const contract = {
  getActivity: oc
    .route({
      method: 'GET',
      path: '/activity',
      tags: ['Activity'],
      summary: 'Retrieve a list of API Requests that have been made.',
    })
    .input(
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(50)
          .meta({ examples: [10] })
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(0)
          .meta({ examples: [50] })
          .exactOptional(),
      }),
    )
    .output(z.array(APIRequestSchema)),
  getVaults: oc
    .route({ method: 'GET', path: '/vaults', tags: ['Vaults'], summary: 'Get all Vaults' })
    .input(
      z.object({
        filter: z
          .string()
          .meta({ examples: ['name eq "Some Vault Name"'] })
          .exactOptional(),
      }),
    )
    .output(z.array(VaultSchema)),
  getVaultsVaultUuid: oc
    .route({
      method: 'GET',
      path: '/vaults/{vaultUuid}',
      tags: ['Vaults'],
      summary: 'Get Vault details and metadata',
    })
    .input(z.object({ vaultUuid: z.string().regex(/^[\da-z]{26}$/) }))
    .output(VaultSchema),
  getVaultsVaultUuidItems: oc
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
    .output(z.array(ItemSchema)),
  postVaultsVaultUuidItems: oc
    .route({
      method: 'POST',
      path: '/vaults/{vaultUuid}/items',
      tags: ['Items'],
      summary: 'Create a new Item',
    })
    .input(z.object({ vaultUuid: z.string().regex(/^[\da-z]{26}$/) }))
    .output(FullItemSchema),
  getVaultsVaultUuidItemsItemUuid: oc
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
    .output(FullItemSchema),
  putVaultsVaultUuidItemsItemUuid: oc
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
    .output(FullItemSchema),
  deleteVaultsVaultUuidItemsItemUuid: oc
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
    ),
  patchVaultsVaultUuidItemsItemUuid: oc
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
    .output(FullItemSchema),
  getVaultsVaultUuidItemsItemUuidFiles: oc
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
    .output(z.array(FileSchema)),
  getVaultsVaultUuidItemsItemUuidFilesFileUuid: oc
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
    .output(FileSchema),
  getVaultsVaultUuidItemsItemUuidFilesFileUuidContent: oc
    .route({
      method: 'GET',
      path: '/vaults/{vaultUuid}/items/{itemUuid}/files/{fileUuid}/content',
      tags: ['Files'],
      summary: 'Get the content of a File',
      successDescription: 'Success',
    })
    .input(z.object({ vaultUuid: z.uuid(), itemUuid: z.uuid(), fileUuid: z.string() })),
  getHeartbeat: oc.route({
    method: 'GET',
    path: '/heartbeat',
    tags: ['Health'],
    summary: 'Ping the server for liveness',
  }),
  getHealth: oc
    .route({
      method: 'GET',
      path: '/health',
      tags: ['Health'],
      summary: 'Get state of the server and its dependencies.',
    })
    .output(
      z.object({
        name: z.string(),
        version: z.string().meta({ description: "The Connect server's version" }),
        dependencies: z.array(ServiceDependencySchema).exactOptional(),
      }),
    ),
  getMetrics: oc.route({
    method: 'GET',
    path: '/metrics',
    tags: ['Metrics'],
    summary: 'Query server for exposed Prometheus metrics',
    description: 'See Prometheus documentation for a complete data model.',
    successDescription: 'Successfully returned Prometheus metrics',
  }),
}
