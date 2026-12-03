import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const uploadsRouter = t.router({
  postUploadsAbortMultipartJson: t.procedure
    .input(
      z.strictObject({
        external_upload_identifier: z
          .string()
          .meta({
            description:
              'The identifier of the multipart upload in the external\nstorage provider. This is the multipart upload_id in AWS S3.',
            examples: [
              '84x83tmxy398t3y._Q_z8CoJYVr69bE6D7f8J6Oo0434QquLFoYdGVerWFx9X5HDEI_TP_95c34n853495x35345394.d.ghQ',
            ],
          }),
      }),
    )
    .output(z.strictObject({ success: z.string().meta({ examples: ['OK'] }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUploadsBatchPresignMultipartPartsJson: t.procedure
    .input(
      z.strictObject({
        part_numbers: z
          .array(z.any())
          .meta({
            description:
              'The part numbers to generate the presigned URLs for,\nmust be between 1 and 10000.',
            examples: [[1, 2, 3]],
          }),
        unique_identifier: z
          .string()
          .meta({
            description:
              'The unique identifier returned in the original /create-multipart\nrequest.',
            examples: ['66e86218-80d9-4bda-b4d5-2b6def968705'],
          }),
      }),
    )
    .output(
      z.strictObject({
        presigned_urls: z
          .object({})
          .meta({
            description:
              'The presigned URLs for each part number, which has\nthe part numbers as keys.',
            examples: [
              {
                '1': 'https://discourse-martin-uploads-test.s3.us-east-2.amazonaws.com/temp/uploads/default/123abc/123abc.jpg?partNumber=1&uploadId=123456abcd&X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Credential=test&X-Amz-Date=20211222T012336Z&X-Amz-Expires=600&X-Amz-SignedHeaders=host&X-Amz-Signature=abc123',
              },
            ],
          }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUploadsCompleteExternalUploadJson: t.procedure
    .input(
      z.strictObject({
        for_private_message: z
          .string()
          .meta({
            description: 'Optionally set this to true if the upload is for a\nprivate message.',
            examples: ['true'],
          })
          .exactOptional(),
        for_site_setting: z
          .string()
          .meta({
            description: 'Optionally set this to true if the upload is for a\nsite setting.',
            examples: ['true'],
          })
          .exactOptional(),
        pasted: z
          .string()
          .meta({
            description:
              'Optionally set this to true if the upload was pasted\ninto the upload area. This will convert PNG files to JPEG.',
            examples: ['true'],
          })
          .exactOptional(),
        unique_identifier: z
          .string()
          .meta({
            description:
              'The unique identifier returned in the original /generate-presigned-put\nrequest.',
            examples: ['66e86218-80d9-4bda-b4d5-2b6def968705'],
          }),
      }),
    )
    .output(
      z.strictObject({
        dominant_color: z.string().nullable().exactOptional(),
        extension: z.string(),
        filesize: z.int(),
        height: z.int(),
        human_filesize: z.string(),
        id: z.int(),
        original_filename: z.string(),
        retain_hours: z.string().nullable(),
        short_path: z.string(),
        short_url: z.string(),
        thumbnail_height: z.int(),
        thumbnail_width: z.int(),
        url: z.string(),
        width: z.int(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUploadsCompleteMultipartJson: t.procedure
    .input(
      z.strictObject({
        parts: z.array(z.any()).meta({
          description:
            'All of the part numbers and their corresponding ETags\nthat have been uploaded must be provided.',
          examples: [
            [
              { etag: '0c376dcfcc2606f4335bbc732de93344', part_number: 1 },
              { etag: '09ert8cfcc2606f4335bbc732de91122', part_number: 2 },
            ],
          ],
        }),
        unique_identifier: z
          .string()
          .meta({
            description:
              'The unique identifier returned in the original /create-multipart\nrequest.',
            examples: ['66e86218-80d9-4bda-b4d5-2b6def968705'],
          }),
      }),
    )
    .output(
      z.strictObject({
        dominant_color: z.string().nullable().exactOptional(),
        extension: z.string(),
        filesize: z.int(),
        height: z.int(),
        human_filesize: z.string(),
        id: z.int(),
        original_filename: z.string(),
        retain_hours: z.string().nullable(),
        short_path: z.string(),
        short_url: z.string(),
        thumbnail_height: z.int(),
        thumbnail_width: z.int(),
        url: z.string(),
        width: z.int(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUploadsCreateMultipartJson: t.procedure
    .input(
      z.strictObject({
        file_name: z.string().meta({ examples: ['IMG_2021.jpeg'] }),
        file_size: z
          .int()
          .meta({ description: 'File size should be represented in bytes.', examples: [4096] }),
        metadata: z
          .strictObject({
            'sha1-checksum': z
              .string()
              .meta({
                description:
                  'The SHA1 checksum of the upload binary blob. Optionally\nbe provided and serves as an additional security check when\nlater processing the file in complete-external-upload endpoint.',
              })
              .exactOptional(),
          })
          .exactOptional(),
        upload_type: z.enum([
          'avatar',
          'profile_background',
          'card_background',
          'custom_emoji',
          'composer',
        ]),
      }),
    )
    .output(
      z.strictObject({
        external_upload_identifier: z
          .string()
          .meta({
            description:
              'The identifier of the multipart upload in the external\nstorage provider. This is the multipart upload_id in AWS S3.',
            examples: [
              '84x83tmxy398t3y._Q_z8CoJYVr69bE6D7f8J6Oo0434QquLFoYdGVerWFx9X5HDEI_TP_95c34n853495x35345394.d.ghQ',
            ],
          }),
        key: z
          .string()
          .meta({
            description: 'The path of the temporary file on the external storage\nservice.',
            examples: ['temp/site/uploads/default/12345/67890.jpg'],
          }),
        unique_identifier: z
          .string()
          .meta({
            description:
              'A unique string that identifies the external upload.\nThis must be stored and then sent in the /complete-multipart\nand /batch-presign-multipart-parts endpoints.',
            examples: ['66e86218-80d9-4bda-b4d5-2b6def968705'],
          }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUploadsGeneratePresignedPutJson: t.procedure
    .input(
      z.strictObject({
        file_name: z.string().meta({ examples: ['IMG_2021.jpeg'] }),
        file_size: z
          .int()
          .meta({ description: 'File size should be represented in bytes.', examples: [4096] }),
        metadata: z
          .strictObject({
            'sha1-checksum': z
              .string()
              .meta({
                description:
                  'The SHA1 checksum of the upload binary blob. Optionally\nbe provided and serves as an additional security check when\nlater processing the file in complete-external-upload endpoint.',
              })
              .exactOptional(),
          })
          .exactOptional(),
        type: z.enum([
          'avatar',
          'profile_background',
          'card_background',
          'custom_emoji',
          'composer',
        ]),
      }),
    )
    .output(
      z.strictObject({
        key: z
          .string()
          .meta({
            description: 'The path of the temporary file on the external storage\nservice.',
            examples: ['temp/site/uploads/default/12345/67890.jpg'],
          })
          .exactOptional(),
        unique_identifier: z
          .string()
          .meta({
            description:
              'A unique string that identifies the external upload.\nThis must be stored and then sent in the /complete-external-upload\nendpoint to complete the direct upload.',
            examples: ['66e86218-80d9-4bda-b4d5-2b6def968705'],
          })
          .exactOptional(),
        url: z
          .string()
          .meta({
            description:
              'A presigned PUT URL which must be used to upload\nthe file binary blob to.',
            examples: [
              'https://file-uploads.s3.us-west-2.amazonaws.com/temp/site/uploads/default/123/456.jpg?x-amz-acl=private&x-amz-meta-sha1-checksum=sha1&X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Credential=AAAAus-west-2%2Fs3%2Faws4_request&X-Amz-Date=20211221T011246Z&X-Amz-Expires=600&X-Amz-SignedHeaders=host&X-Amz-Signature=12345678',
            ],
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
