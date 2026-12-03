import { os } from '@orpc/server'
import * as z from 'zod'
import { ChannelFolderSchema, JsonSuccessBaseSchema, JsonSuccessSchema } from '../components'

export const postChannelFoldersCreate = os
  .route({
    method: 'POST',
    path: '/channel_folders/create',
    tags: ['channels'],
    summary: 'Create a channel folder',
    description:
      'Create a new [channel folder](/help/channel-folders).\n\n**Changes**: New in Zulip 11.0 (feature level 389).\n',
    successDescription:
      'A success response containing the unique ID of the channel folder.\nThis field provides a straightforward way to reference the\nnewly created channel folder.\n',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getChannelFolders = os
  .route({
    method: 'GET',
    path: '/channel_folders',
    tags: ['channels'],
    summary: 'Get channel folders',
    description:
      "Fetches all of the [channel folders](/help/channel-folders) in the\norganization, sorted by the `order` field.\n\n**Changes**: Before Zulip 11.0 (feature level 414), the list of channel\nfolders was sorted by ID as the `order` field didn't exist.\n\nNew in Zulip 11.0 (feature level 389).\n",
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
                  rendered_description: '<p>Channels for <strong>backend</strong> discussions</p>',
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchChannelFolders = os
  .route({
    method: 'PATCH',
    path: '/channel_folders',
    tags: ['channels'],
    summary: 'Reorder channel folders',
    description:
      "Reorder the [channel folders](/help/channel-folders) in the user's\norganization.\n\nChannel folders are displayed in Zulip UI in order; this endpoint allows\nadministrative settings UI to change the ordering of channel folders.\n\nThis endpoint is used to implement the dragging feature described in the\n[manage channel folders documentation](/help/manage-channel-folders).\n\n**Changes**: New in Zulip 11.0 (feature level 414).\n",
    successDescription: 'Success.',
  })
  .output(JsonSuccessSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchChannelFoldersChannelFolderId = os
  .route({
    method: 'PATCH',
    path: '/channel_folders/{channel_folder_id}',
    tags: ['channels'],
    summary: 'Update a channel folder',
    description:
      'Update the name or description of a [channel folder](/help/channel-folders)\nwith the specified ID.\n\nThis endpoint is also used to archive or unarchive the specified channel\nfolder.\n\n**Changes**: New in Zulip 11.0 (feature level 389).\n',
    successDescription: 'Success.',
  })
  .input(
    z.object({
      channel_folder_id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(JsonSuccessSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
