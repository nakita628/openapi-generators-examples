import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { DescribeMappedResourceConfigurationOutputSchema } from '../components'

const t = initTRPC.create()

export const describeMappedResourceConfigurationRouter = t.router({
  postDescribeMappedResourceConfiguration: t.procedure
    .input(
      v.partial(
        v.object({
          MaxResults: v.string(),
          NextToken: v.string(),
          StreamName: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/[a-zA-Z0-9_.-]+/),
              v.minCodePoints(1),
              v.maxCodePoints(256),
            ),
            v.description('The name of the stream.'),
          ),
          StreamARN: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /arn:[a-z\d-]+:kinesisvideo:[a-z0-9-]+:[0-9]+:[a-z]+\/[a-zA-Z0-9_.-]+\/[0-9]+/,
              ),
              v.minCodePoints(1),
              v.maxCodePoints(1024),
            ),
            v.description('The Amazon Resource Name (ARN) of the stream.'),
          ),
        }),
      ),
    )
    .output(DescribeMappedResourceConfigurationOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
