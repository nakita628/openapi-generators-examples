import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type(JsonSuccessBaseSchema).and(
      type({
        'result?': 'unknown',
        'msg?': 'unknown',
        'ignored_parameters_unsupported?': 'unknown',
        channel_folder_id: type('number.integer').describe(
          'The unique ID of the created channel folder.\n',
        ),
        '+': 'reject',
      }),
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
    type(JsonSuccessBaseSchema).and(
      type({
        'result?': 'unknown',
        'msg?': 'unknown',
        'ignored_parameters_unsupported?': 'unknown',
        'channel_folders?': type(ChannelFolderSchema)
          .array()
          .describe('A list of channel folder objects.\n'),
        '+': 'reject',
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
    type({
      channel_folder_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(JsonSuccessSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
