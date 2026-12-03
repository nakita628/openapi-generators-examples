import { oc } from '@orpc/contract'
import * as v from 'valibot'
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
      v.object({
        limit: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              '50',
            ),
            v.metadata({ examples: [10], default: 50 }),
          ),
        ),
        offset: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              '0',
            ),
            v.metadata({ examples: [50], default: 0 }),
          ),
        ),
      }),
    )
    .output(v.array(APIRequestSchema)),
  getVaults: oc
    .route({ method: 'GET', path: '/vaults', tags: ['Vaults'], summary: 'Get all Vaults' })
    .input(
      v.object({
        filter: v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['name eq "Some Vault Name"'] })),
        ),
      }),
    )
    .output(v.array(VaultSchema)),
  getVaultsVaultUuid: oc
    .route({
      method: 'GET',
      path: '/vaults/{vaultUuid}',
      tags: ['Vaults'],
      summary: 'Get Vault details and metadata',
    })
    .input(v.object({ vaultUuid: v.pipe(v.string(), v.regex(/^[\da-z]{26}$/)) }))
    .output(VaultSchema),
  getVaultsVaultUuidItems: oc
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
    .output(v.array(ItemSchema)),
  postVaultsVaultUuidItems: oc
    .route({
      method: 'POST',
      path: '/vaults/{vaultUuid}/items',
      tags: ['Items'],
      summary: 'Create a new Item',
    })
    .input(v.object({ vaultUuid: v.pipe(v.string(), v.regex(/^[\da-z]{26}$/)) }))
    .output(FullItemSchema),
  getVaultsVaultUuidItemsItemUuid: oc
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
    .output(FullItemSchema),
  putVaultsVaultUuidItemsItemUuid: oc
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
      v.object({
        vaultUuid: v.pipe(v.string(), v.regex(/^[\da-z]{26}$/)),
        itemUuid: v.pipe(v.string(), v.regex(/^[\da-z]{26}$/)),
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
      v.object({
        vaultUuid: v.pipe(v.string(), v.regex(/^[\da-z]{26}$/)),
        itemUuid: v.pipe(v.string(), v.regex(/^[\da-z]{26}$/)),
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
    .output(v.array(FileSchema)),
  getVaultsVaultUuidItemsItemUuidFilesFileUuid: oc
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
      v.object({
        name: v.string(),
        version: v.pipe(v.string(), v.description("The Connect server's version")),
        dependencies: v.optional(v.array(ServiceDependencySchema)),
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
