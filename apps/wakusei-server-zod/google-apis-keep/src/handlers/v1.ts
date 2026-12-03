import { os } from '@orpc/server'
import * as z from 'zod'
import {
  AttachmentSchema,
  BatchCreatePermissionsResponseSchema,
  CreatePermissionRequestSchema,
  EmptySchema,
  ListNotesResponseSchema,
  NoteSchema,
  PermissionSchema,
  SectionSchema,
} from '../components'

export const getV1Notes = os
  .route({
    method: 'GET',
    path: '/v1/notes',
    tags: ['notes'],
    description:
      "Lists notes. Every list call returns a page of results with `page_size` as the upper bound of returned items. A `page_size` of zero allows the server to choose the upper bound. The ListNotesResponse contains at most `page_size` entries. If there are more things left to list, it provides a `next_page_token` value. (Page tokens are opaque values.) To get the next page of results, copy the result's `next_page_token` into the next request's `page_token`. Repeat until the `next_page_token` returned with a page of results is empty. ListNotes return consistent results in the face of concurrent changes, or signals that it cannot with an ABORTED error.",
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
      filter: z.string().exactOptional(),
      pageSize: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      pageToken: z.string().exactOptional(),
    }),
  )
  .output(ListNotesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1Notes = os
  .route({
    method: 'POST',
    path: '/v1/notes',
    tags: ['notes'],
    description: 'Creates a new note.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
      attachments: z
        .array(AttachmentSchema)
        .meta({
          description: 'Output only. The attachments attached to this note.',
          readOnly: true,
        })
        .exactOptional(),
      body: SectionSchema.exactOptional(),
      createTime: z
        .string()
        .meta({ description: 'Output only. When this note was created.', readOnly: true })
        .exactOptional(),
      name: z
        .string()
        .meta({
          description:
            'Output only. The resource name of this note. See general note on identifiers in KeepService.',
          readOnly: true,
        })
        .exactOptional(),
      permissions: z
        .array(PermissionSchema)
        .meta({
          description:
            'Output only. The list of permissions set on the note. Contains at least one entry for the note owner.',
          readOnly: true,
        })
        .exactOptional(),
      title: z
        .string()
        .meta({ description: 'The title of the note. Length must be less than 1,000 characters.' })
        .exactOptional(),
      trashTime: z
        .string()
        .meta({
          description:
            'Output only. When this note was trashed. If `trashed`, the note is eventually deleted. If the note is not trashed, this field is not set (and the trashed field is `false`).',
          readOnly: true,
        })
        .exactOptional(),
      trashed: z
        .boolean()
        .meta({
          description:
            'Output only. `true` if this note has been trashed. If trashed, the note is eventually deleted.',
          readOnly: true,
        })
        .exactOptional(),
      updateTime: z
        .string()
        .meta({ description: 'Output only. When this note was last modified.', readOnly: true })
        .exactOptional(),
    }),
  )
  .output(NoteSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1Name = os
  .route({
    method: 'GET',
    path: '/v1/{name}',
    tags: ['notes'],
    description: 'Gets a note.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      name: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
      mimeType: z.string().exactOptional(),
    }),
  )
  .output(NoteSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1Name = os
  .route({
    method: 'DELETE',
    path: '/v1/{name}',
    tags: ['notes'],
    description:
      'Deletes a note. Caller must have the `OWNER` role on the note to delete. Deleting a note removes the resource immediately and cannot be undone. Any collaborators will lose access to the note.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      name: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
    }),
  )
  .output(EmptySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ParentPermissionsBatchCreate = os
  .route({
    method: 'POST',
    path: '/v1/{parent}/permissions:batchCreate',
    tags: ['notes'],
    description:
      'Creates one or more permissions on the note. Only permissions with the `WRITER` role may be created. If adding any permission fails, then the entire request fails and no changes are made.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      parent: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
      requests: z
        .array(CreatePermissionRequestSchema)
        .meta({ description: 'The request message specifying the resources to create.' })
        .exactOptional(),
    }),
  )
  .output(BatchCreatePermissionsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ParentPermissionsBatchDelete = os
  .route({
    method: 'POST',
    path: '/v1/{parent}/permissions:batchDelete',
    tags: ['notes'],
    description:
      "Deletes one or more permissions on the note. The specified entities will immediately lose access. A permission with the `OWNER` role can't be removed. If removing a permission fails, then the entire request fails and no changes are made. Returns a 400 bad request error if a specified permission does not exist on the note.",
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      parent: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
      names: z
        .array(z.string())
        .meta({
          description:
            'Required. The names of the permissions to delete. Format: `notes/{note}/permissions/{permission}`',
        })
        .exactOptional(),
    }),
  )
  .output(EmptySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
