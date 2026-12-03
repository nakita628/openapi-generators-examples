import { os } from '@orpc/server'
import * as v from 'valibot'

export const getAnnouncements = os
  .route({
    method: 'GET',
    path: '/announcements',
    tags: ['Announcements'],
    summary: 'List Announcements',
    description:
      'Visible announcements only: withdrawn, expired, and version-incompatible\nentries are filtered out server-side. Bodies are not included; use the\ndetail endpoint to fetch one.\n',
    successDescription: 'Visible announcements, newest first.',
  })
  .output(
    v.array(
      v.pipe(
        v.object({
          id: v.pipe(v.string(), v.description('ULID, immutable once published.')),
          title: v.string(),
          severity: v.pipe(
            v.picklist(['info', 'warning', 'critical']),
            v.description(
              'Severity level. `critical` is reserved for genuine break-glass messages.',
            ),
          ),
          publishedAt: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('ISO-8601 UTC. Drives sort order.'),
          ),
          expiresAt: v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.description('Null = no expiry.'),
          ),
          minVersion: v.pipe(
            v.nullable(v.string()),
            v.description('Minimum running version for this announcement to apply.'),
          ),
          maxVersion: v.pipe(
            v.nullable(v.string()),
            v.description('Maximum running version for this announcement to apply.'),
          ),
          link: v.pipe(
            v.nullable(v.pipe(v.string(), v.url())),
            v.description('Optional external "Read more" URL.'),
          ),
          readAt: v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.description('When the announcement was opened in the app. Null = unread.'),
          ),
        }),
        v.description('Announcement without body. Returned by the list endpoint.'),
      ),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAnnouncementsId = os
  .route({
    method: 'GET',
    path: '/announcements/{id}',
    tags: ['Announcements'],
    summary: 'Get Announcement',
    description:
      'Returns the full announcement including its markdown body. The body\nis lazy-fetched from the bulletin repo on first call and cached\nlocally; subsequent calls read from cache.\n\n404 is returned for unknown ids and for ids that have not yet been\ningested by the fetch job (e.g. calling the API between a new\nbulletin PR merging and the next scheduled reconcile).\n',
    successDescription: 'Announcement detail with body.',
  })
  .input(v.object({ id: v.string() }))
  .output(
    v.pipe(
      v.object({
        id: v.string(),
        title: v.string(),
        severity: v.pipe(
          v.picklist(['info', 'warning', 'critical']),
          v.description('Severity level. `critical` is reserved for genuine break-glass messages.'),
        ),
        publishedAt: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        expiresAt: v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        minVersion: v.nullable(v.string()),
        maxVersion: v.nullable(v.string()),
        link: v.nullable(v.pipe(v.string(), v.url())),
        readAt: v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        body: v.pipe(
          v.nullable(v.string()),
          v.description(
            'Raw markdown body. Lazy-fetched from the bulletin on first call.\nMay be null briefly if the lazy fetch fails; subsequent calls retry.\n',
          ),
        ),
      }),
      v.description('Announcement with the full markdown body. Returned by the detail endpoint.'),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
