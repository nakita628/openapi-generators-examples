import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  CreatedResultSchema,
  FolderCreateBodySchema,
  FolderDeleteResultSchema,
  FolderNodeSchema,
  FolderUpdateBodySchema,
  FolderUpdateResultSchema,
  WritableFolderSchema,
} from '../components'

export const getFolderListFolders = os
  .route({
    method: 'GET',
    path: '/folder/listFolders',
    summary: 'List the folder tree accessible to the user',
    description:
      "Returns a hierarchical tree. Pagination ('offset'/'limit') applies to the root-level entries; X-Total-Count is the total number of root entries.",
    successDescription: 'Folder tree (empty array when the user has no accessible folder)',
  })
  .input(
    v.object({
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0, maximum: 500 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
          v.maxValue(500),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
    }),
  )
  .output(v.array(FolderNodeSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFolderWritableFolders = os
  .route({
    method: 'GET',
    path: '/folder/writableFolders',
    summary: 'List accessible folders with item and folder-management capabilities',
    description:
      "Historical name — returns ALL accessible folders. access_type, is_readonly, can_create, can_edit and can_delete describe operations on items contained in the folder. The can_*_folder fields describe folder-management UI capabilities and never replace the authoritative checks performed by POST /folder/create, PUT /folder/update and DELETE /folder/delete. Rows are ordered by 'position' (MPTT pre-order), so parent_id + level + position rebuild the exact folder hierarchy, sibling order included.",
    successDescription: 'Flat folder list',
  })
  .output(v.array(WritableFolderSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postFolderCreate = os
  .route({
    method: 'POST',
    path: '/folder/create',
    summary: 'Create a new folder',
    successStatus: 201,
    successDescription:
      'Folder created (no Location header: the API has no folder get-by-id endpoint yet; the body carries newId)',
  })
  .input(FolderCreateBodySchema)
  .output(CreatedResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putFolderUpdate = os
  .route({
    method: 'PUT',
    path: '/folder/update',
    summary: 'Update an existing folder (partial update)',
    description:
      "PUT only. Every field except 'id' is optional; unspecified fields keep their current value. 'access_rights' is not updatable here (roles-management concern). Only administrators may change deletion_protected. Personal root folders cannot be renamed or moved, and cross-domain (personal ↔ shared) moves are rejected.",
    successDescription: 'Folder updated',
  })
  .input(FolderUpdateBodySchema)
  .output(FolderUpdateResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteFolderDelete = os
  .route({
    method: 'DELETE',
    path: '/folder/delete',
    summary: 'Soft-delete a folder and its descendants',
    description:
      'DELETE only. The folder and all its descendants go to the recycle bin (restorable from Utilities → Recycled bin); contained items are soft-deleted. Personal root folders and folder id 0 cannot be deleted. The operation returns 409 when the subtree contains a deletion-protected folder or, while LAPR is enabled, an active item linked to a managed account or endpoint credential.',
    successDescription: 'Folder deleted',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(FolderDeleteResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
