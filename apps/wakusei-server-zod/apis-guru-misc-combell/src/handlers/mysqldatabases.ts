import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      skip: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .meta({ description: 'The number of items to skip in the resultset.' })
        .exactOptional(),
      take: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .meta({
          description:
            'The number of items to return in the resultset. The returned count can be equal or less than this number.',
        })
        .exactOptional(),
    }),
  )
  .output(z.array(MySqlDatabaseSchema))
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
  .input(z.object({ databaseName: z.string(), database_name: z.string() }))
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
    z.object({
      databaseName: z.string(),
      database_name: z.string().meta({ description: 'Name of the database.' }),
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
    z.object({
      databaseName: z.string(),
      database_name: z.string().meta({ description: 'Name of the database.' }),
    }),
  )
  .output(z.array(MySqlUserSchema))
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
    z.object({
      databaseName: z.string(),
      database_name: z.string().meta({ description: 'Name of the database.' }),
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
    z.object({
      databaseName: z.string(),
      userName: z.string(),
      database_name: z.string().meta({ description: 'Name of the database.' }),
      user_name: z.string().meta({ description: 'Name of the user.' }),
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
    z.object({
      databaseName: z.string(),
      userName: z.string(),
      database_name: z.string().meta({ description: 'Name of the database.' }),
      user_name: z.string().meta({ description: 'Name of the user.' }),
      password: z
        .string()
        .meta({
          description:
            'The password for the database user.<br />\r\nPasswords have to adhere to following rules:<br /><ul><li>Between 8-20 characters.</li><li>Must be a mix of letters and digits.</li><li>Must contain at least one digit (0-9).</li><li>Must contain at least one letter (a-z).</li><li>Cannot contain spaces.</li><li>Cannot contain characters: * € $ & + } { \' " \\ </li></ul>',
        })
        .exactOptional(),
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
    z.object({
      databaseName: z.string(),
      userName: z.string(),
      database_name: z.string().meta({ description: 'Name of the database.' }),
      user_name: z.string().meta({ description: 'Name of the user.' }),
      enabled: z.boolean().meta({ description: 'Enabled' }).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
