import { os } from '@orpc/server'
import * as z from 'zod'
import { AttachmentSchema, JsonSuccessBaseSchema, JsonSuccessSchema } from '../components'

export const getAttachments = os
  .route({
    method: 'GET',
    path: '/attachments',
    tags: ['users'],
    summary: 'Get attachments',
    description: 'Fetch metadata on files uploaded by the requesting user.\n',
    successDescription: 'Success.',
  })
  .output(
    z.intersection(
      JsonSuccessBaseSchema,
      z
        .strictObject({
          result: z.any().exactOptional(),
          msg: z.any().exactOptional(),
          ignored_parameters_unsupported: z.any().exactOptional(),
          attachments: z
            .array(AttachmentSchema)
            .meta({
              description:
                'A list of `attachment` objects, each containing\ndetails about a file uploaded by the user.\n',
            })
            .exactOptional(),
          upload_space_used: z
            .int()
            .meta({
              description:
                'The total size of all files uploaded by users in the organization,\nin bytes.\n',
            })
            .exactOptional(),
        })
        .meta({
          examples: [
            {
              result: 'success',
              msg: '',
              attachments: [
                {
                  id: 1,
                  name: '166050.jpg',
                  path_id: '2/ce/DfOkzwdg_IwlrN3myw3KGtiJ/166050.jpg',
                  size: 571946,
                  create_time: 1588145417,
                  message_ids: [102, 103],
                },
              ],
              upload_space_used: 571946,
            },
          ],
        }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAttachmentsAttachmentId = os
  .route({
    method: 'DELETE',
    path: '/attachments/{attachment_id}',
    tags: ['users'],
    summary: 'Delete an attachment',
    description:
      'Delete an uploaded file given its attachment ID.\n\nNote that uploaded files that have been referenced in at least\none message are automatically deleted once the last message\ncontaining a link to them is deleted (whether directly or via\na [message retention policy](/help/message-retention-policy)).\n\nUploaded files that are never used in a message are\nautomatically deleted a few weeks after being uploaded.\n\nAttachment IDs can be contained from [GET /attachments](/api/get-attachments).\n',
    successDescription: 'Success.',
  })
  .input(
    z.object({
      attachment_id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(JsonSuccessSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
