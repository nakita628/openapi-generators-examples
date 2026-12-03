import * as v from 'valibot'

export const GroupsSchema = v.pipe(
  v.partial(
    v.object({
      kind: v.pipe(v.string(), v.description('The kind of insert resource this is.')),
      responseCode: v.pipe(v.string(), v.description('The status of the insert request.')),
    }),
  ),
  v.description('JSON response template for groups migration API.'),
)

export type GroupsSchema = v.InferOutput<typeof GroupsSchema>
