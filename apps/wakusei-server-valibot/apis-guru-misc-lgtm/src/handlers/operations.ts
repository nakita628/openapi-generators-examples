import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      'operation-id': v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  )
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
