import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { DeleteInfrastructureConfigurationResponseSchema } from '../components'

const t = initTRPC.create()

export const DeleteInfrastructureConfigurationInfrastructureConfigurationArnRouter = t.router({
  deleteDeleteInfrastructureConfigurationInfrastructureConfigurationArn: t.procedure
    .input(
      z.object({
        infrastructureConfigurationArn: z
          .string()
          .regex(
            /^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):infrastructure-configuration\/[a-z0-9-_]+$/,
          ),
      }),
    )
    .output(DeleteInfrastructureConfigurationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
