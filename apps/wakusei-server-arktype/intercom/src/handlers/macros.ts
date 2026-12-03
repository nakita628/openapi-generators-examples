import { os } from '@orpc/server'
import { type } from 'arktype'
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
  .input(type({ id: type('string') }))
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
    type({
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 150'),
      'starting_after?': type('string'),
      'updated_since?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    }),
  )
  .output(MacroListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
