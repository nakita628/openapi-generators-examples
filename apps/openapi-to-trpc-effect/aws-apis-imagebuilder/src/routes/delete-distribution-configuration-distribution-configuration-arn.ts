import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteDistributionConfigurationResponseSchema } from '../components'

const t = initTRPC.create()

export const DeleteDistributionConfigurationDistributionConfigurationArnRouter = t.router({
  deleteDeleteDistributionConfigurationDistributionConfigurationArn: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          distributionConfigurationArn: Schema.String.check(
            Schema.isPattern(
              /^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):distribution-configuration\/[a-z0-9-_]+$/,
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DeleteDistributionConfigurationResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
