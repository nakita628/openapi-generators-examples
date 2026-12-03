import { type } from 'arktype'

export const DatabaseInstanceSchema = type({
  'databaseUrl?': type('string').describe(
    'Output only. Output Only. The globally unique hostname of the database.',
  ),
  'name?': type('string').describe(
    'The fully qualified resource name of the database instance, in the form: `projects/{project-number}/locations/{location-id}/instances/{database-id}`.',
  ),
  'project?': type('string').describe(
    'Output only. The resource name of the project this instance belongs to. For example: `projects/{project-number}`.',
  ),
  'state?': type("'LIFECYCLE_STATE_UNSPECIFIED' | 'ACTIVE' | 'DISABLED' | 'DELETED'").describe(
    "Output only. The database's lifecycle state. Read-only.",
  ),
  'type?': type(
    "'DATABASE_INSTANCE_TYPE_UNSPECIFIED' | 'DEFAULT_DATABASE' | 'USER_DATABASE'",
  ).describe(
    'Immutable. The database instance type. On creation only USER_DATABASE is allowed, which is also the default when omitted.',
  ),
}).describe(
  'Representation of a Realtime Database instance. Details on interacting with contents of a DatabaseInstance can be found at: https://firebase.google.com/docs/database/rest/start.',
)

export type DatabaseInstanceSchema = typeof DatabaseInstanceSchema.infer

export const DisableDatabaseInstanceRequestSchema = type({}).describe(
  'The request sent to the DisableDatabaseInstance method.',
)

export type DisableDatabaseInstanceRequestSchema = typeof DisableDatabaseInstanceRequestSchema.infer

export const ListDatabaseInstancesResponseSchema = type({
  'instances?': type(DatabaseInstanceSchema)
    .array()
    .describe('List of each DatabaseInstance that is in the parent Firebase project.'),
  'nextPageToken?': type('string').describe(
    'If the result list is too large to fit in a single response, then a token is returned. If the string is empty, then this response is the last page of results. This token can be used in a subsequent call to `ListDatabaseInstances` to find the next group of database instances. Page tokens are short-lived and should not be persisted.',
  ),
}).describe('The response from the ListDatabaseInstances method.')

export type ListDatabaseInstancesResponseSchema = typeof ListDatabaseInstancesResponseSchema.infer

export const ReenableDatabaseInstanceRequestSchema = type({}).describe(
  'The request sent to the ReenableDatabaseInstance method.',
)

export type ReenableDatabaseInstanceRequestSchema =
  typeof ReenableDatabaseInstanceRequestSchema.infer

export const UndeleteDatabaseInstanceRequestSchema = type({}).describe(
  'The request sent to UndeleteDatabaseInstance method.',
)

export type UndeleteDatabaseInstanceRequestSchema =
  typeof UndeleteDatabaseInstanceRequestSchema.infer
