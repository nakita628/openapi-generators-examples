import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.intersect([
      JsonSuccessBaseSchema,
      v.pipe(
        v.partial(
          v.strictObject({
            result: v.any(),
            msg: v.any(),
            ignored_parameters_unsupported: v.any(),
            attachments: v.pipe(
              v.array(AttachmentSchema),
              v.description(
                'A list of `attachment` objects, each containing\ndetails about a file uploaded by the user.\n',
              ),
            ),
            upload_space_used: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description(
                'The total size of all files uploaded by users in the organization,\nin bytes.\n',
              ),
            ),
          }),
        ),
        v.metadata({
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
    ]),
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
    v.object({
      attachment_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(JsonSuccessSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
