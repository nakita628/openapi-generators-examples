import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const usersRouter = t.router({
  deleteUsers: t.procedure
    .input(
      z
        .object({
          identification: z
            .looseObject({
              email: z.email().meta({ description: 'Email address of the user' }).exactOptional(),
              userId: z
                .string()
                .meta({ description: 'Unique identifier for the user in your database' })
                .exactOptional(),
            })
            .refine((val) => Object.keys(val).length >= 1)
            .meta({ description: 'User identification requires a userId, email or both' }),
        })
        .meta({ description: 'Delete a user' }),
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
  postUsersUpsert: t.procedure
    .input(
      z
        .object({
          identification: z
            .looseObject({
              email: z.email().meta({ description: 'Email address of the user' }).exactOptional(),
              userId: z
                .string()
                .meta({ description: 'Unique identifier for the user in your database' })
                .exactOptional(),
            })
            .refine((val) => Object.keys(val).length >= 1)
            .meta({ description: 'User identification requires a userId, email or both' }),
          properties: z
            .record(
              z.string(),
              z.xor([z.string().nullable(), z.boolean(), z.number(), z.array(z.string())]),
            )
            .meta({
              description:
                'The properties being set, possible values are strings, booleans, numbers and datetimes (ISO 8601)',
            })
            .exactOptional(),
        })
        .meta({ description: 'Update properties of a user' }),
    )
    .output(
      z.intersection(
        z.intersection(
          z
            .object({ meta: z.object({ requestId: z.string(), status: z.number() }) })
            .meta({
              description:
                'The basic response containing the unique ID of the request and the response status',
            }),
          z
            .object({ message: z.string().meta({ examples: ['User will be created or updated'] }) })
            .meta({ description: 'The message specifies what is done' }),
        ),
        z
          .object({
            rejected: z
              .record(z.string(), z.string())
              .meta({
                description: 'If validation fails, specifies property name and error description',
                examples: [{ created_at: 'Expected a date but found a boolean.' }],
              })
              .exactOptional(),
          })
          .meta({
            description: 'Specifies if any warnings occurred when validating the properties',
          }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
