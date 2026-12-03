import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const announcementsRouter = t.router({
  getAnnouncements: t.procedure
    .output(
      z.array(
        z
          .object({
            id: z.string().meta({ description: 'ULID, immutable once published.' }),
            title: z.string(),
            severity: z
              .enum(['info', 'warning', 'critical'])
              .meta({
                description:
                  'Severity level. `critical` is reserved for genuine break-glass messages.',
              }),
            publishedAt: z.iso
              .datetime({ offset: true })
              .meta({ description: 'ISO-8601 UTC. Drives sort order.' }),
            expiresAt: z.iso
              .datetime({ offset: true })
              .nullable()
              .meta({ description: 'Null = no expiry.' }),
            minVersion: z
              .string()
              .nullable()
              .meta({ description: 'Minimum running version for this announcement to apply.' }),
            maxVersion: z
              .string()
              .nullable()
              .meta({ description: 'Maximum running version for this announcement to apply.' }),
            link: z.url().nullable().meta({ description: 'Optional external "Read more" URL.' }),
            readAt: z.iso
              .datetime({ offset: true })
              .nullable()
              .meta({ description: 'When the announcement was opened in the app. Null = unread.' }),
          })
          .meta({ description: 'Announcement without body. Returned by the list endpoint.' }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAnnouncementsId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(
      z
        .object({
          id: z.string(),
          title: z.string(),
          severity: z
            .enum(['info', 'warning', 'critical'])
            .meta({
              description:
                'Severity level. `critical` is reserved for genuine break-glass messages.',
            }),
          publishedAt: z.iso.datetime({ offset: true }),
          expiresAt: z.iso.datetime({ offset: true }).nullable(),
          minVersion: z.string().nullable(),
          maxVersion: z.string().nullable(),
          link: z.url().nullable(),
          readAt: z.iso.datetime({ offset: true }).nullable(),
          body: z
            .string()
            .nullable()
            .meta({
              description:
                'Raw markdown body. Lazy-fetched from the bulletin on first call.\nMay be null briefly if the lazy fetch fails; subsequent calls retry.\n',
            }),
        })
        .meta({
          description: 'Announcement with the full markdown body. Returned by the detail endpoint.',
        }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
