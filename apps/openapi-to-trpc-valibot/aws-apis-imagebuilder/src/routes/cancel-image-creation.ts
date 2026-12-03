import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { CancelImageCreationResponseSchema } from '../components'

const t = initTRPC.create()

export const CancelImageCreationRouter = t.router({
  putCancelImageCreation: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
