import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      itemId: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(AvatarReadSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
