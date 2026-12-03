import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const uploadsRouter = t.router({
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
  postUploadsBatchPresignMultipartPartsJson: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            part_numbers: Schema.Array(Schema.Unknown).annotate({
              description:
                'The part numbers to generate the presigned URLs for,\nmust be between 1 and 10000.',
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
  postUploadsCompleteExternalUploadJson: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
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
            unique_identifier: Schema.String.annotate({
              description:
                'The unique identifier returned in the original /generate-presigned-put\nrequest.',
              jsonSchemaExamples: ['66e86218-80d9-4bda-b4d5-2b6def968705'],
            }),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) =>
              ['for_private_message', 'for_site_setting', 'pasted', 'unique_identifier'].includes(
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
            dominant_color: Schema.optionalKey(Schema.NullOr(Schema.String)),
            extension: Schema.String,
            filesize: Schema.Number.check(Schema.isInt()),
            height: Schema.Number.check(Schema.isInt()),
            human_filesize: Schema.String,
            id: Schema.Number.check(Schema.isInt()),
            original_filename: Schema.String,
            retain_hours: Schema.NullOr(Schema.String),
            short_path: Schema.String,
            short_url: Schema.String,
            thumbnail_height: Schema.Number.check(Schema.isInt()),
            thumbnail_width: Schema.Number.check(Schema.isInt()),
            url: Schema.String,
            width: Schema.Number.check(Schema.isInt()),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) =>
              [
                'dominant_color',
                'extension',
                'filesize',
                'height',
                'human_filesize',
                'id',
                'original_filename',
                'retain_hours',
                'short_path',
                'short_url',
                'thumbnail_height',
                'thumbnail_width',
                'url',
                'width',
              ].includes(key),
            ),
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
            parts: Schema.Array(Schema.Unknown).annotate({
              description:
                'All of the part numbers and their corresponding ETags\nthat have been uploaded must be provided.',
              jsonSchemaExamples: [
                [
                  { etag: '0c376dcfcc2606f4335bbc732de93344', part_number: 1 },
                  { etag: '09ert8cfcc2606f4335bbc732de91122', part_number: 2 },
                ],
              ],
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
            Object.keys(input).every((key) => ['parts', 'unique_identifier'].includes(key)),
          ),
        ),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            dominant_color: Schema.optionalKey(Schema.NullOr(Schema.String)),
            extension: Schema.String,
            filesize: Schema.Number.check(Schema.isInt()),
            height: Schema.Number.check(Schema.isInt()),
            human_filesize: Schema.String,
            id: Schema.Number.check(Schema.isInt()),
            original_filename: Schema.String,
            retain_hours: Schema.NullOr(Schema.String),
            short_path: Schema.String,
            short_url: Schema.String,
            thumbnail_height: Schema.Number.check(Schema.isInt()),
            thumbnail_width: Schema.Number.check(Schema.isInt()),
            url: Schema.String,
            width: Schema.Number.check(Schema.isInt()),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) =>
              [
                'dominant_color',
                'extension',
                'filesize',
                'height',
                'human_filesize',
                'id',
                'original_filename',
                'retain_hours',
                'short_path',
                'short_url',
                'thumbnail_height',
                'thumbnail_width',
                'url',
                'width',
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
            upload_type: Schema.Literals([
              'avatar',
              'profile_background',
              'card_background',
              'custom_emoji',
              'composer',
            ]),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) =>
              ['file_name', 'file_size', 'metadata', 'upload_type'].includes(key),
            ),
          ),
        ),
      ),
    )
    .output(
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
            key: Schema.String.annotate({
              description: 'The path of the temporary file on the external storage\nservice.',
              jsonSchemaExamples: ['temp/site/uploads/default/12345/67890.jpg'],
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
              ['external_upload_identifier', 'key', 'unique_identifier'].includes(key),
            ),
          ),
        ),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUploadsGeneratePresignedPutJson: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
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
            type: Schema.Literals([
              'avatar',
              'profile_background',
              'card_background',
              'custom_emoji',
              'composer',
            ]),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) =>
              ['file_name', 'file_size', 'metadata', 'type'].includes(key),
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
            unique_identifier: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'A unique string that identifies the external upload.\nThis must be stored and then sent in the /complete-external-upload\nendpoint to complete the direct upload.',
                jsonSchemaExamples: ['66e86218-80d9-4bda-b4d5-2b6def968705'],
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
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) => ['key', 'unique_identifier', 'url'].includes(key)),
          ),
        ),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
