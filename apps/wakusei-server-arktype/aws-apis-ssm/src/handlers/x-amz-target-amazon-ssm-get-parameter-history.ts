import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  BooleanSchema,
  GetParameterHistoryResultSchema,
  PSParameterNameSchema,
} from '../components'

export const postXAmzTargetAmazonSSMGetParameterHistory = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonSSM.GetParameterHistory',
    description:
      '<p>Retrieves the history of all changes to a parameter.</p> <important> <p>If you change the KMS key alias for the KMS key used to encrypt a parameter, then you must also update the key alias the parameter uses to reference KMS. Otherwise, <code>GetParameterHistory</code> retrieves whatever the original key alias was referencing.</p> </important>',
    successDescription: 'Success',
  })
  .input(
    type({
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
      Name: type(PSParameterNameSchema).and(
        type('unknown').describe('The name of the parameter for which you want to review history.'),
      ),
      'WithDecryption?': type(BooleanSchema).and(
        type('unknown').describe(
          'Return decrypted values for secure string parameters. This flag is ignored for <code>String</code> and <code>StringList</code> parameter types.',
        ),
      ),
    }),
  )
  .output(GetParameterHistoryResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
