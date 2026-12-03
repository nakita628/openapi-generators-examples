import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { CreateMySqlDatabaseSchema, MySqlDatabaseSchema, MySqlUserSchema } from '../components'

const t = initTRPC.create()

export const mysqldatabasesRouter = t.router({
  getMysqldatabases: t.procedure
    .input(
      v.partial(
        v.object({
          skip: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description('The number of items to skip in the resultset.'),
          ),
          take: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description(
              'The number of items to return in the resultset. The returned count can be equal or less than this number.',
            ),
          ),
        }),
      ),
    )
    .output(v.array(MySqlDatabaseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMysqldatabases: t.procedure.input(CreateMySqlDatabaseSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getMysqldatabasesDatabaseName: t.procedure
    .input(v.object({ database_name: v.string(), databaseName: v.string() }))
    .output(MySqlDatabaseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMysqldatabasesDatabaseName: t.procedure
    .input(
      v.object({
        database_name: v.pipe(v.string(), v.description('Name of the database.')),
        databaseName: v.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMysqldatabasesDatabaseNameUsers: t.procedure
    .input(
      v.object({
        database_name: v.pipe(v.string(), v.description('Name of the database.')),
        databaseName: v.string(),
      }),
    )
    .output(v.array(MySqlUserSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMysqldatabasesDatabaseNameUsers: t.procedure
    .input(
      v.object({
        database_name: v.pipe(v.string(), v.description('Name of the database.')),
        databaseName: v.string(),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'User name<br />\r\nUser names have to adhere to following rules:<br /><ul><li>Between 2-14 characters.</li><li>Must be a mix of letters and/or digits.</li><li>Must be lower cased.</li><li>Cannot contain spaces.</li></ul>',
            ),
          ),
        ),
        password: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The password for the database user.<br />\r\nPasswords have to adhere to following rules:<br /><ul><li>Between 8-20 characters.</li><li>Must be a mix of letters and digits.</li><li>Must contain at least one digit (0-9).</li><li>Must contain at least one letter (a-z).</li><li>Cannot contain spaces.</li><li>Cannot contain characters: * € $ & + } { \' " \\ </li></ul>',
            ),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMysqldatabasesDatabaseNameUsersUserName: t.procedure
    .input(
      v.object({
        database_name: v.pipe(v.string(), v.description('Name of the database.')),
        user_name: v.pipe(v.string(), v.description('Name of the user.')),
        databaseName: v.string(),
        userName: v.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMysqldatabasesDatabaseNameUsersUserNamePassword: t.procedure
    .input(
      v.object({
        database_name: v.pipe(v.string(), v.description('Name of the database.')),
        user_name: v.pipe(v.string(), v.description('Name of the user.')),
        databaseName: v.string(),
        userName: v.string(),
        password: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The password for the database user.<br />\r\nPasswords have to adhere to following rules:<br /><ul><li>Between 8-20 characters.</li><li>Must be a mix of letters and digits.</li><li>Must contain at least one digit (0-9).</li><li>Must contain at least one letter (a-z).</li><li>Cannot contain spaces.</li><li>Cannot contain characters: * € $ & + } { \' " \\ </li></ul>',
            ),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMysqldatabasesDatabaseNameUsersUserNameStatus: t.procedure
    .input(
      v.object({
        database_name: v.pipe(v.string(), v.description('Name of the database.')),
        user_name: v.pipe(v.string(), v.description('Name of the user.')),
        databaseName: v.string(),
        userName: v.string(),
        enabled: v.optional(v.pipe(v.boolean(), v.description('Enabled'))),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
