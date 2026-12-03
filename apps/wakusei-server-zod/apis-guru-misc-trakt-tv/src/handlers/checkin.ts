import { os } from '@orpc/server'
import * as z from 'zod'

export const postCheckin = os
  .route({
    method: 'POST',
    path: '/checkin',
    tags: ['Checkin'],
    summary: 'Check into an item',
    description:
      '#### &#128274; OAuth Required\n\nCheck into a movie or episode. This should be tied to a user action to manually indicate they are watching something. The item will display as *watching* on the site, then automatically switch to *watched* status once the duration has elapsed. A unique history `id` (64-bit integer) will be returned and can be used to reference this checkin directly.\n\n#### JSON POST Data\n\n| Key | Type | Value |\n|---|---|---|\n| item <span style="color:red;">*</a> | object | `movie` or `episode` object. (see examples &#8594;) |\n| `sharing`  | object | Control sharing to any connected social networks. (see below &#8595;) |\n| `message`  | string | Message used for sharing. If not sent, it will use the watching string in the user settings. |\n| `venue_id` | string | Foursquare venue ID. |\n| `venue_name` | string | Foursquare venue name. |\n| `app_version` | string | Version number of the app. |\n| `app_date` | string | Build date of the app. |\n\n#### Sharing\n\nThe `sharing` object is optional and will apply the user\'s settings if not sent. If `sharing` is sent, each key will override the user\'s setting for that social network. Send `true` to post or `false` to not post on the indicated social network. You can see which social networks a user has connected with the [**/users/settings**](/reference/users/settings) method.\n\n| Key | Type |\n|---|---|\n| `twitter` | boolean |\n| `tumblr` | boolean |\n\n**Note:** If a checkin is already in progress, a `409` HTTP status code will returned. The response will contain an `expires_at` timestamp which is when the user can check in again.',
    successStatus: 201,
  })
  .input(
    z
      .object({
        app_date: z.string().exactOptional(),
        app_version: z.string().exactOptional(),
        message: z.string().exactOptional(),
        movie: z
          .object({
            ids: z
              .object({
                imdb: z.string().exactOptional(),
                slug: z.string().exactOptional(),
                tmdb: z.number().exactOptional(),
                trakt: z.number().exactOptional(),
              })
              .exactOptional(),
            title: z.string().exactOptional(),
            year: z.number().exactOptional(),
          })
          .exactOptional(),
        sharing: z
          .object({ tumblr: z.boolean().exactOptional(), twitter: z.boolean().exactOptional() })
          .exactOptional(),
      })
      .meta({
        examples: [
          {
            app_date: '2014-09-22',
            app_version: '1.0',
            message: 'Guardians of the Galaxy FTW!',
            movie: {
              ids: {
                imdb: 'tt2015381',
                slug: 'guardians-of-the-galaxy-2014',
                tmdb: 118340,
                trakt: 28,
              },
              title: 'Guardians of the Galaxy',
              year: 2014,
            },
            sharing: { tumblr: false, twitter: true },
          },
        ],
      }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteCheckin = os
  .route({
    method: 'DELETE',
    path: '/checkin',
    tags: ['Checkin'],
    summary: 'Delete any active checkins',
    description:
      '#### &#128274; OAuth Required\n\nRemoves any active checkins, no need to provide a specific item.',
    successStatus: 204,
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })
