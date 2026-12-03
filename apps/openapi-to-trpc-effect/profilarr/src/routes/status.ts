import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const statusRouter = t.router({
  getStatus: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          version: Schema.String.annotate({ description: 'Application version' }),
          uptime: Schema.Number.check(Schema.isInt()).annotate({
            description: 'Server uptime in seconds',
          }),
          timezone: Schema.String.annotate({
            description: 'Server timezone (IANA, e.g. "America/New_York")',
          }),
          databases: Schema.Array(
            Schema.Struct({
              id: Schema.Number.check(Schema.isInt()).annotate({
                description: 'Database instance ID',
              }),
              name: Schema.String.annotate({ description: 'Display name' }),
              enabled: Schema.Boolean.annotate({ description: 'Whether the database is active' }),
              lastSyncedAt: Schema.NullOr(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
              ).annotate({ description: 'Last successful sync check timestamp' }),
              syncStrategy: Schema.Literals(['manual', 'auto']).annotate({
                description: 'Sync strategy',
              }),
              counts: Schema.Struct({
                customFormats: Schema.Number.check(Schema.isInt()).annotate({
                  description: 'Number of custom formats',
                }),
                qualityProfiles: Schema.Number.check(Schema.isInt()).annotate({
                  description: 'Number of quality profiles',
                }),
                regularExpressions: Schema.Number.check(Schema.isInt()).annotate({
                  description: 'Number of regular expressions',
                }),
                delayProfiles: Schema.Number.check(Schema.isInt()).annotate({
                  description: 'Number of delay profiles',
                }),
              }),
            }),
          ),
          arrs: Schema.Array(
            Schema.Struct({
              id: Schema.Number.check(Schema.isInt()).annotate({ description: 'Arr instance ID' }),
              name: Schema.String.annotate({ description: 'Display name' }),
              type: Schema.Literals(['radarr', 'sonarr']).annotate({
                description: 'Arr application type',
              }),
              enabled: Schema.Boolean.annotate({ description: 'Whether the instance is active' }),
              sync: Schema.Struct({
                qualityProfiles: Schema.Struct({
                  count: Schema.Number.check(Schema.isInt()).annotate({
                    description: 'Number of synced quality profiles',
                  }),
                  status: Schema.String.annotate({
                    description: 'Sync status (idle, pending, in_progress, failed)',
                  }),
                  lastSyncedAt: Schema.NullOr(
                    Schema.String.check(
                      Schema.isPattern(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ),
                  ).annotate({ description: 'Last successful sync timestamp' }),
                }),
                delayProfiles: Schema.Struct({
                  configured: Schema.Boolean.annotate({
                    description: 'Whether this sync section has been configured',
                  }),
                  status: Schema.String.annotate({
                    description: 'Sync status (idle, pending, in_progress, failed)',
                  }),
                  lastSyncedAt: Schema.NullOr(
                    Schema.String.check(
                      Schema.isPattern(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ),
                  ).annotate({ description: 'Last successful sync timestamp' }),
                }),
                mediaManagement: Schema.Struct({
                  configured: Schema.Boolean.annotate({
                    description: 'Whether this sync section has been configured',
                  }),
                  status: Schema.String.annotate({
                    description: 'Sync status (idle, pending, in_progress, failed)',
                  }),
                  lastSyncedAt: Schema.NullOr(
                    Schema.String.check(
                      Schema.isPattern(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ),
                  ).annotate({ description: 'Last successful sync timestamp' }),
                }),
              }),
              drift: Schema.Union([
                Schema.Struct({
                  lastCheckedAt: Schema.String.check(
                    Schema.isPattern(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ).annotate({ description: 'When drift was last checked' }),
                  drifted: Schema.Boolean.annotate({
                    description: 'Whether any section has drifted',
                  }),
                  details: Schema.Struct({
                    qualityProfiles: Schema.Number.check(Schema.isInt()).annotate({
                      description: 'Number of drifted quality profiles',
                    }),
                    delayProfiles: Schema.Number.check(Schema.isInt()).annotate({
                      description: 'Number of drifted delay profiles',
                    }),
                    mediaManagement: Schema.Number.check(Schema.isInt()).annotate({
                      description: 'Number of drifted media management configs',
                    }),
                  }),
                }),
                Schema.Null,
              ]).annotate({ description: 'Drift detection result (null until implemented)' }),
            }),
          ),
          jobs: Schema.Struct({
            active: Schema.Number.check(Schema.isInt()).annotate({
              description: 'Number of currently running jobs',
            }),
            queued: Schema.Number.check(Schema.isInt()).annotate({
              description: 'Number of queued jobs',
            }),
            nextRunAt: Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({ description: 'Earliest scheduled job run time' }),
          }),
          backups: Schema.Struct({
            enabled: Schema.Boolean.annotate({
              description: 'Whether automatic backups are enabled',
            }),
            lastBackupAt: Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({ description: 'Timestamp of last backup' }),
          }),
          announcements: Schema.Struct({
            unread: Schema.Number.check(Schema.isInt()).annotate({
              description:
                "Number of unread, visible announcements. Visibility honours\n`withdrawn`, `expires_at`, and the running build's version bounds\n(`min_version` / `max_version`).\n",
            }),
          }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
