import { os } from '@orpc/server'
import * as v from 'valibot'
import { CancelImageCreationResponseSchema } from '../components'

export const putCancelImageCreation = os
  .route({
    method: 'PUT',
    path: '/CancelImageCreation',
    description:
      'CancelImageCreation cancels the creation of Image. This operation can only be used on images in a non-terminal state.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      imageBuildVersionArn: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):image\/[a-z0-9-_]+\/[0-9]+\.[0-9]+\.[0-9]+\/[0-9]+$/,
          ),
        ),
        v.description(
          'The Amazon Resource Name (ARN) of the image that you want to cancel creation for.',
        ),
      ),
      clientToken: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(36)),
        v.description(
          'Unique, case-sensitive identifier you provide to ensure idempotency of the request. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/Run_Instance_Idempotency.html">Ensuring idempotency</a> in the <i>Amazon EC2 API Reference</i>.',
        ),
      ),
    }),
  )
  .output(CancelImageCreationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
