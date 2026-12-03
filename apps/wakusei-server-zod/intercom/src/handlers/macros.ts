import { os } from '@orpc/server'
import * as z from 'zod'
import { MacroListSchema, MacroSchema } from '../components'

export const getMacrosId = os
  .route({
    method: 'GET',
    path: '/macros/{id}',
    tags: ['Macros'],
    summary: 'Retrieve a macro',
    description:
      'You can fetch a single macro (saved reply) by its ID. The macro will only be returned if it is visible to the authenticated user based on its visibility settings.\n\n**Visibility Rules**\n\nA macro is returned based on its `visible_to` setting:\n- `everyone`: Always visible to all team members\n- `specific_teams`: Only visible if the authenticated user belongs to one of the teams specified in `visible_to_team_ids`\n\nIf a macro exists but is not visible to the authenticated user, a 404 error is returned.\n\n**Placeholder Transformation**\n\nThe API transforms Intercom placeholders to a more standard XML-like format in the `body` field:\n- From: `{{user.name | fallback: \'there\'}}`\n- To: `<attribute key="user.name" default="there"/>`\n\nDefault values in placeholders are HTML-escaped for security.\n',
    successDescription: 'Macro found',
  })
  .input(z.object({ id: z.string() }))
  .output(MacroSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMacros = os
  .route({
    method: 'GET',
    path: '/macros',
    tags: ['Macros'],
    summary: 'List all macros',
    description:
      'You can fetch a list of all macros (saved replies) in your workspace for use in automating responses.\n\nThe macros are returned in descending order by updated_at.\n\n**Pagination**\n\nThis endpoint uses cursor-based pagination via the `starting_after` parameter. The cursor is a Base64-encoded JSON array containing `[updated_at, id]` of the last item from the previous page.\n\n**Placeholder Transformation**\n\nThe API transforms Intercom placeholders to a more standard XML-like format:\n- From: `{{user.name | fallback: \'there\'}}`\n- To: `<attribute key="user.name" default="there"/>`\n',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      per_page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(150),
        )
        .default(50)
        .exactOptional(),
      starting_after: z.string().exactOptional(),
      updated_since: z.coerce.bigint().pipe(z.int64()).exactOptional(),
    }),
  )
  .output(MacroListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
