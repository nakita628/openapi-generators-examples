import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
      Name: z.intersection(
        PSParameterNameSchema,
        z
          .any()
          .meta({ description: 'The name of the parameter for which you want to review history.' }),
      ),
      WithDecryption: z
        .intersection(
          BooleanSchema,
          z
            .any()
            .meta({
              description:
                'Return decrypted values for secure string parameters. This flag is ignored for <code>String</code> and <code>StringList</code> parameter types.',
            }),
        )
        .exactOptional(),
    }),
  )
  .output(GetParameterHistoryResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
