import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'paginated?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 500'),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
    }),
  )
  .output(type(AllowlistIdentifierSchema).array())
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
    type({
      identifier: type('string').describe(
        'The identifier to be added in the allow-list.\nThis can be an email address, a phone number, or a web3 wallet.',
      ),
      'notify?': type('boolean').describe(
        'This flag denotes whether the given identifier will receive an invitation to join the application.\nNote that this only works for email address and phone number identifiers.',
      ),
      '+': 'reject',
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
  .input(type({ identifier_id: type('string') }))
  .output(DeletedObjectSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
