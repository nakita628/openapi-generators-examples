import * as z from 'zod'

export const DatabaseInstanceSchema = z
  .object({
    databaseUrl: z
      .string()
      .meta({
        description: 'Output only. Output Only. The globally unique hostname of the database.',
        readOnly: true,
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'The fully qualified resource name of the database instance, in the form: `projects/{project-number}/locations/{location-id}/instances/{database-id}`.',
      })
      .exactOptional(),
    project: z
      .string()
      .meta({
        description:
          'Output only. The resource name of the project this instance belongs to. For example: `projects/{project-number}`.',
        readOnly: true,
      })
      .exactOptional(),
    state: z
      .enum(['LIFECYCLE_STATE_UNSPECIFIED', 'ACTIVE', 'DISABLED', 'DELETED'])
      .meta({
        description: "Output only. The database's lifecycle state. Read-only.",
        readOnly: true,
      })
      .exactOptional(),
    type: z
      .enum(['DATABASE_INSTANCE_TYPE_UNSPECIFIED', 'DEFAULT_DATABASE', 'USER_DATABASE'])
      .meta({
        description:
          'Immutable. The database instance type. On creation only USER_DATABASE is allowed, which is also the default when omitted.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Representation of a Realtime Database instance. Details on interacting with contents of a DatabaseInstance can be found at: https://firebase.google.com/docs/database/rest/start.',
  })

export type DatabaseInstanceSchema = z.infer<typeof DatabaseInstanceSchema>

export const DisableDatabaseInstanceRequestSchema = z
  .object({})
  .meta({ description: 'The request sent to the DisableDatabaseInstance method.' })

export type DisableDatabaseInstanceRequestSchema = z.infer<
  typeof DisableDatabaseInstanceRequestSchema
>

export const ListDatabaseInstancesResponseSchema = z
  .object({
    instances: z
      .array(DatabaseInstanceSchema)
      .meta({
        description: 'List of each DatabaseInstance that is in the parent Firebase project.',
      })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({
        description:
          'If the result list is too large to fit in a single response, then a token is returned. If the string is empty, then this response is the last page of results. This token can be used in a subsequent call to `ListDatabaseInstances` to find the next group of database instances. Page tokens are short-lived and should not be persisted.',
      })
      .exactOptional(),
  })
  .meta({ description: 'The response from the ListDatabaseInstances method.' })

export type ListDatabaseInstancesResponseSchema = z.infer<
  typeof ListDatabaseInstancesResponseSchema
>

export const ReenableDatabaseInstanceRequestSchema = z
  .object({})
  .meta({ description: 'The request sent to the ReenableDatabaseInstance method.' })

export type ReenableDatabaseInstanceRequestSchema = z.infer<
  typeof ReenableDatabaseInstanceRequestSchema
>

export const UndeleteDatabaseInstanceRequestSchema = z
  .object({})
  .meta({ description: 'The request sent to UndeleteDatabaseInstance method.' })

export type UndeleteDatabaseInstanceRequestSchema = z.infer<
  typeof UndeleteDatabaseInstanceRequestSchema
>
