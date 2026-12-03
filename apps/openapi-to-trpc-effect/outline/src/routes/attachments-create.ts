import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { AttachmentSchema } from '../components'

const t = initTRPC.create()

export const attachmentsCreateRouter = t.router({
  postAttachmentsCreate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String.annotate({
            description: 'Name of the file attachment.',
            jsonSchemaExamples: ['image.png'],
          }),
          documentId: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({
              description: 'Identifier for the associated document, if any.',
            }),
          ),
          contentType: Schema.String.annotate({
            description: 'MIME type of the file attachment.',
            jsonSchemaExamples: ['image/png'],
          }),
          size: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
            description: 'Size of the file attachment in bytes.',
          }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          data: Schema.optionalKey(
            Schema.Struct({
              maxUploadSize: Schema.optionalKey(Schema.Number),
              mode: Schema.optionalKey(
                Schema.Literals(['post', 'put']).annotate({
                  description:
                    'Indicates which presigned upload method the server is configured to use. When `post`, the client should perform a multipart form POST using `uploadUrl` and `form`. When `put`, the client should perform a PUT request to `url` with the supplied `headers`.',
                }),
              ),
              uploadUrl: Schema.optionalKey(
                Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
                  description:
                    'Present when `mode` is `post`. The endpoint to POST a multipart form upload to.',
                }),
              ),
              form: Schema.optionalKey(
                Schema.Struct({}).annotate({
                  description:
                    'Present when `mode` is `post`. The form fields to include in the multipart upload, including signed credentials.',
                }),
              ),
              url: Schema.optionalKey(
                Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
                  description:
                    'Present when `mode` is `put`. The presigned URL to PUT the file contents to.',
                }),
              ),
              headers: Schema.optionalKey(
                Schema.Struct({}).annotate({
                  description:
                    'Present when `mode` is `put`. The HTTP headers that must be sent with the PUT request.',
                }),
              ),
              attachment: Schema.optionalKey(AttachmentSchema),
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
