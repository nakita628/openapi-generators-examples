import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ChannelFolderSchema, JsonSuccessBaseSchema, JsonSuccessSchema } from '../components'

const t = initTRPC.create()

export const channelFoldersRouter = t.router({
  postChannelFoldersCreate: t.procedure
    .output(
      v.intersect([
        JsonSuccessBaseSchema,
        v.pipe(
          v.strictObject({
            result: v.optional(v.any()),
            msg: v.optional(v.any()),
            ignored_parameters_unsupported: v.optional(v.any()),
            channel_folder_id: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('The unique ID of the created channel folder.\n'),
            ),
          }),
          v.metadata({ examples: [{ msg: '', result: 'success', channel_folder_id: 12 }] }),
        ),
      ]),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChannelFolders: t.procedure
    .output(
      v.intersect([
        JsonSuccessBaseSchema,
        v.pipe(
          v.partial(
            v.strictObject({
              result: v.any(),
              msg: v.any(),
              ignored_parameters_unsupported: v.any(),
              channel_folders: v.pipe(
                v.array(ChannelFolderSchema),
                v.description('A list of channel folder objects.\n'),
              ),
            }),
          ),
          v.metadata({
            examples: [
              {
                msg: '',
                result: 'success',
                channel_folders: [
                  {
                    description: 'Channels for frontend discussions',
                    rendered_description: '<p>Channels for frontend discussions</p>',
                    id: 1,
                    creator_id: 1,
                    date_created: 1691057093,
                    name: 'Frontend',
                    is_archived: false,
                  },
                  {
                    description: 'Channels for **backend** discussions',
                    rendered_description:
                      '<p>Channels for <strong>backend</strong> discussions</p>',
                    id: 2,
                    creator_id: 1,
                    date_created: 1791057093,
                    name: 'Backend',
                    is_archived: false,
                  },
                ],
              },
            ],
          }),
        ),
      ]),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchChannelFolders: t.procedure.output(JsonSuccessSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchChannelFoldersChannelFolderId: t.procedure
    .input(v.object({ channel_folder_id: v.pipe(v.number(), v.integer()) }))
    .output(JsonSuccessSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
