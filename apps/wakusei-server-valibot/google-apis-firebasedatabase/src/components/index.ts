import * as v from 'valibot'

export const DatabaseInstanceSchema = v.pipe(
  v.partial(
    v.object({
      databaseUrl: v.pipe(
        v.string(),
        v.description('Output only. Output Only. The globally unique hostname of the database.'),
        v.metadata({ readOnly: true }),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'The fully qualified resource name of the database instance, in the form: `projects/{project-number}/locations/{location-id}/instances/{database-id}`.',
        ),
      ),
      project: v.pipe(
        v.string(),
        v.description(
          'Output only. The resource name of the project this instance belongs to. For example: `projects/{project-number}`.',
        ),
        v.metadata({ readOnly: true }),
      ),
      state: v.pipe(
        v.picklist(['LIFECYCLE_STATE_UNSPECIFIED', 'ACTIVE', 'DISABLED', 'DELETED']),
        v.description("Output only. The database's lifecycle state. Read-only."),
        v.metadata({ readOnly: true }),
      ),
      type: v.pipe(
        v.picklist(['DATABASE_INSTANCE_TYPE_UNSPECIFIED', 'DEFAULT_DATABASE', 'USER_DATABASE']),
        v.description(
          'Immutable. The database instance type. On creation only USER_DATABASE is allowed, which is also the default when omitted.',
        ),
      ),
    }),
  ),
  v.description(
    'Representation of a Realtime Database instance. Details on interacting with contents of a DatabaseInstance can be found at: https://firebase.google.com/docs/database/rest/start.',
  ),
)

export type DatabaseInstanceSchema = v.InferOutput<typeof DatabaseInstanceSchema>

export const DisableDatabaseInstanceRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description('The request sent to the DisableDatabaseInstance method.'),
)

export type DisableDatabaseInstanceRequestSchema = v.InferOutput<
  typeof DisableDatabaseInstanceRequestSchema
>

export const ListDatabaseInstancesResponseSchema = v.pipe(
  v.partial(
    v.object({
      instances: v.pipe(
        v.array(DatabaseInstanceSchema),
        v.description('List of each DatabaseInstance that is in the parent Firebase project.'),
      ),
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'If the result list is too large to fit in a single response, then a token is returned. If the string is empty, then this response is the last page of results. This token can be used in a subsequent call to `ListDatabaseInstances` to find the next group of database instances. Page tokens are short-lived and should not be persisted.',
        ),
      ),
    }),
  ),
  v.description('The response from the ListDatabaseInstances method.'),
)

export type ListDatabaseInstancesResponseSchema = v.InferOutput<
  typeof ListDatabaseInstancesResponseSchema
>

export const ReenableDatabaseInstanceRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description('The request sent to the ReenableDatabaseInstance method.'),
)

export type ReenableDatabaseInstanceRequestSchema = v.InferOutput<
  typeof ReenableDatabaseInstanceRequestSchema
>

export const UndeleteDatabaseInstanceRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description('The request sent to UndeleteDatabaseInstance method.'),
)

export type UndeleteDatabaseInstanceRequestSchema = v.InferOutput<
  typeof UndeleteDatabaseInstanceRequestSchema
>
