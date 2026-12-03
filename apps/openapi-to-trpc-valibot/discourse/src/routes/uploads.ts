import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const uploadsRouter = t.router({
  postUploadsGeneratePresignedPutJson: t.procedure
    .input(
      v.strictObject({
        type: v.picklist([
          'avatar',
          'profile_background',
          'card_background',
          'custom_emoji',
          'composer',
        ]),
        file_name: v.pipe(v.string(), v.metadata({ examples: ['IMG_2021.jpeg'] })),
        file_size: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('File size should be represented in bytes.'),
          v.metadata({ examples: [4096] }),
        ),
        metadata: v.optional(
          v.partial(
            v.strictObject({
              'sha1-checksum': v.pipe(
                v.string(),
                v.description(
                  'The SHA1 checksum of the upload binary blob. Optionally\nbe provided and serves as an additional security check when\nlater processing the file in complete-external-upload endpoint.',
                ),
              ),
            }),
          ),
        ),
      }),
    )
    .output(
      v.partial(
        v.strictObject({
          key: v.pipe(
            v.string(),
            v.description('The path of the temporary file on the external storage\nservice.'),
            v.metadata({ examples: ['temp/site/uploads/default/12345/67890.jpg'] }),
          ),
          url: v.pipe(
            v.string(),
            v.description(
              'A presigned PUT URL which must be used to upload\nthe file binary blob to.',
            ),
            v.metadata({
              examples: [
                'https://file-uploads.s3.us-west-2.amazonaws.com/temp/site/uploads/default/123/456.jpg?x-amz-acl=private&x-amz-meta-sha1-checksum=sha1&X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Credential=AAAAus-west-2%2Fs3%2Faws4_request&X-Amz-Date=20211221T011246Z&X-Amz-Expires=600&X-Amz-SignedHeaders=host&X-Amz-Signature=12345678',
              ],
            }),
          ),
          signed_headers: v.pipe(
            v.object({}),
            v.description('A map of headers that must be sent with the PUT request.'),
            v.metadata({
              examples: [{ 'x-amz-acl': 'private', 'x-amz-meta-sha1-checksum': 'sha1' }],
            }),
          ),
          unique_identifier: v.pipe(
            v.string(),
            v.description(
              'A unique string that identifies the external upload.\nThis must be stored and then sent in the /complete-external-upload\nendpoint to complete the direct upload.',
            ),
            v.metadata({ examples: ['66e86218-80d9-4bda-b4d5-2b6def968705'] }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUploadsCompleteExternalUploadJson: t.procedure
    .input(
      v.strictObject({
        unique_identifier: v.pipe(
          v.string(),
          v.description(
            'The unique identifier returned in the original /generate-presigned-put\nrequest.',
          ),
          v.metadata({ examples: ['66e86218-80d9-4bda-b4d5-2b6def968705'] }),
        ),
        for_private_message: v.optional(
          v.pipe(
            v.string(),
            v.description('Optionally set this to true if the upload is for a\nprivate message.'),
            v.metadata({ examples: ['true'] }),
          ),
        ),
        for_site_setting: v.optional(
          v.pipe(
            v.string(),
            v.description('Optionally set this to true if the upload is for a\nsite setting.'),
            v.metadata({ examples: ['true'] }),
          ),
        ),
        pasted: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Optionally set this to true if the upload was pasted\ninto the upload area. This will convert PNG files to JPEG.',
            ),
            v.metadata({ examples: ['true'] }),
          ),
        ),
      }),
    )
    .output(
      v.strictObject({
        id: v.pipe(v.number(), v.integer()),
        url: v.string(),
        original_filename: v.string(),
        filesize: v.pipe(v.number(), v.integer()),
        width: v.pipe(v.number(), v.integer()),
        height: v.pipe(v.number(), v.integer()),
        thumbnail_width: v.pipe(v.number(), v.integer()),
        thumbnail_height: v.pipe(v.number(), v.integer()),
        extension: v.string(),
        short_url: v.string(),
        short_path: v.string(),
        retain_hours: v.nullable(v.string()),
        human_filesize: v.string(),
        dominant_color: v.optional(v.nullable(v.string())),
        thumbnail: v.optional(
          v.nullable(
            v.partial(
              v.strictObject({
                id: v.pipe(v.number(), v.integer()),
                upload_id: v.pipe(v.number(), v.integer()),
                url: v.string(),
                extension: v.string(),
                width: v.pipe(v.number(), v.integer()),
                height: v.pipe(v.number(), v.integer()),
                filesize: v.pipe(v.number(), v.integer()),
              }),
            ),
          ),
        ),
        optimized_video: v.optional(
          v.nullable(
            v.partial(
              v.strictObject({
                id: v.pipe(v.number(), v.integer()),
                upload_id: v.pipe(v.number(), v.integer()),
                url: v.string(),
                extension: v.string(),
                filesize: v.pipe(v.number(), v.integer()),
                sha1: v.string(),
                original_filename: v.string(),
              }),
            ),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUploadsCreateMultipartJson: t.procedure
    .input(
      v.strictObject({
        upload_type: v.picklist([
          'avatar',
          'profile_background',
          'card_background',
          'custom_emoji',
          'composer',
        ]),
        file_name: v.pipe(v.string(), v.metadata({ examples: ['IMG_2021.jpeg'] })),
        file_size: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('File size should be represented in bytes.'),
          v.metadata({ examples: [4096] }),
        ),
        metadata: v.optional(
          v.partial(
            v.strictObject({
              'sha1-checksum': v.pipe(
                v.string(),
                v.description(
                  'The SHA1 checksum of the upload binary blob. Optionally\nbe provided and serves as an additional security check when\nlater processing the file in complete-external-upload endpoint.',
                ),
              ),
            }),
          ),
        ),
      }),
    )
    .output(
      v.strictObject({
        key: v.pipe(
          v.string(),
          v.description('The path of the temporary file on the external storage\nservice.'),
          v.metadata({ examples: ['temp/site/uploads/default/12345/67890.jpg'] }),
        ),
        external_upload_identifier: v.pipe(
          v.string(),
          v.description(
            'The identifier of the multipart upload in the external\nstorage provider. This is the multipart upload_id in AWS S3.',
          ),
          v.metadata({
            examples: [
              '84x83tmxy398t3y._Q_z8CoJYVr69bE6D7f8J6Oo0434QquLFoYdGVerWFx9X5HDEI_TP_95c34n853495x35345394.d.ghQ',
            ],
          }),
        ),
        unique_identifier: v.pipe(
          v.string(),
          v.description(
            'A unique string that identifies the external upload.\nThis must be stored and then sent in the /complete-multipart\nand /batch-presign-multipart-parts endpoints.',
          ),
          v.metadata({ examples: ['66e86218-80d9-4bda-b4d5-2b6def968705'] }),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUploadsBatchPresignMultipartPartsJson: t.procedure
    .input(
      v.strictObject({
        part_numbers: v.pipe(
          v.pipe(v.array(v.any()), v.maxLength(100)),
          v.description(
            'The part numbers to generate the presigned URLs for.\nEach part number must be between 1 and 10000. A request can have\nat most 100 part numbers.',
          ),
          v.metadata({ examples: [[1, 2, 3]] }),
        ),
        unique_identifier: v.pipe(
          v.string(),
          v.description(
            'The unique identifier returned in the original /create-multipart\nrequest.',
          ),
          v.metadata({ examples: ['66e86218-80d9-4bda-b4d5-2b6def968705'] }),
        ),
      }),
    )
    .output(
      v.strictObject({
        presigned_urls: v.pipe(
          v.object({}),
          v.description(
            'The presigned URLs for each part number, which has\nthe part numbers as keys.',
          ),
          v.metadata({
            examples: [
              {
                '1': 'https://discourse-martin-uploads-test.s3.us-east-2.amazonaws.com/temp/uploads/default/123abc/123abc.jpg?partNumber=1&uploadId=123456abcd&X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Credential=test&X-Amz-Date=20211222T012336Z&X-Amz-Expires=600&X-Amz-SignedHeaders=host&X-Amz-Signature=abc123',
              },
            ],
          }),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUploadsAbortMultipartJson: t.procedure
    .input(
      v.strictObject({
        external_upload_identifier: v.pipe(
          v.string(),
          v.description(
            'The identifier of the multipart upload in the external\nstorage provider. This is the multipart upload_id in AWS S3.',
          ),
          v.metadata({
            examples: [
              '84x83tmxy398t3y._Q_z8CoJYVr69bE6D7f8J6Oo0434QquLFoYdGVerWFx9X5HDEI_TP_95c34n853495x35345394.d.ghQ',
            ],
          }),
        ),
      }),
    )
    .output(v.strictObject({ success: v.pipe(v.string(), v.metadata({ examples: ['OK'] })) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUploadsCompleteMultipartJson: t.procedure
    .input(
      v.strictObject({
        unique_identifier: v.pipe(
          v.string(),
          v.description(
            'The unique identifier returned in the original /create-multipart\nrequest.',
          ),
          v.metadata({ examples: ['66e86218-80d9-4bda-b4d5-2b6def968705'] }),
        ),
        parts: v.pipe(
          v.array(v.any()),
          v.description(
            'All of the part numbers and their corresponding ETags\nthat have been uploaded must be provided.',
          ),
          v.metadata({
            examples: [
              [
                { part_number: 1, etag: '0c376dcfcc2606f4335bbc732de93344' },
                { part_number: 2, etag: '09ert8cfcc2606f4335bbc732de91122' },
              ],
            ],
          }),
        ),
      }),
    )
    .output(
      v.strictObject({
        id: v.pipe(v.number(), v.integer()),
        url: v.string(),
        original_filename: v.string(),
        filesize: v.pipe(v.number(), v.integer()),
        width: v.pipe(v.number(), v.integer()),
        height: v.pipe(v.number(), v.integer()),
        thumbnail_width: v.pipe(v.number(), v.integer()),
        thumbnail_height: v.pipe(v.number(), v.integer()),
        extension: v.string(),
        short_url: v.string(),
        short_path: v.string(),
        retain_hours: v.nullable(v.string()),
        human_filesize: v.string(),
        dominant_color: v.optional(v.nullable(v.string())),
        thumbnail: v.optional(
          v.nullable(
            v.partial(
              v.strictObject({
                id: v.pipe(v.number(), v.integer()),
                upload_id: v.pipe(v.number(), v.integer()),
                url: v.string(),
                extension: v.string(),
                width: v.pipe(v.number(), v.integer()),
                height: v.pipe(v.number(), v.integer()),
                filesize: v.pipe(v.number(), v.integer()),
              }),
            ),
          ),
        ),
        optimized_video: v.optional(
          v.nullable(
            v.partial(
              v.strictObject({
                id: v.pipe(v.number(), v.integer()),
                upload_id: v.pipe(v.number(), v.integer()),
                url: v.string(),
                extension: v.string(),
                filesize: v.pipe(v.number(), v.integer()),
                sha1: v.string(),
                original_filename: v.string(),
              }),
            ),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
