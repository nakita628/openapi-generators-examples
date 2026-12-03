import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { DistributionSchema, UpdateDistributionConfigurationResponseSchema } from '../components'

const t = initTRPC.create()

export const UpdateDistributionConfigurationRouter = t.router({
  putUpdateDistributionConfiguration: t.procedure
    .input(
      v.object({
        distributionConfigurationArn: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):distribution-configuration\/[a-z0-9-_]+$/,
            ),
          ),
          v.description(
            'The Amazon Resource Name (ARN) of the distribution configuration that you want to update.',
          ),
        ),
        description: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024)),
            v.description('The description of the distribution configuration.'),
          ),
        ),
        distributions: v.pipe(
          v.array(DistributionSchema),
          v.description('The distributions of the distribution configuration.'),
        ),
        clientToken: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(36)),
          v.description('The idempotency token of the distribution configuration.'),
        ),
      }),
    )
    .output(UpdateDistributionConfigurationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
