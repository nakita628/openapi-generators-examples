import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { CreateMySqlDatabaseSchema, MySqlDatabaseSchema, MySqlUserSchema } from '../components'

const t = initTRPC.create()

export const mysqldatabasesRouter = t.router({
  getMysqldatabases: t.procedure
    .input(
      z.object({
        skip: z
          .int32()
          .meta({ description: 'The number of items to skip in the resultset.' })
          .exactOptional(),
        take: z
          .int32()
          .meta({
            description:
              'The number of items to return in the resultset. The returned count can be equal or less than this number.',
          })
          .exactOptional(),
      }),
    )
    .output(z.array(MySqlDatabaseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMysqldatabases: t.procedure.input(CreateMySqlDatabaseSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getMysqldatabasesDatabaseName: t.procedure
    .input(z.object({ database_name: z.string(), databaseName: z.string() }))
    .output(MySqlDatabaseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMysqldatabasesDatabaseName: t.procedure
    .input(
      z.object({
        database_name: z.string().meta({ description: 'Name of the database.' }),
        databaseName: z.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMysqldatabasesDatabaseNameUsers: t.procedure
    .input(
      z.object({
        database_name: z.string().meta({ description: 'Name of the database.' }),
        databaseName: z.string(),
      }),
    )
    .output(z.array(MySqlUserSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMysqldatabasesDatabaseNameUsers: t.procedure
    .input(
      z.object({
        database_name: z.string().meta({ description: 'Name of the database.' }),
        databaseName: z.string(),
        name: z
          .string()
          .meta({
            description:
              'User name<br />\r\nUser names have to adhere to following rules:<br /><ul><li>Between 2-14 characters.</li><li>Must be a mix of letters and/or digits.</li><li>Must be lower cased.</li><li>Cannot contain spaces.</li></ul>',
          })
          .exactOptional(),
        password: z
          .string()
          .meta({
            description:
              'The password for the database user.<br />\r\nPasswords have to adhere to following rules:<br /><ul><li>Between 8-20 characters.</li><li>Must be a mix of letters and digits.</li><li>Must contain at least one digit (0-9).</li><li>Must contain at least one letter (a-z).</li><li>Cannot contain spaces.</li><li>Cannot contain characters: * € $ & + } { \' " \\ </li></ul>',
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMysqldatabasesDatabaseNameUsersUserName: t.procedure
    .input(
      z.object({
        database_name: z.string().meta({ description: 'Name of the database.' }),
        user_name: z.string().meta({ description: 'Name of the user.' }),
        databaseName: z.string(),
        userName: z.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMysqldatabasesDatabaseNameUsersUserNamePassword: t.procedure
    .input(
      z.object({
        database_name: z.string().meta({ description: 'Name of the database.' }),
        user_name: z.string().meta({ description: 'Name of the user.' }),
        databaseName: z.string(),
        userName: z.string(),
        password: z
          .string()
          .meta({
            description:
              'The password for the database user.<br />\r\nPasswords have to adhere to following rules:<br /><ul><li>Between 8-20 characters.</li><li>Must be a mix of letters and digits.</li><li>Must contain at least one digit (0-9).</li><li>Must contain at least one letter (a-z).</li><li>Cannot contain spaces.</li><li>Cannot contain characters: * € $ & + } { \' " \\ </li></ul>',
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMysqldatabasesDatabaseNameUsersUserNameStatus: t.procedure
    .input(
      z.object({
        database_name: z.string().meta({ description: 'Name of the database.' }),
        user_name: z.string().meta({ description: 'Name of the user.' }),
        databaseName: z.string(),
        userName: z.string(),
        enabled: z.boolean().meta({ description: 'Enabled' }).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
