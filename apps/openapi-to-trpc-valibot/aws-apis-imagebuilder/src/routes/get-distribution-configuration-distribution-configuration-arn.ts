import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { GetDistributionConfigurationResponseSchema } from '../components'

const t = initTRPC.create()

export const GetDistributionConfigurationDistributionConfigurationArnRouter = t.router({
  getGetDistributionConfigurationDistributionConfigurationArn: t.procedure
    .input(
      v.object({
        distributionConfigurationArn: v.pipe(
          v.string(),
          v.regex(
            /^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):distribution-configuration\/[a-z0-9-_]+$/,
          ),
        ),
      }),
    )
    .output(GetDistributionConfigurationResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
