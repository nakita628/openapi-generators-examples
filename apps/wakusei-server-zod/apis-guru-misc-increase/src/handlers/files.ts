import { os } from '@orpc/server'
import * as z from 'zod'
import { FileListSchema, FileSchema } from '../components'

export const getFiles = os
  .route({ method: 'GET', path: '/files', summary: 'List Files', successDescription: 'File List' })
  .input(
    z.object({
      cursor: z
        .string()
        .meta({ description: 'Return the page of entries after this one.' })
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        )
        .meta({
          description:
            'Limit the size of the list that is returned. The default (and maximum) is 100 objects.',
        })
        .exactOptional(),
      'created_at.after': z.iso
        .datetime({ offset: true })
        .meta({
          description:
            'Return results after this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
        })
        .exactOptional(),
      'created_at.before': z.iso
        .datetime({ offset: true })
        .meta({
          description:
            'Return results before this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
        })
        .exactOptional(),
      'created_at.on_or_after': z.iso
        .datetime({ offset: true })
        .meta({
          description:
            'Return results on or after this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
        })
        .exactOptional(),
      'created_at.on_or_before': z.iso
        .datetime({ offset: true })
        .meta({
          description:
            'Return results on or before this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
        })
        .exactOptional(),
      'purpose.in': z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(
            z.enum([
              'check_image_front',
              'check_image_back',
              'form_1099_int',
              'form_ss_4',
              'identity_document',
              'increase_statement',
              'other',
              'trust_formation_document',
              'digital_wallet_artwork',
              'digital_wallet_app_icon',
              'entity_supplemental_document',
            ]),
          ),
        )
        .meta({
          description:
            'Return results whose value is in the provided list. For GET requests, this should be encoded as a comma-delimited string, such as `?in=one,two,three`.',
        })
        .exactOptional(),
    }),
  )
  .output(FileListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postFiles = os
  .route({
    method: 'POST',
    path: '/files',
    summary: 'Create a File',
    description:
      "To upload a file to Increase, you'll need to send a request of Content-Type `multipart/form-data`. The request should contain the file you would like to upload, as well as the parameters for creating a file.",
    successDescription: 'File',
  })
  .output(FileSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFilesFileId = os
  .route({
    method: 'GET',
    path: '/files/{file_id}',
    summary: 'Retrieve a File',
    successDescription: 'File',
  })
  .input(z.object({ file_id: z.string().meta({ description: 'The identifier of the File.' }) }))
  .output(FileSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
