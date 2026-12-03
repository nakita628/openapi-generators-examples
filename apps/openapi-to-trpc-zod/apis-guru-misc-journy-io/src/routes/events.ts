import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const eventsRouter = t.router({
  getEvents: t.procedure
    .output(
      z.intersection(
        z
          .object({ meta: z.object({ requestId: z.string(), status: z.number() }) })
          .meta({
            description:
              'The basic response containing the unique ID of the request and the response status',
          }),
        z.object({
          data: z.array(
            z
              .object({
                group: z
                  .object({ id: z.string(), name: z.string() })
                  .meta({ description: 'Event group details' })
                  .exactOptional(),
                id: z.string(),
                name: z.string(),
              })
              .meta({ description: 'Event details' }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEvents: t.procedure
    .input(
      z
        .object({
          identification: z
            .looseObject({
              account: z
                .looseObject({
                  accountId: z
                    .string()
                    .meta({ description: 'Unique identifier for the account in your database' })
                    .exactOptional(),
                  domain: z
                    .string()
                    .meta({
                      description: 'The domain associated with the account (e.g. acme-inc.com)',
                    })
                    .exactOptional(),
                })
                .refine((val) => Object.keys(val).length >= 1)
                .meta({
                  description: 'Account identification requires an accountId, domain or both',
                })
                .exactOptional(),
              user: z
                .looseObject({
                  email: z
                    .email()
                    .meta({ description: 'Email address of the user' })
                    .exactOptional(),
                  userId: z
                    .string()
                    .meta({ description: 'Unique identifier for the user in your database' })
                    .exactOptional(),
                })
                .refine((val) => Object.keys(val).length >= 1)
                .meta({ description: 'User identification requires a userId, email or both' })
                .exactOptional(),
            })
            .refine((val) => Object.keys(val).length >= 1)
            .meta({ description: 'Event identification requires a user, account or both' }),
          metadata: z
            .record(z.string(), z.xor([z.string(), z.boolean(), z.number()]))
            .meta({
              description:
                'Event metadata, possible values are strings, booleans, numbers and datetimes (ISO 8601)',
            })
            .exactOptional(),
          name: z.string(),
          triggeredAt: z
            .string()
            .meta({ description: 'If left blank this defaults to the current datetime' })
            .exactOptional(),
        })
        .meta({ description: 'Event for a user or an account' }),
    )
    .output(
      z.intersection(
        z
          .object({ meta: z.object({ requestId: z.string(), status: z.number() }) })
          .meta({
            description:
              'The basic response containing the unique ID of the request and the response status',
          }),
        z
          .object({ message: z.string() })
          .meta({ description: 'The message specifies what is done' }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
