import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      paginated: z.stringbool().exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(500),
        )
        .default(10)
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        )
        .default(0)
        .exactOptional(),
    }),
  )
  .output(z.array(AllowlistIdentifierSchema))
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
    z.strictObject({
      identifier: z
        .string()
        .meta({
          description:
            'The identifier to be added in the allow-list.\nThis can be an email address, a phone number, or a web3 wallet.',
        }),
      notify: z
        .boolean()
        .default(false)
        .meta({
          description:
            'This flag denotes whether the given identifier will receive an invitation to join the application.\nNote that this only works for email address and phone number identifiers.',
        })
        .exactOptional(),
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
  .input(z.object({ identifier_id: z.string() }))
  .output(DeletedObjectSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
