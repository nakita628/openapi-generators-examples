import { os } from '@orpc/server'
import * as v from 'valibot'
import { CreateMySqlDatabaseSchema, MySqlDatabaseSchema, MySqlUserSchema } from '../components'

export const getMysqldatabases = os
  .route({
    method: 'GET',
    path: '/mysqldatabases',
    tags: ['MySql databases'],
    summary: 'Overview of mysql databases',
    successDescription: 'Success',
  })
  .input(
    v.object({
      skip: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          v.description('The number of items to skip in the resultset.'),
        ),
      ),
      take: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          v.description(
            'The number of items to return in the resultset. The returned count can be equal or less than this number.',
          ),
        ),
      ),
    }),
  )
  .output(v.array(MySqlDatabaseSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMysqldatabases = os
  .route({
    method: 'POST',
    path: '/mysqldatabases',
    tags: ['MySql databases'],
    summary: 'Create a new mysql database',
    successStatus: 202,
    successDescription: 'Success',
  })
  .input(CreateMySqlDatabaseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMysqldatabasesDatabaseName = os
  .route({
    method: 'GET',
    path: '/mysqldatabases/{databaseName}',
    tags: ['MySql databases'],
    summary: 'Get a specific database',
    successDescription: 'Success',
  })
  .input(v.object({ databaseName: v.string(), database_name: v.string() }))
  .output(MySqlDatabaseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteMysqldatabasesDatabaseName = os
  .route({
    method: 'DELETE',
    path: '/mysqldatabases/{databaseName}',
    tags: ['MySql databases'],
    summary: 'Delete a mysql database',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(
    v.object({
      databaseName: v.string(),
      database_name: v.pipe(v.string(), v.description('Name of the database.')),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMysqldatabasesDatabaseNameUsers = os
  .route({
    method: 'GET',
    path: '/mysqldatabases/{databaseName}/users',
    tags: ['MySql databases'],
    summary: 'Overview of mysql users',
    successDescription: 'Success',
  })
  .input(
    v.object({
      databaseName: v.string(),
      database_name: v.pipe(v.string(), v.description('Name of the database.')),
    }),
  )
  .output(v.array(MySqlUserSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMysqldatabasesDatabaseNameUsers = os
  .route({
    method: 'POST',
    path: '/mysqldatabases/{databaseName}/users',
    tags: ['MySql databases'],
    summary: 'Create a new mysql user',
    description: 'The creation of a new mysql user will result in a user with read_only rights.',
    successStatus: 202,
    successDescription: 'Success',
  })
  .input(
    v.object({
      databaseName: v.string(),
      database_name: v.pipe(v.string(), v.description('Name of the database.')),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteMysqldatabasesDatabaseNameUsersUserName = os
  .route({
    method: 'DELETE',
    path: '/mysqldatabases/{databaseName}/users/{userName}',
    tags: ['MySql databases'],
    summary: 'Delete a mysql user',
    description: 'The deletion of a mysql user is allowed for users with read_only rights.',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(
    v.object({
      databaseName: v.string(),
      userName: v.string(),
      database_name: v.pipe(v.string(), v.description('Name of the database.')),
      user_name: v.pipe(v.string(), v.description('Name of the user.')),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putMysqldatabasesDatabaseNameUsersUserNamePassword = os
  .route({
    method: 'PUT',
    path: '/mysqldatabases/{databaseName}/users/{userName}/password',
    tags: ['MySql databases'],
    summary: 'Change password for mysql user',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(
    v.object({
      databaseName: v.string(),
      userName: v.string(),
      database_name: v.pipe(v.string(), v.description('Name of the database.')),
      user_name: v.pipe(v.string(), v.description('Name of the user.')),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putMysqldatabasesDatabaseNameUsersUserNameStatus = os
  .route({
    method: 'PUT',
    path: '/mysqldatabases/{databaseName}/users/{userName}/status',
    tags: ['MySql databases'],
    summary: 'Enable/disable mysql user',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(
    v.object({
      databaseName: v.string(),
      userName: v.string(),
      database_name: v.pipe(v.string(), v.description('Name of the database.')),
      user_name: v.pipe(v.string(), v.description('Name of the user.')),
      enabled: v.optional(v.pipe(v.boolean(), v.description('Enabled'))),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
