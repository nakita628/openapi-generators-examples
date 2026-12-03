import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { GetInfrastructureConfigurationResponseSchema } from '../components'

const t = initTRPC.create()

export const GetInfrastructureConfigurationInfrastructureConfigurationArnRouter = t.router({
  getGetInfrastructureConfigurationInfrastructureConfigurationArn: t.procedure
    .input(
      z.object({
        infrastructureConfigurationArn: z
          .string()
          .regex(
            /^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):infrastructure-configuration\/[a-z0-9-_]+$/,
          ),
      }),
    )
    .output(GetInfrastructureConfigurationResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
