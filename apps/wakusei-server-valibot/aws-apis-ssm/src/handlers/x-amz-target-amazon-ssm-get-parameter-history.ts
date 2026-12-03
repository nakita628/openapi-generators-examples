import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      MaxResults: v.optional(v.string()),
      NextToken: v.optional(v.string()),
      Name: v.intersect([
        PSParameterNameSchema,
        v.pipe(
          v.any(),
          v.description('The name of the parameter for which you want to review history.'),
        ),
      ]),
      WithDecryption: v.optional(
        v.intersect([
          BooleanSchema,
          v.pipe(
            v.any(),
            v.description(
              'Return decrypted values for secure string parameters. This flag is ignored for <code>String</code> and <code>StringList</code> parameter types.',
            ),
          ),
        ]),
      ),
    }),
  )
  .output(GetParameterHistoryResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
