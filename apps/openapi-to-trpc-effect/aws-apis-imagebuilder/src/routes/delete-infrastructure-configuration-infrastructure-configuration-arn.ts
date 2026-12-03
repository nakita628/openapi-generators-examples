import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteInfrastructureConfigurationResponseSchema } from '../components'

const t = initTRPC.create()

export const DeleteInfrastructureConfigurationInfrastructureConfigurationArnRouter = t.router({
  deleteDeleteInfrastructureConfigurationInfrastructureConfigurationArn: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          infrastructureConfigurationArn: Schema.String.check(
            Schema.isPattern(
              /^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):infrastructure-configuration\/[a-z0-9-_]+$/,
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DeleteInfrastructureConfigurationResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
