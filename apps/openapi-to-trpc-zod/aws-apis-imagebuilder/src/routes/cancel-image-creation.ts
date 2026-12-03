import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { CancelImageCreationResponseSchema } from '../components'

const t = initTRPC.create()

export const CancelImageCreationRouter = t.router({
  putCancelImageCreation: t.procedure
    .input(
      z.object({
        imageBuildVersionArn: z
          .string()
          .regex(
            /^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):image\/[a-z0-9-_]+\/[0-9]+\.[0-9]+\.[0-9]+\/[0-9]+$/,
          )
          .meta({
            description:
              'The Amazon Resource Name (ARN) of the image that you want to cancel creation for.',
          }),
        clientToken: z
          .string()
          .min(1)
          .max(36)
          .meta({
            description:
              'Unique, case-sensitive identifier you provide to ensure idempotency of the request. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/Run_Instance_Idempotency.html">Ensuring idempotency</a> in the <i>Amazon EC2 API Reference</i>.',
          }),
      }),
    )
    .output(CancelImageCreationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
