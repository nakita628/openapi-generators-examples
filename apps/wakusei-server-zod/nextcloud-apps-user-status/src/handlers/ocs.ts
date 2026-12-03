import { os } from '@orpc/server'
import * as z from 'zod'
import { OCSMetaSchema, PredefinedSchema, PrivateSchema, PublicSchema } from '../components'

export const putOcsV2PhpAppsUserStatusApiV1Heartbeat = os
  .route({
    method: 'PUT',
    path: '/ocs/v2.php/apps/user_status/api/v1/heartbeat',
    tags: ['heartbeat'],
    summary: 'Keep the status alive',
    successDescription: 'Status successfully updated',
  })
  .input(z.object({ status: z.string().meta({ description: 'Only online, away' }) }))
  .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: PrivateSchema }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOcsV2PhpAppsUserStatusApiV1PredefinedStatuses = os
  .route({
    method: 'GET',
    path: '/ocs/v2.php/apps/user_status/api/v1/predefined_statuses',
    tags: ['predefined_status'],
    summary: 'Get all predefined messages',
    successDescription: 'Predefined statuses returned',
  })
  .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.array(PredefinedSchema) }) }))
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
    z.object({
      limit: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z.coerce.bigint().pipe(z.int64()).nullable().default(null),
        )
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z.coerce.bigint().pipe(z.int64().min(0n)).nullable().default(null),
        )
        .exactOptional(),
      lastId: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z.coerce.bigint().pipe(z.int64().min(0n)).nullable().default(null),
        )
        .exactOptional(),
    }),
  )
  .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.array(PublicSchema) }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOcsV2PhpAppsUserStatusApiV1StatusesUserId = os
  .route({
    method: 'GET',
    path: '/ocs/v2.php/apps/user_status/api/v1/statuses/{userId}',
    tags: ['statuses'],
    summary: 'Find the status of a user',
    successDescription: 'Status returned',
  })
  .input(z.object({ userId: z.string() }))
  .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: PublicSchema }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOcsV2PhpAppsUserStatusApiV1UserStatus = os
  .route({
    method: 'GET',
    path: '/ocs/v2.php/apps/user_status/api/v1/user_status',
    tags: ['user_status'],
    summary: 'Get the status of the current user',
    successDescription: 'The status was found successfully',
  })
  .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: PrivateSchema }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putOcsV2PhpAppsUserStatusApiV1UserStatusStatus = os
  .route({
    method: 'PUT',
    path: '/ocs/v2.php/apps/user_status/api/v1/user_status/status',
    tags: ['user_status'],
    summary: 'Update the status type of the current user',
    successDescription: 'The status was updated successfully',
  })
  .input(z.object({ statusType: z.string().meta({ description: 'The new status type' }) }))
  .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: PrivateSchema }) }))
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
    z.object({
      messageId: z.string().meta({ description: 'ID of the predefined message' }),
      clearAt: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .nullable()
        .meta({ description: 'When the message should be cleared' })
        .exactOptional(),
    }),
  )
  .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: PrivateSchema }) }))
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
    z.object({
      statusIcon: z.string().nullable().meta({ description: 'Icon of the status' }).exactOptional(),
      message: z.string().nullable().meta({ description: 'Message of the status' }).exactOptional(),
      clearAt: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .nullable()
        .meta({ description: 'When the message should be cleared' })
        .exactOptional(),
    }),
  )
  .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: PrivateSchema }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteOcsV2PhpAppsUserStatusApiV1UserStatusMessage = os
  .route({
    method: 'DELETE',
    path: '/ocs/v2.php/apps/user_status/api/v1/user_status/message',
    tags: ['user_status'],
    summary: 'Clear the message of the current user',
    successDescription: 'Message cleared successfully',
  })
  .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteOcsV2PhpAppsUserStatusApiV1UserStatusRevertMessageId = os
  .route({
    method: 'DELETE',
    path: '/ocs/v2.php/apps/user_status/api/v1/user_status/revert/{messageId}',
    tags: ['user_status'],
    summary: 'Revert the status to the previous status',
    successDescription: 'Status reverted',
  })
  .input(z.object({ messageId: z.string() }))
  .output(
    z.object({
      ocs: z.object({
        meta: OCSMetaSchema,
        data: z.union([PrivateSchema, z.array(z.any()).max(0)]),
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
