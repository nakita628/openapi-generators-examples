import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CancelImageCreationResponseSchema } from '../components'

const t = initTRPC.create()

export const CancelImageCreationRouter = t.router({
  putCancelImageCreation: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          imageBuildVersionArn: Schema.String.check(
            Schema.isPattern(
              /^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):image\/[a-z0-9-_]+\/[0-9]+\.[0-9]+\.[0-9]+\/[0-9]+$/,
            ),
          ).annotate({
            description:
              'The Amazon Resource Name (ARN) of the image that you want to cancel creation for.',
          }),
          clientToken: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 36, {
              expected: 'a string of at most 36 characters',
            }),
          ).annotate({
            description:
              'Unique, case-sensitive identifier you provide to ensure idempotency of the request. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/Run_Instance_Idempotency.html">Ensuring idempotency</a> in the <i>Amazon EC2 API Reference</i>.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CancelImageCreationResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
