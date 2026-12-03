import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const resourceRouter = t.router({
  postResourceScan: t.procedure
    .input(
      v.object({
        analyzerArn: v.pipe(
          v.pipe(v.string(), v.regex(/[^:]*:[^:]*:[^:]*:[^:]*:[^:]*:analyzer\/.{1,255}/)),
          v.description(
            'The <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/access-analyzer-getting-started.html#permission-resources">ARN of the analyzer</a> to use to scan the policies applied to the specified resource.',
          ),
        ),
        resourceArn: v.pipe(
          v.pipe(v.string(), v.regex(/arn:[^:]*:[^:]*:[^:]*:[^:]*:.*/)),
          v.description('The ARN of the resource to scan.'),
        ),
        resourceOwnerAccount: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The Amazon Web Services account ID that owns the resource. For most Amazon Web Services resources, the owning account is the account in which the resource was created.',
            ),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
