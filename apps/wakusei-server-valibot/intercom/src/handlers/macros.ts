import { os } from '@orpc/server'
import * as v from 'valibot'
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
  .input(v.object({ id: v.string() }))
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
    v.object({
      per_page: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 150 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(150),
            ),
            '50',
          ),
          v.metadata({ default: 50 }),
        ),
      ),
      starting_after: v.optional(v.string()),
      updated_since: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
    }),
  )
  .output(MacroListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
