import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const uploadsRouter = t.router({
  postUploadsGeneratePresignedPutJson: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            type: Schema.Literals([
              'avatar',
              'profile_background',
              'card_background',
              'custom_emoji',
              'composer',
            ]),
            file_name: Schema.String.annotate({ jsonSchemaExamples: ['IMG_2021.jpeg'] }),
            file_size: Schema.Number.check(Schema.isInt()).annotate({
              description: 'File size should be represented in bytes.',
              jsonSchemaExamples: [4096],
            }),
            metadata: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
                  'sha1-checksum': Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        'The SHA1 checksum of the upload binary blob. Optionally\nbe provided and serves as an additional security check when\nlater processing the file in complete-external-upload endpoint.',
                    }),
                  ),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              ).check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) => ['sha1-checksum'].includes(key)),
                ),
              ),
            ),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) =>
              ['type', 'file_name', 'file_size', 'metadata'].includes(key),
            ),
          ),
        ),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            key: Schema.optionalKey(
              Schema.String.annotate({
                description: 'The path of the temporary file on the external storage\nservice.',
                jsonSchemaExamples: ['temp/site/uploads/default/12345/67890.jpg'],
              }),
            ),
            url: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'A presigned PUT URL which must be used to upload\nthe file binary blob to.',
                jsonSchemaExamples: [
                  'https://file-uploads.s3.us-west-2.amazonaws.com/temp/site/uploads/default/123/456.jpg?x-amz-acl=private&x-amz-meta-sha1-checksum=sha1&X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Credential=AAAAus-west-2%2Fs3%2Faws4_request&X-Amz-Date=20211221T011246Z&X-Amz-Expires=600&X-Amz-SignedHeaders=host&X-Amz-Signature=12345678',
                ],
              }),
            ),
            signed_headers: Schema.optionalKey(
              Schema.Struct({}).annotate({
                description: 'A map of headers that must be sent with the PUT request.',
                jsonSchemaExamples: [
                  { 'x-amz-acl': 'private', 'x-amz-meta-sha1-checksum': 'sha1' },
                ],
              }),
            ),
            unique_identifier: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'A unique string that identifies the external upload.\nThis must be stored and then sent in the /complete-external-upload\nendpoint to complete the direct upload.',
                jsonSchemaExamples: ['66e86218-80d9-4bda-b4d5-2b6def968705'],
              }),
            ),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) =>
              ['key', 'url', 'signed_headers', 'unique_identifier'].includes(key),
            ),
          ),
        ),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUploadsCompleteExternalUploadJson: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            unique_identifier: Schema.String.annotate({
              description:
                'The unique identifier returned in the original /generate-presigned-put\nrequest.',
              jsonSchemaExamples: ['66e86218-80d9-4bda-b4d5-2b6def968705'],
            }),
            for_private_message: Schema.optionalKey(
              Schema.String.annotate({
                description: 'Optionally set this to true if the upload is for a\nprivate message.',
                jsonSchemaExamples: ['true'],
              }),
            ),
            for_site_setting: Schema.optionalKey(
              Schema.String.annotate({
                description: 'Optionally set this to true if the upload is for a\nsite setting.',
                jsonSchemaExamples: ['true'],
              }),
            ),
            pasted: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'Optionally set this to true if the upload was pasted\ninto the upload area. This will convert PNG files to JPEG.',
                jsonSchemaExamples: ['true'],
              }),
            ),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) =>
              ['unique_identifier', 'for_private_message', 'for_site_setting', 'pasted'].includes(
                key,
              ),
            ),
          ),
        ),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            id: Schema.Number.check(Schema.isInt()),
            url: Schema.String,
            original_filename: Schema.String,
            filesize: Schema.Number.check(Schema.isInt()),
            width: Schema.Number.check(Schema.isInt()),
            height: Schema.Number.check(Schema.isInt()),
            thumbnail_width: Schema.Number.check(Schema.isInt()),
            thumbnail_height: Schema.Number.check(Schema.isInt()),
            extension: Schema.String,
            short_url: Schema.String,
            short_path: Schema.String,
            retain_hours: Schema.NullOr(Schema.String),
            human_filesize: Schema.String,
            dominant_color: Schema.optionalKey(Schema.NullOr(Schema.String)),
            thumbnail: Schema.optionalKey(
              Schema.NullOr(
                Schema.StructWithRest(
                  Schema.Struct({
                    id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    upload_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    url: Schema.optionalKey(Schema.String),
                    extension: Schema.optionalKey(Schema.String),
                    width: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    height: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    filesize: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                  }),
                  [Schema.Record(Schema.String, Schema.Unknown)],
                ).check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) =>
                      [
                        'id',
                        'upload_id',
                        'url',
                        'extension',
                        'width',
                        'height',
                        'filesize',
                      ].includes(key),
                    ),
                  ),
                ),
              ),
            ),
            optimized_video: Schema.optionalKey(
              Schema.NullOr(
                Schema.StructWithRest(
                  Schema.Struct({
                    id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    upload_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    url: Schema.optionalKey(Schema.String),
                    extension: Schema.optionalKey(Schema.String),
                    filesize: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    sha1: Schema.optionalKey(Schema.String),
                    original_filename: Schema.optionalKey(Schema.String),
                  }),
                  [Schema.Record(Schema.String, Schema.Unknown)],
                ).check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) =>
                      [
                        'id',
                        'upload_id',
                        'url',
                        'extension',
                        'filesize',
                        'sha1',
                        'original_filename',
                      ].includes(key),
                    ),
                  ),
                ),
              ),
            ),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) =>
              [
                'id',
                'url',
                'original_filename',
                'filesize',
                'width',
                'height',
                'thumbnail_width',
                'thumbnail_height',
                'extension',
                'short_url',
                'short_path',
                'retain_hours',
                'human_filesize',
                'dominant_color',
                'thumbnail',
                'optimized_video',
              ].includes(key),
            ),
          ),
        ),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUploadsCreateMultipartJson: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            upload_type: Schema.Literals([
              'avatar',
              'profile_background',
              'card_background',
              'custom_emoji',
              'composer',
            ]),
            file_name: Schema.String.annotate({ jsonSchemaExamples: ['IMG_2021.jpeg'] }),
            file_size: Schema.Number.check(Schema.isInt()).annotate({
              description: 'File size should be represented in bytes.',
              jsonSchemaExamples: [4096],
            }),
            metadata: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
                  'sha1-checksum': Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        'The SHA1 checksum of the upload binary blob. Optionally\nbe provided and serves as an additional security check when\nlater processing the file in complete-external-upload endpoint.',
                    }),
                  ),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              ).check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) => ['sha1-checksum'].includes(key)),
                ),
              ),
            ),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) =>
              ['upload_type', 'file_name', 'file_size', 'metadata'].includes(key),
            ),
          ),
        ),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            key: Schema.String.annotate({
              description: 'The path of the temporary file on the external storage\nservice.',
              jsonSchemaExamples: ['temp/site/uploads/default/12345/67890.jpg'],
            }),
            external_upload_identifier: Schema.String.annotate({
              description:
                'The identifier of the multipart upload in the external\nstorage provider. This is the multipart upload_id in AWS S3.',
              jsonSchemaExamples: [
                '84x83tmxy398t3y._Q_z8CoJYVr69bE6D7f8J6Oo0434QquLFoYdGVerWFx9X5HDEI_TP_95c34n853495x35345394.d.ghQ',
              ],
            }),
            unique_identifier: Schema.String.annotate({
              description:
                'A unique string that identifies the external upload.\nThis must be stored and then sent in the /complete-multipart\nand /batch-presign-multipart-parts endpoints.',
              jsonSchemaExamples: ['66e86218-80d9-4bda-b4d5-2b6def968705'],
            }),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) =>
              ['key', 'external_upload_identifier', 'unique_identifier'].includes(key),
            ),
          ),
        ),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUploadsBatchPresignMultipartPartsJson: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            part_numbers: Schema.Array(Schema.Unknown)
              .check(Schema.isMaxLength(100))
              .annotate({
                description:
                  'The part numbers to generate the presigned URLs for.\nEach part number must be between 1 and 10000. A request can have\nat most 100 part numbers.',
                jsonSchemaExamples: [[1, 2, 3]],
              }),
            unique_identifier: Schema.String.annotate({
              description:
                'The unique identifier returned in the original /create-multipart\nrequest.',
              jsonSchemaExamples: ['66e86218-80d9-4bda-b4d5-2b6def968705'],
            }),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) => ['part_numbers', 'unique_identifier'].includes(key)),
          ),
        ),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            presigned_urls: Schema.Struct({}).annotate({
              description:
                'The presigned URLs for each part number, which has\nthe part numbers as keys.',
              jsonSchemaExamples: [
                {
                  '1': 'https://discourse-martin-uploads-test.s3.us-east-2.amazonaws.com/temp/uploads/default/123abc/123abc.jpg?partNumber=1&uploadId=123456abcd&X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Credential=test&X-Amz-Date=20211222T012336Z&X-Amz-Expires=600&X-Amz-SignedHeaders=host&X-Amz-Signature=abc123',
                },
              ],
            }),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) => ['presigned_urls'].includes(key)),
          ),
        ),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUploadsAbortMultipartJson: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            external_upload_identifier: Schema.String.annotate({
              description:
                'The identifier of the multipart upload in the external\nstorage provider. This is the multipart upload_id in AWS S3.',
              jsonSchemaExamples: [
                '84x83tmxy398t3y._Q_z8CoJYVr69bE6D7f8J6Oo0434QquLFoYdGVerWFx9X5HDEI_TP_95c34n853495x35345394.d.ghQ',
              ],
            }),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) => ['external_upload_identifier'].includes(key)),
          ),
        ),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({ success: Schema.String.annotate({ jsonSchemaExamples: ['OK'] }) }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) => ['success'].includes(key)),
          ),
        ),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUploadsCompleteMultipartJson: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            unique_identifier: Schema.String.annotate({
              description:
                'The unique identifier returned in the original /create-multipart\nrequest.',
              jsonSchemaExamples: ['66e86218-80d9-4bda-b4d5-2b6def968705'],
            }),
            parts: Schema.Array(Schema.Unknown).annotate({
              description:
                'All of the part numbers and their corresponding ETags\nthat have been uploaded must be provided.',
              jsonSchemaExamples: [
                [
                  { part_number: 1, etag: '0c376dcfcc2606f4335bbc732de93344' },
                  { part_number: 2, etag: '09ert8cfcc2606f4335bbc732de91122' },
                ],
              ],
            }),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) => ['unique_identifier', 'parts'].includes(key)),
          ),
        ),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            id: Schema.Number.check(Schema.isInt()),
            url: Schema.String,
            original_filename: Schema.String,
            filesize: Schema.Number.check(Schema.isInt()),
            width: Schema.Number.check(Schema.isInt()),
            height: Schema.Number.check(Schema.isInt()),
            thumbnail_width: Schema.Number.check(Schema.isInt()),
            thumbnail_height: Schema.Number.check(Schema.isInt()),
            extension: Schema.String,
            short_url: Schema.String,
            short_path: Schema.String,
            retain_hours: Schema.NullOr(Schema.String),
            human_filesize: Schema.String,
            dominant_color: Schema.optionalKey(Schema.NullOr(Schema.String)),
            thumbnail: Schema.optionalKey(
              Schema.NullOr(
                Schema.StructWithRest(
                  Schema.Struct({
                    id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    upload_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    url: Schema.optionalKey(Schema.String),
                    extension: Schema.optionalKey(Schema.String),
                    width: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    height: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    filesize: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                  }),
                  [Schema.Record(Schema.String, Schema.Unknown)],
                ).check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) =>
                      [
                        'id',
                        'upload_id',
                        'url',
                        'extension',
                        'width',
                        'height',
                        'filesize',
                      ].includes(key),
                    ),
                  ),
                ),
              ),
            ),
            optimized_video: Schema.optionalKey(
              Schema.NullOr(
                Schema.StructWithRest(
                  Schema.Struct({
                    id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    upload_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    url: Schema.optionalKey(Schema.String),
                    extension: Schema.optionalKey(Schema.String),
                    filesize: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    sha1: Schema.optionalKey(Schema.String),
                    original_filename: Schema.optionalKey(Schema.String),
                  }),
                  [Schema.Record(Schema.String, Schema.Unknown)],
                ).check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) =>
                      [
                        'id',
                        'upload_id',
                        'url',
                        'extension',
                        'filesize',
                        'sha1',
                        'original_filename',
                      ].includes(key),
                    ),
                  ),
                ),
              ),
            ),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) =>
              [
                'id',
                'url',
                'original_filename',
                'filesize',
                'width',
                'height',
                'thumbnail_width',
                'thumbnail_height',
                'extension',
                'short_url',
                'short_path',
                'retain_hours',
                'human_filesize',
                'dominant_color',
                'thumbnail',
                'optimized_video',
              ].includes(key),
            ),
          ),
        ),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
