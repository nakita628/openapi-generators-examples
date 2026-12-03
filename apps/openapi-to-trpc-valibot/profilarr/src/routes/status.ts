import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const statusRouter = t.router({
  getStatus: t.procedure
    .output(
      v.object({
        version: v.pipe(v.string(), v.description('Application version')),
        uptime: v.pipe(v.pipe(v.number(), v.integer()), v.description('Server uptime in seconds')),
        timezone: v.pipe(
          v.string(),
          v.description('Server timezone (IANA, e.g. "America/New_York")'),
        ),
        databases: v.array(
          v.object({
            id: v.pipe(v.pipe(v.number(), v.integer()), v.description('Database instance ID')),
            name: v.pipe(v.string(), v.description('Display name')),
            enabled: v.pipe(v.boolean(), v.description('Whether the database is active')),
            lastSyncedAt: v.pipe(
              v.nullable(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
              ),
              v.description('Last successful sync check timestamp'),
            ),
            syncStrategy: v.pipe(v.picklist(['manual', 'auto']), v.description('Sync strategy')),
            counts: v.object({
              customFormats: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('Number of custom formats'),
              ),
              qualityProfiles: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('Number of quality profiles'),
              ),
              regularExpressions: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('Number of regular expressions'),
              ),
              delayProfiles: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('Number of delay profiles'),
              ),
            }),
          }),
        ),
        arrs: v.array(
          v.object({
            id: v.pipe(v.pipe(v.number(), v.integer()), v.description('Arr instance ID')),
            name: v.pipe(v.string(), v.description('Display name')),
            type: v.pipe(v.picklist(['radarr', 'sonarr']), v.description('Arr application type')),
            enabled: v.pipe(v.boolean(), v.description('Whether the instance is active')),
            sync: v.object({
              qualityProfiles: v.object({
                count: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description('Number of synced quality profiles'),
                ),
                status: v.pipe(
                  v.string(),
                  v.description('Sync status (idle, pending, in_progress, failed)'),
                ),
                lastSyncedAt: v.pipe(
                  v.nullable(
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ),
                  ),
                  v.description('Last successful sync timestamp'),
                ),
              }),
              delayProfiles: v.object({
                configured: v.pipe(
                  v.boolean(),
                  v.description('Whether this sync section has been configured'),
                ),
                status: v.pipe(
                  v.string(),
                  v.description('Sync status (idle, pending, in_progress, failed)'),
                ),
                lastSyncedAt: v.pipe(
                  v.nullable(
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ),
                  ),
                  v.description('Last successful sync timestamp'),
                ),
              }),
              mediaManagement: v.object({
                configured: v.pipe(
                  v.boolean(),
                  v.description('Whether this sync section has been configured'),
                ),
                status: v.pipe(
                  v.string(),
                  v.description('Sync status (idle, pending, in_progress, failed)'),
                ),
                lastSyncedAt: v.pipe(
                  v.nullable(
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ),
                  ),
                  v.description('Last successful sync timestamp'),
                ),
              }),
            }),
            drift: v.pipe(
              v.union([
                v.object({
                  lastCheckedAt: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ),
                    v.description('When drift was last checked'),
                  ),
                  drifted: v.pipe(v.boolean(), v.description('Whether any section has drifted')),
                  details: v.object({
                    qualityProfiles: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description('Number of drifted quality profiles'),
                    ),
                    delayProfiles: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description('Number of drifted delay profiles'),
                    ),
                    mediaManagement: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description('Number of drifted media management configs'),
                    ),
                  }),
                }),
                v.null(),
              ]),
              v.description('Drift detection result (null until implemented)'),
            ),
          }),
        ),
        jobs: v.object({
          active: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Number of currently running jobs'),
          ),
          queued: v.pipe(v.pipe(v.number(), v.integer()), v.description('Number of queued jobs')),
          nextRunAt: v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.description('Earliest scheduled job run time'),
          ),
        }),
        backups: v.object({
          enabled: v.pipe(v.boolean(), v.description('Whether automatic backups are enabled')),
          lastBackupAt: v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.description('Timestamp of last backup'),
          ),
        }),
        announcements: v.object({
          unread: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              "Number of unread, visible announcements. Visibility honours\n`withdrawn`, `expires_at`, and the running build's version bounds\n(`min_version` / `max_version`).\n",
            ),
          ),
        }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
