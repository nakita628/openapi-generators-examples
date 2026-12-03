import { os } from '@orpc/server'
import * as v from 'valibot'
import { OCSMetaSchema, PredefinedSchema, PrivateSchema, PublicSchema } from '../components'

export const putOcsV2PhpAppsUserStatusApiV1Heartbeat = os
  .route({
    method: 'PUT',
    path: '/ocs/v2.php/apps/user_status/api/v1/heartbeat',
    tags: ['heartbeat'],
    summary: 'Keep the status alive',
    successDescription: 'Status successfully updated',
  })
  .input(v.object({ status: v.pipe(v.string(), v.description('Only online, away')) }))
  .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: PrivateSchema }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOcsV2PhpAppsUserStatusApiV1PredefinedStatuses = os
  .route({
    method: 'GET',
    path: '/ocs/v2.php/apps/user_status/api/v1/predefined_statuses',
    tags: ['predefined_status'],
    summary: 'Get all predefined messages',
    successDescription: 'Predefined statuses returned',
  })
  .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.array(PredefinedSchema) }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOcsV2PhpAppsUserStatusApiV1Statuses = os
  .route({
    method: 'GET',
    path: '/ocs/v2.php/apps/user_status/api/v1/statuses',
    tags: ['statuses'],
    summary: 'Find statuses of users',
    description:
      'Prefer $lastId over $offset: it does not require the database to scan and discard every preceding row on every call.',
    successDescription: 'Statuses returned',
  })
  .input(
    v.object({
      limit: v.optional(
        v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(/^-?\d+$/),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
            ),
          ),
          null,
        ),
      ),
      offset: v.optional(
        v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(/^-?\d+$/),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
                v.minValue(0n),
              ),
            ),
          ),
          null,
        ),
      ),
      lastId: v.optional(
        v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(/^-?\d+$/),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
                v.minValue(0n),
              ),
            ),
          ),
          null,
        ),
      ),
    }),
  )
  .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.array(PublicSchema) }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOcsV2PhpAppsUserStatusApiV1StatusesUserId = os
  .route({
    method: 'GET',
    path: '/ocs/v2.php/apps/user_status/api/v1/statuses/{userId}',
    tags: ['statuses'],
    summary: 'Find the status of a user',
    successDescription: 'Status returned',
  })
  .input(v.object({ userId: v.string() }))
  .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: PublicSchema }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOcsV2PhpAppsUserStatusApiV1UserStatus = os
  .route({
    method: 'GET',
    path: '/ocs/v2.php/apps/user_status/api/v1/user_status',
    tags: ['user_status'],
    summary: 'Get the status of the current user',
    successDescription: 'The status was found successfully',
  })
  .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: PrivateSchema }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putOcsV2PhpAppsUserStatusApiV1UserStatusStatus = os
  .route({
    method: 'PUT',
    path: '/ocs/v2.php/apps/user_status/api/v1/user_status/status',
    tags: ['user_status'],
    summary: 'Update the status type of the current user',
    successDescription: 'The status was updated successfully',
  })
  .input(v.object({ statusType: v.pipe(v.string(), v.description('The new status type')) }))
  .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: PrivateSchema }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putOcsV2PhpAppsUserStatusApiV1UserStatusMessagePredefined = os
  .route({
    method: 'PUT',
    path: '/ocs/v2.php/apps/user_status/api/v1/user_status/message/predefined',
    tags: ['user_status'],
    summary: 'Set the message to a predefined message for the current user',
    successDescription: 'The message was updated successfully',
  })
  .input(
    v.object({
      messageId: v.pipe(v.string(), v.description('ID of the predefined message')),
      clearAt: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
          ),
          v.description('When the message should be cleared'),
        ),
      ),
    }),
  )
  .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: PrivateSchema }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putOcsV2PhpAppsUserStatusApiV1UserStatusMessageCustom = os
  .route({
    method: 'PUT',
    path: '/ocs/v2.php/apps/user_status/api/v1/user_status/message/custom',
    tags: ['user_status'],
    summary: 'Set the message to a custom message for the current user',
    successDescription: 'The message was updated successfully',
  })
  .input(
    v.partial(
      v.object({
        statusIcon: v.pipe(v.nullable(v.string()), v.description('Icon of the status')),
        message: v.pipe(v.nullable(v.string()), v.description('Message of the status')),
        clearAt: v.pipe(
          v.nullable(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
          ),
          v.description('When the message should be cleared'),
        ),
      }),
    ),
  )
  .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: PrivateSchema }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteOcsV2PhpAppsUserStatusApiV1UserStatusMessage = os
  .route({
    method: 'DELETE',
    path: '/ocs/v2.php/apps/user_status/api/v1/user_status/message',
    tags: ['user_status'],
    summary: 'Clear the message of the current user',
    successDescription: 'Message cleared successfully',
  })
  .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteOcsV2PhpAppsUserStatusApiV1UserStatusRevertMessageId = os
  .route({
    method: 'DELETE',
    path: '/ocs/v2.php/apps/user_status/api/v1/user_status/revert/{messageId}',
    tags: ['user_status'],
    summary: 'Revert the status to the previous status',
    successDescription: 'Status reverted',
  })
  .input(v.object({ messageId: v.string() }))
  .output(
    v.object({
      ocs: v.object({
        meta: OCSMetaSchema,
        data: v.union([PrivateSchema, v.pipe(v.array(v.any()), v.maxLength(0))]),
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
