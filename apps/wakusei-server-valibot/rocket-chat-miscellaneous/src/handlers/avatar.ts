import { os } from '@orpc/server'
import * as v from 'valibot'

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
    v.object({
      contactId: v.string(),
      rc_uid: v.optional(v.string()),
      rc_token: v.optional(v.string()),
      format: v.optional(v.pipe(v.string(), v.metadata({ examples: ['png'] }))),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
