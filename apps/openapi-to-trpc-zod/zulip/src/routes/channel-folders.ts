import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ChannelFolderSchema, JsonSuccessBaseSchema, JsonSuccessSchema } from '../components'

const t = initTRPC.create()

export const channelFoldersRouter = t.router({
  postChannelFoldersCreate: t.procedure
    .output(
      z.intersection(
        JsonSuccessBaseSchema,
        z
          .strictObject({
            result: z.any().exactOptional(),
            msg: z.any().exactOptional(),
            ignored_parameters_unsupported: z.any().exactOptional(),
            channel_folder_id: z
              .int()
              .meta({ description: 'The unique ID of the created channel folder.\n' }),
          })
          .meta({ examples: [{ msg: '', result: 'success', channel_folder_id: 12 }] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChannelFolders: t.procedure
    .output(
      z.intersection(
        JsonSuccessBaseSchema,
        z
          .strictObject({
            result: z.any().exactOptional(),
            msg: z.any().exactOptional(),
            ignored_parameters_unsupported: z.any().exactOptional(),
            channel_folders: z
              .array(ChannelFolderSchema)
              .meta({ description: 'A list of channel folder objects.\n' })
              .exactOptional(),
          })
          .meta({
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchChannelFolders: t.procedure.output(JsonSuccessSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchChannelFoldersChannelFolderId: t.procedure
    .input(z.object({ channel_folder_id: z.int() }))
    .output(JsonSuccessSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
