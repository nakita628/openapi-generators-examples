import { os } from '@orpc/server'
import { type } from 'arktype'

export const getInteract = os
  .route({
    method: 'GET',
    path: '/interact',
    tags: ['Interact'],
    summary: 'List interact sessions',
    successDescription: 'List of interact sessions',
  })
  .input(type({ 'status?': type("'active' | 'destroyed'") }))
  .output(
    type({
      'success?': 'boolean',
      'sessions?': type(
        type({
          'id?': 'string',
          'status?': "'active' | 'destroyed'",
          'cdpUrl?': 'string',
          'liveViewUrl?': 'string',
          'interactiveLiveViewUrl?': type('string').describe(
            'URL to interact with the interact session in real time (click, type, scroll)',
          ),
          'streamWebView?': 'boolean',
          'createdAt?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
          'lastActivity?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        }),
      ).array(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postInteract = os
  .route({
    method: 'POST',
    path: '/interact',
    tags: ['Interact'],
    summary: 'Create an interact session',
    successDescription: 'Interact session created successfully',
  })
  .input(
    type({
      'ttl?': type('number.integer >= 30 & number.integer <= 3600').describe(
        'Total time-to-live in seconds for the interact session',
      ),
      'activityTtl?': type('number.integer >= 10 & number.integer <= 3600').describe(
        'Time in seconds before the session is destroyed due to inactivity',
      ),
      'streamWebView?': type('boolean').describe('Whether to stream a live view of the browser'),
      'blockAds?': type('boolean').describe(
        "Enable ad and cookie popup blocking, as in scrape. Sessions started from a scrape with interact use the scrape's blockAds.",
      ),
      'profile?': type({
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
          .describe('A name for the profile. Sessions with the same name share storage.'),
        'saveChanges?': type('boolean').describe(
          'When true, browser state is saved back to the profile on close. Set to false to load existing data without writing. Multiple non-saving sessions are allowed but only one saving session at a time.',
        ),
      }).describe(
        'Enable persistent storage across interact sessions. Data saved in one session can be loaded in a later session using the same name.',
      ),
      'location?': type({
        country: type('string').describe(
          'ISO 3166-1 alpha-2 country code, such as `GB` or `DE`. Case-insensitive.',
        ),
        '+': 'reject',
      }).describe(
        "Country the session browses from. Defaults to the US. Sessions started from a scrape with interact use the scrape's location.",
      ),
    }),
  )
  .output(
    type({
      'success?': 'boolean',
      'id?': type('string').describe('The unique session identifier'),
      'cdpUrl?': type('string').describe('WebSocket URL for Chrome DevTools Protocol access'),
      'liveViewUrl?': type('string').describe('URL to view the interact session in real time'),
      'interactiveLiveViewUrl?': type('string').describe(
        'URL to interact with the interact session in real time (click, type, scroll)',
      ),
      'expiresAt?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('When the session will expire based on TTL'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postInteractSessionIdExecute = os
  .route({
    method: 'POST',
    path: '/interact/{sessionId}/execute',
    tags: ['Interact'],
    summary: 'Execute code in an interact session',
    successDescription: 'Code executed successfully',
  })
  .input(
    type({
      sessionId: type('string'),
      code: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow(
          (data, ctx) => [...data].length <= 100000 || ctx.mustBe('at most 100000 characters'),
        )
        .describe('Code to execute in the browser sandbox'),
      'language?': type("'python' | 'node' | 'bash'").describe(
        'Language of the code to execute. Use `node` for JavaScript or `bash` for agent-browser CLI commands.',
      ),
      'timeout?': type('number.integer >= 1 & number.integer <= 300').describe(
        'Execution timeout in seconds',
      ),
    }),
  )
  .output(
    type({
      'success?': 'boolean',
      'stdout?': type('string | null').describe('Standard output from the code execution'),
      'result?': type('string | null').describe('Standard output (alias for stdout)'),
      'stderr?': type('string | null').describe('Standard error output from the code execution'),
      'exitCode?': type('number.integer | null').describe('Exit code of the executed process'),
      'killed?': type('boolean').describe('Whether the process was killed due to timeout'),
      'error?': type('string | null').describe('Error message if the code raised an exception'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteInteractSessionId = os
  .route({
    method: 'DELETE',
    path: '/interact/{sessionId}',
    tags: ['Interact'],
    summary: 'Delete an interact session',
    successDescription: 'Interact session deleted successfully',
  })
  .input(type({ sessionId: type('string') }))
  .output(
    type({
      'success?': 'boolean',
      'sessionDurationMs?': type('number.integer').describe(
        'Total session duration in milliseconds',
      ),
      'creditsBilled?': type('number').describe('Number of credits billed for the session'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
