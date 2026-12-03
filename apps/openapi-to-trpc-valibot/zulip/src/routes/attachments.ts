import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { AttachmentSchema, JsonSuccessBaseSchema, JsonSuccessSchema } from '../components'

const t = initTRPC.create()

export const attachmentsRouter = t.router({
  getAttachments: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAttachmentsAttachmentId: t.procedure
    .input(v.object({ attachment_id: v.pipe(v.number(), v.integer()) }))
    .output(JsonSuccessSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
