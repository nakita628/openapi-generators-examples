import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  GetMigrationResponseSchema,
  GetMigrationsResponseSchema,
  StartMigrationResponseSchema,
} from '../components'

const t = initTRPC.create()

export const migrationsRouter = t.router({
  getMigrationsMigrationId: t.procedure
    .input(
      z.object({
        migrationId: z
          .string()
          .regex(/^[0-9a-zA-Z]+$/)
          .length(10),
      }),
    )
    .output(GetMigrationResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMigrations: t.procedure
    .input(
      z.object({
        sortByAttribute: z.enum(['V1_BOT_NAME', 'MIGRATION_DATE_TIME']).exactOptional(),
        sortByOrder: z.enum(['ASCENDING', 'DESCENDING']).exactOptional(),
        v1BotNameContains: z
          .string()
          .regex(/^([A-Za-z]_?)+$/)
          .min(2)
          .max(50)
          .exactOptional(),
        migrationStatusEquals: z.enum(['IN_PROGRESS', 'COMPLETED', 'FAILED']).exactOptional(),
        maxResults: z.int().min(1).max(50).exactOptional(),
        nextToken: z.string().exactOptional(),
      }),
    )
    .output(GetMigrationsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMigrations: t.procedure
    .input(
      z.object({
        v1BotName: z
          .string()
          .regex(/^([A-Za-z]_?)+$/)
          .min(2)
          .max(50)
          .meta({
            description:
              'The name of the Amazon Lex V1 bot that you are migrating to Amazon Lex V2.',
          }),
        v1BotVersion: z
          .string()
          .regex(/\$LATEST|[0-9]+/)
          .min(1)
          .max(64)
          .meta({
            description:
              'The version of the bot to migrate to Amazon Lex V2. You can migrate the <code>$LATEST</code> version as well as any numbered version.',
          }),
        v2BotName: z
          .string()
          .regex(/^([0-9a-zA-Z][_-]?)+$/)
          .min(1)
          .max(100)
          .meta({
            description:
              "<p>The name of the Amazon Lex V2 bot that you are migrating the Amazon Lex V1 bot to. </p> <ul> <li> <p>If the Amazon Lex V2 bot doesn't exist, you must use the <code>CREATE_NEW</code> migration strategy.</p> </li> <li> <p>If the Amazon Lex V2 bot exists, you must use the <code>UPDATE_EXISTING</code> migration strategy to change the contents of the Amazon Lex V2 bot.</p> </li> </ul>",
          }),
        v2BotRole: z
          .string()
          .regex(/^arn:[\w\-]+:iam::[\d]{12}:role\/.+$/)
          .min(20)
          .max(2048)
          .meta({ description: 'The IAM role that Amazon Lex uses to run the Amazon Lex V2 bot.' }),
        migrationStrategy: z
          .enum(['CREATE_NEW', 'UPDATE_EXISTING'])
          .meta({
            description:
              "<p>The strategy used to conduct the migration.</p> <ul> <li> <p> <code>CREATE_NEW</code> - Creates a new Amazon Lex V2 bot and migrates the Amazon Lex V1 bot to the new bot.</p> </li> <li> <p> <code>UPDATE_EXISTING</code> - Overwrites the existing Amazon Lex V2 bot metadata and the locale being migrated. It doesn't change any other locales in the Amazon Lex V2 bot. If the locale doesn't exist, a new locale is created in the Amazon Lex V2 bot.</p> </li> </ul>",
          }),
      }),
    )
    .output(StartMigrationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
