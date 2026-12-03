import { Schema } from 'effect'

export const GroupsSchema = Schema.Struct({
  kind: Schema.optionalKey(
    Schema.String.annotate({ description: 'The kind of insert resource this is.' }),
  ),
  responseCode: Schema.optionalKey(
    Schema.String.annotate({ description: 'The status of the insert request.' }),
  ),
}).annotate({ description: 'JSON response template for groups migration API.' })

export type GroupsSchema = Schema.Schema.Type<typeof GroupsSchema>
