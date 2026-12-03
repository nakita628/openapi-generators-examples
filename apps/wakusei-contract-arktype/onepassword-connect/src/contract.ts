import { oc } from '@orpc/contract'
import { type } from 'arktype'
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
      type({
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type(APIRequestSchema).array()),
  getVaults: oc
    .route({ method: 'GET', path: '/vaults', tags: ['Vaults'], summary: 'Get all Vaults' })
    .input(type({ 'filter?': type('string') }))
    .output(type(VaultSchema).array()),
  getVaultsVaultUuid: oc
    .route({
      method: 'GET',
      path: '/vaults/{vaultUuid}',
      tags: ['Vaults'],
      summary: 'Get Vault details and metadata',
    })
    .input(type({ vaultUuid: type('string').and(/^[\da-z]{26}$/) }))
    .output(VaultSchema),
  getVaultsVaultUuidItems: oc
    .route({
      method: 'GET',
      path: '/vaults/{vaultUuid}/items',
      tags: ['Items'],
      summary: 'Get all items for inside a Vault',
    })
    .input(type({ vaultUuid: type('string').and(/^[\da-z]{26}$/), 'filter?': type('string') }))
    .output(type(ItemSchema).array()),
  postVaultsVaultUuidItems: oc
    .route({
      method: 'POST',
      path: '/vaults/{vaultUuid}/items',
      tags: ['Items'],
      summary: 'Create a new Item',
    })
    .input(type({ vaultUuid: type('string').and(/^[\da-z]{26}$/) }))
    .output(FullItemSchema),
  getVaultsVaultUuidItemsItemUuid: oc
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
    .output(FullItemSchema),
  putVaultsVaultUuidItemsItemUuid: oc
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
      type({
        vaultUuid: type('string').and(/^[\da-z]{26}$/),
        itemUuid: type('string').and(/^[\da-z]{26}$/),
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
      type({
        vaultUuid: type('string').and(/^[\da-z]{26}$/),
        itemUuid: type('string').and(/^[\da-z]{26}$/),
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
      type({
        vaultUuid: type('string.uuid'),
        itemUuid: type('string.uuid'),
        'inline_files?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(type(FileSchema).array()),
  getVaultsVaultUuidItemsItemUuidFilesFileUuid: oc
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
    .output(FileSchema),
  getVaultsVaultUuidItemsItemUuidFilesFileUuidContent: oc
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
    ),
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
      type({
        name: 'string',
        version: type('string').describe("The Connect server's version"),
        'dependencies?': type(ServiceDependencySchema).array(),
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
