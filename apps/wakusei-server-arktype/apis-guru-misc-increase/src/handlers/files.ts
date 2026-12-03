import { os } from '@orpc/server'
import { type } from 'arktype'
import { FileListSchema, FileSchema } from '../components'

export const getFiles = os
  .route({ method: 'GET', path: '/files', summary: 'List Files', successDescription: 'File List' })
  .input(
    type({
      'cursor?': type('string').describe('Return the page of entries after this one.'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0')
        .describe(
          'Limit the size of the list that is returned. The default (and maximum) is 100 objects.',
        ),
      'created_at.after?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        'Return results after this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
      ),
      'created_at.before?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        'Return results before this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
      ),
      'created_at.on_or_after?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        'Return results on or after this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
      ),
      'created_at.on_or_before?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        'Return results on or before this [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) timestamp.',
      ),
      'purpose.in?': type('unknown')
        .pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            "'check_image_front' | 'check_image_back' | 'form_1099_int' | 'form_ss_4' | 'identity_document' | 'increase_statement' | 'other' | 'trust_formation_document' | 'digital_wallet_artwork' | 'digital_wallet_app_icon' | 'entity_supplemental_document'",
          ).array(),
        )
        .describe(
          'Return results whose value is in the provided list. For GET requests, this should be encoded as a comma-delimited string, such as `?in=one,two,three`.',
        ),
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
  .input(type({ file_id: type('string').describe('The identifier of the File.') }))
  .output(FileSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
