import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { AttachmentSchema, JsonSuccessBaseSchema, JsonSuccessSchema } from '../components'

const t = initTRPC.create()

export const attachmentsRouter = t.router({
  getAttachments: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAttachmentsAttachmentId: t.procedure
    .input(z.object({ attachment_id: z.int() }))
    .output(JsonSuccessSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
