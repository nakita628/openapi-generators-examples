import { os } from '@orpc/server'
import * as v from 'valibot'
import { AllowlistIdentifierSchema, DeletedObjectSchema } from '../components'

export const getAllowlistIdentifiers = os
  .route({
    method: 'GET',
    path: '/allowlist_identifiers',
    tags: ['Allow-list / Block-list'],
    summary: 'List all identifiers on the allow-list',
    description: 'Get a list of all identifiers allowed to sign up to an instance',
    successDescription: 'Success',
  })
  .input(
    v.object({
      paginated: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 500 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(500),
            ),
            '10',
          ),
          v.metadata({ default: 10 }),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
      ),
    }),
  )
  .output(v.array(AllowlistIdentifierSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAllowlistIdentifiers = os
  .route({
    method: 'POST',
    path: '/allowlist_identifiers',
    tags: ['Allow-list / Block-list'],
    summary: 'Add identifier to the allow-list',
    description: 'Create an identifier allowed to sign up to an instance',
    successDescription: 'Success',
  })
  .input(
    v.strictObject({
      identifier: v.pipe(
        v.string(),
        v.description(
          'The identifier to be added in the allow-list.\nThis can be an email address, a phone number, or a web3 wallet.',
        ),
      ),
      notify: v.pipe(
        v.optional(v.boolean(), false),
        v.description(
          'This flag denotes whether the given identifier will receive an invitation to join the application.\nNote that this only works for email address and phone number identifiers.',
        ),
      ),
    }),
  )
  .output(AllowlistIdentifierSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAllowlistIdentifiersIdentifierId = os
  .route({
    method: 'DELETE',
    path: '/allowlist_identifiers/{identifier_id}',
    tags: ['Allow-list / Block-list'],
    summary: 'Delete identifier from allow-list',
    description: 'Delete an identifier from the instance allow-list',
    successDescription: 'Deleted Object',
  })
  .input(v.object({ identifier_id: v.string() }))
  .output(DeletedObjectSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
