import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const resourceRouter = t.router({
  postResourceScan: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          analyzerArn: Schema.String.check(
            Schema.isPattern(/[^:]*:[^:]*:[^:]*:[^:]*:[^:]*:analyzer\/.{1,255}/),
          ).annotate({
            description:
              'The <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/access-analyzer-getting-started.html#permission-resources">ARN of the analyzer</a> to use to scan the policies applied to the specified resource.',
          }),
          resourceArn: Schema.String.check(
            Schema.isPattern(/arn:[^:]*:[^:]*:[^:]*:[^:]*:.*/),
          ).annotate({ description: 'The ARN of the resource to scan.' }),
          resourceOwnerAccount: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The Amazon Web Services account ID that owns the resource. For most Amazon Web Services resources, the owning account is the account in which the resource was created.',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
