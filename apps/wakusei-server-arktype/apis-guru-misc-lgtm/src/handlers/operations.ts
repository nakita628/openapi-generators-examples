import { os } from '@orpc/server'
import { type } from 'arktype'
import { OperationSchema } from '../components'

export const getOperationsOperationId = os
  .route({
    method: 'GET',
    path: '/operations/{operation-id}',
    tags: ['Operations'],
    summary: 'Get operation status',
    description:
      'Track progress of a long-running operation using the operations identifier returned when you  created the operation. For example, by triggering the analysis of a commit, or the code review of a patch. For both LGTM.com and LGTM Enterprise, you must include an access token with the `operations:read` scope.\n',
    successDescription: 'Success. Requested data returned.',
  })
  .input(
    type({
      'operation-id': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    }),
  )
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
