import { os } from '@orpc/server'
import { type } from 'arktype'
import { ListAgreementsResponseSchema, ServerIdSchema } from '../components'

export const postXAmzTargetTransferServiceListAgreements = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=TransferService.ListAgreements',
    description:
      "Returns a list of the agreements for the server that's identified by the <code>ServerId</code> that you supply. If you want to limit the results to a certain number, supply a value for the <code>MaxResults</code> parameter. If you ran the command previously and received a value for <code>NextToken</code>, you can supply that value to continue listing agreements from where you left off.",
    successDescription: 'Success',
  })
  .input(
    type({
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
      ServerId: type(ServerIdSchema).and(
        type('unknown').describe(
          'The identifier of the server for which you want a list of agreements.',
        ),
      ),
    }),
  )
  .output(ListAgreementsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
