import { os } from '@orpc/server'
import * as v from 'valibot'
import { AvatarCreateSchema, AvatarReadSchema, AvatarSchema } from '../components'

export const postAvatar = os
  .route({
    method: 'POST',
    path: '/avatar',
    tags: ['avatar'],
    description:
      'Avatars are public images used to represent you or your company. Avatars are used to represent users, monetary accounts and cash registers. Avatars cannot be deleted, only replaced. Avatars can be updated after uploading the image you would like to use through AttachmentPublic. Using the attachment_public_uuid which is returned you can update your Avatar. Avatars used for cash registers and company accounts will be reviewed by bunq.',
    successDescription:
      'Avatars are public images used to represent you or your company. Avatars are used to represent users, monetary accounts and cash registers. Avatars cannot be deleted, only replaced. Avatars can be updated after uploading the image you would like to use through AttachmentPublic. Using the attachment_public_uuid which is returned you can update your Avatar. Avatars used for cash registers and company accounts will be reviewed by bunq.',
  })
  .input(AvatarSchema)
  .output(AvatarCreateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAvatarItemId = os
  .route({
    method: 'GET',
    path: '/avatar/{itemId}',
    tags: ['avatar'],
    description:
      'Avatars are public images used to represent you or your company. Avatars are used to represent users, monetary accounts and cash registers. Avatars cannot be deleted, only replaced. Avatars can be updated after uploading the image you would like to use through AttachmentPublic. Using the attachment_public_uuid which is returned you can update your Avatar. Avatars used for cash registers and company accounts will be reviewed by bunq.',
    successDescription:
      'Avatars are public images used to represent you or your company. Avatars are used to represent users, monetary accounts and cash registers. Avatars cannot be deleted, only replaced. Avatars can be updated after uploading the image you would like to use through AttachmentPublic. Using the attachment_public_uuid which is returned you can update your Avatar. Avatars used for cash registers and company accounts will be reviewed by bunq.',
  })
  .input(
    v.object({
      itemId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(AvatarReadSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
