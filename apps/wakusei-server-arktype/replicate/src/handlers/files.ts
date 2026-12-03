import { os } from '@orpc/server'
import { type } from 'arktype'
import { SchemasFileResponseSchema } from '../components'

export const getFiles = os
  .route({
    method: 'GET',
    path: '/files',
    summary: 'List files',
    description:
      'Get a paginated list of all files created by the user or organization associated with the provided API token.\n\nExample cURL request:\n\n```console\ncurl -s \\\n  -H "Authorization: Token $REPLICATE_API_TOKEN" \\\n  https://api.replicate.com/v1/files\n```\n\nThe response will be a paginated JSON array of file objects, sorted with the most recent file first.\n',
    successDescription: 'Success',
  })
  .output(
    type({
      'next?': 'string.url | null',
      'previous?': 'string.url | null',
      'results?': type(SchemasFileResponseSchema).array(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postFiles = os
  .route({
    method: 'POST',
    path: '/files',
    summary: 'Create a file',
    description:
      "Create a file by uploading its content and optional metadata.\n\nExample cURL request:\n\n```console\ncurl -X POST https://api.replicate.com/v1/files \\\n  -H \"Authorization: Token $REPLICATE_API_TOKEN\" \\\n  -H 'Content-Type: multipart/form-data' \\\n  -F 'content=@/path/to/archive.zip;type=application/zip;filename=example.zip' \\\n  -F 'metadata={\"customer_reference_id\": 123};type=application/json'\n```\n\nThe request must include:\n- `content`: The file content (required)\n- `type`: The content / MIME type for the file (defaults to `application/octet-stream`)\n- `filename`: The filename (required, ≤ 255 bytes, valid UTF-8)\n- `metadata`: User-provided metadata associated with the file (defaults to `{}`, must be valid JSON)\n",
    successStatus: 201,
    successDescription: 'File has been created',
  })
  .output(SchemasFileResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFilesFileId = os
  .route({
    method: 'GET',
    path: '/files/{file_id}',
    summary: 'Get a file',
    description:
      'Get the details of a file.\n\nExample cURL request:\n\n```console\ncurl -s \\\n  -H "Authorization: Token $REPLICATE_API_TOKEN" \\\n  https://api.replicate.com/v1/files/cneqzikepnug6xezperrr4z55o\n```\n',
    successDescription: 'Success',
  })
  .input(type({ file_id: type('string') }))
  .output(SchemasFileResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteFilesFileId = os
  .route({
    method: 'DELETE',
    path: '/files/{file_id}',
    summary: 'Delete a file',
    description:
      'Delete a file. Once a file has been deleted, subsequent requests to the file resource return 404 Not found.\n\nExample cURL request:\n\n```console\ncurl -X DELETE \\\n  -H "Authorization: Token $REPLICATE_API_TOKEN" \\\n  https://api.replicate.com/v1/files/cneqzikepnug6xezperrr4z55o\n```\n',
    successStatus: 204,
    successDescription: 'File has been deleted',
  })
  .input(type({ file_id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFilesFileIdDownload = os
  .route({
    method: 'GET',
    path: '/files/{file_id}/download',
    summary: 'Download a file',
    description:
      'Download a file by providing the file owner, access expiry, and a valid signature.\n\nExample cURL request:\n\n```console\ncurl -X GET "https://api.replicate.com/v1/files/cneqzikepnug6xezperrr4z55o/download?expiry=1708515345&owner=mattt&signature=zuoghqlrcnw8YHywkpaXQlHsVhWen%2FDZ4aal76dLiOo%3D"\n```\n',
    successDescription: 'Success',
  })
  .input(
    type({
      file_id: type('string'),
      owner: type('string'),
      expiry: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      signature: type('string'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
