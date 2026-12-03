import { os } from '@orpc/server'
import * as z from 'zod'

export const getAvatarContactContactId = os
  .route({
    method: 'GET',
    path: '/avatar/contact/{contactId}',
    tags: ['Contacts'],
    summary: 'Get Contact Avatar',
    description:
      '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/premium.svg" alt="Premium tag" style="display: block; margin: auto;"></div>\n\nReturn the avatar image for a personal contact. This route sits outside `/api/v1`, like user avatars.\n\nOnly the contact owner can fetch the image. Authenticate with `rc_uid` and `rc_token` as query parameters or cookies. Auth headers are not accepted.\n\nIf the contact has an uploaded avatar, that file is returned. Otherwise Rocket.Chat generates an SVG from the contact\'s `displayName` initials. Unknown contacts and contacts owned by another user return `404`.\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 9.1.0   | Added |',
  })
  .input(
    z.object({
      contactId: z.string(),
      rc_uid: z.string().exactOptional(),
      rc_token: z.string().exactOptional(),
      format: z
        .string()
        .meta({ examples: ['png'] })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
