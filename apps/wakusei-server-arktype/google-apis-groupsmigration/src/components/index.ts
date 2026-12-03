import { type } from 'arktype'

export const GroupsSchema = type({
  'kind?': type('string').describe('The kind of insert resource this is.'),
  'responseCode?': type('string').describe('The status of the insert request.'),
}).describe('JSON response template for groups migration API.')

export type GroupsSchema = typeof GroupsSchema.infer
