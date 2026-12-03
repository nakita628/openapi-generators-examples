import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  DescribeEphemerisResponseSchema,
  EphemerisIdResponseSchema,
  OEMEphemerisSchema,
  StringSchema,
  TLEEphemerisSchema,
} from '../components'

export const postEphemeris = os
  .route({
    method: 'POST',
    path: '/ephemeris',
    description: 'Creates an Ephemeris with the specified <code>EphemerisData</code>.',
    successDescription: 'Success',
  })
  .input(
    type({
      'enabled?': type('boolean').describe(
        '<p>Whether to set the ephemeris status to <code>ENABLED</code> after validation.</p> <p>Setting this to false will set the ephemeris status to <code>DISABLED</code> after validation.</p>',
      ),
      'ephemeris?': type({ 'oem?': OEMEphemerisSchema, 'tle?': TLEEphemerisSchema }).describe(
        'Ephemeris data.',
      ),
      'expirationTime?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        'An overall expiration time for the ephemeris in UTC, after which it will become <code>EXPIRED</code>.',
      ),
      'kmsKeyArn?': type('string').describe(
        'The ARN of a KMS key used to encrypt the ephemeris in Ground Station.',
      ),
      name: type('string')
        .and(/^[ a-zA-Z0-9_:-]{1,256}$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe(
          'A name string associated with the ephemeris. Used as a human-readable identifier for the ephemeris.',
        ),
      'priority?': type('number.integer >= 1 & number.integer <= 99999').describe(
        '<p>Customer-provided priority score to establish the order in which overlapping ephemerides should be used.</p> <p>The default for customer-provided ephemeris priority is 1, and higher numbers take precedence.</p> <p>Priority must be 1 or greater</p>',
      ),
      satelliteId: type('string')
        .and(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
        .describe('AWS Ground Station satellite ID for this ephemeris.'),
      'tags?': type({ '[string]': StringSchema }).describe('Tags assigned to an ephemeris.'),
    }),
  )
  .output(EphemerisIdResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEphemerisEphemerisId = os
  .route({
    method: 'GET',
    path: '/ephemeris/{ephemerisId}',
    description: 'Describes an existing ephemeris.',
    successDescription: 'Success',
  })
  .input(
    type({
      ephemerisId: type('string')
        .and(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
    }),
  )
  .output(DescribeEphemerisResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putEphemerisEphemerisId = os
  .route({
    method: 'PUT',
    path: '/ephemeris/{ephemerisId}',
    description: 'Updates an existing ephemeris',
    successDescription: 'Success',
  })
  .input(
    type({
      ephemerisId: type('string')
        .and(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      enabled: type('boolean').describe(
        'Whether the ephemeris is enabled or not. Changing this value will not require the ephemeris to be re-validated.',
      ),
      'name?': type('string')
        .and(/^[ a-zA-Z0-9_:-]{1,256}$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe(
          'A name string associated with the ephemeris. Used as a human-readable identifier for the ephemeris.',
        ),
      'priority?': type('number.integer >= 0 & number.integer <= 99999').describe(
        '<p>Customer-provided priority score to establish the order in which overlapping ephemerides should be used.</p> <p>The default for customer-provided ephemeris priority is 1, and higher numbers take precedence.</p> <p>Priority must be 1 or greater</p>',
      ),
    }),
  )
  .output(EphemerisIdResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteEphemerisEphemerisId = os
  .route({
    method: 'DELETE',
    path: '/ephemeris/{ephemerisId}',
    description: 'Deletes an ephemeris',
    successDescription: 'Success',
  })
  .input(
    type({
      ephemerisId: type('string')
        .and(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
    }),
  )
  .output(EphemerisIdResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
