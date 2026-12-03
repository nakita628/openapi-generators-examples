import * as z from 'zod'

export const GroupsSchema = z
  .object({
    kind: z.string().meta({ description: 'The kind of insert resource this is.' }).exactOptional(),
    responseCode: z
      .string()
      .meta({ description: 'The status of the insert request.' })
      .exactOptional(),
  })
  .meta({ description: 'JSON response template for groups migration API.' })

export type GroupsSchema = z.infer<typeof GroupsSchema>
