import { oc } from '@orpc/contract'
import { type } from 'arktype'
import { OCSMetaSchema, PredefinedSchema, PrivateSchema, PublicSchema } from './components'

export const contract = {
  putOcsV2PhpAppsUserStatusApiV1Heartbeat: oc
    .route({
      method: 'PUT',
      path: '/ocs/v2.php/apps/user_status/api/v1/heartbeat',
      tags: ['heartbeat'],
      summary: 'Keep the status alive',
      successDescription: 'Status successfully updated',
    })
    .input(type({ status: type('string').describe('Only online, away') }))
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: PrivateSchema }) })),
  getOcsV2PhpAppsUserStatusApiV1PredefinedStatuses: oc
    .route({
      method: 'GET',
      path: '/ocs/v2.php/apps/user_status/api/v1/predefined_statuses',
      tags: ['predefined_status'],
      summary: 'Get all predefined messages',
      successDescription: 'Predefined statuses returned',
    })
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: type(PredefinedSchema).array() }) })),
  getOcsV2PhpAppsUserStatusApiV1Statuses: oc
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
      type({
        'limit?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              ),
          ).or('null'),
        ),
        'offset?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
          ).or('null'),
        ),
        'lastId?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
          ).or('null'),
        ),
      }),
    )
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: type(PublicSchema).array() }) })),
  getOcsV2PhpAppsUserStatusApiV1StatusesUserId: oc
    .route({
      method: 'GET',
      path: '/ocs/v2.php/apps/user_status/api/v1/statuses/{userId}',
      tags: ['statuses'],
      summary: 'Find the status of a user',
      successDescription: 'Status returned',
    })
    .input(type({ userId: type('string') }))
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: PublicSchema }) })),
  getOcsV2PhpAppsUserStatusApiV1UserStatus: oc
    .route({
      method: 'GET',
      path: '/ocs/v2.php/apps/user_status/api/v1/user_status',
      tags: ['user_status'],
      summary: 'Get the status of the current user',
      successDescription: 'The status was found successfully',
    })
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: PrivateSchema }) })),
  putOcsV2PhpAppsUserStatusApiV1UserStatusStatus: oc
    .route({
      method: 'PUT',
      path: '/ocs/v2.php/apps/user_status/api/v1/user_status/status',
      tags: ['user_status'],
      summary: 'Update the status type of the current user',
      successDescription: 'The status was updated successfully',
    })
    .input(type({ statusType: type('string').describe('The new status type') }))
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: PrivateSchema }) })),
  putOcsV2PhpAppsUserStatusApiV1UserStatusMessagePredefined: oc
    .route({
      method: 'PUT',
      path: '/ocs/v2.php/apps/user_status/api/v1/user_status/message/predefined',
      tags: ['user_status'],
      summary: 'Set the message to a predefined message for the current user',
      successDescription: 'The message was updated successfully',
    })
    .input(
      type({
        messageId: type('string').describe('ID of the predefined message'),
        'clearAt?': type(
          type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
        )
          .or('null')
          .describe('When the message should be cleared'),
      }),
    )
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: PrivateSchema }) })),
  putOcsV2PhpAppsUserStatusApiV1UserStatusMessageCustom: oc
    .route({
      method: 'PUT',
      path: '/ocs/v2.php/apps/user_status/api/v1/user_status/message/custom',
      tags: ['user_status'],
      summary: 'Set the message to a custom message for the current user',
      successDescription: 'The message was updated successfully',
    })
    .input(
      type({
        'statusIcon?': type('string | null').describe('Icon of the status'),
        'message?': type('string | null').describe('Message of the status'),
        'clearAt?': type(
          type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
        )
          .or('null')
          .describe('When the message should be cleared'),
      }),
    )
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: PrivateSchema }) })),
  deleteOcsV2PhpAppsUserStatusApiV1UserStatusMessage: oc
    .route({
      method: 'DELETE',
      path: '/ocs/v2.php/apps/user_status/api/v1/user_status/message',
      tags: ['user_status'],
      summary: 'Clear the message of the current user',
      successDescription: 'Message cleared successfully',
    })
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) })),
  deleteOcsV2PhpAppsUserStatusApiV1UserStatusRevertMessageId: oc
    .route({
      method: 'DELETE',
      path: '/ocs/v2.php/apps/user_status/api/v1/user_status/revert/{messageId}',
      tags: ['user_status'],
      summary: 'Revert the status to the previous status',
      successDescription: 'Status reverted',
    })
    .input(type({ messageId: type('string') }))
    .output(
      type({
        ocs: type({
          meta: OCSMetaSchema,
          data: type(PrivateSchema).or(type('unknown[]').and(type('unknown[] <= 0'))),
        }),
      }),
    ),
}
