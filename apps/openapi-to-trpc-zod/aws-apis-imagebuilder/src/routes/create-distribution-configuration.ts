import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  CreateDistributionConfigurationResponseSchema,
  DistributionSchema,
  TagValueSchema,
} from '../components'

const t = initTRPC.create()

export const CreateDistributionConfigurationRouter = t.router({
  putCreateDistributionConfiguration: t.procedure
    .input(
      z.object({
        name: z
          .string()
          .regex(/^[-_A-Za-z-0-9][-_A-Za-z0-9 ]{1,126}[-_A-Za-z-0-9]$/)
          .meta({ description: 'The name of the distribution configuration.' }),
        description: z
          .string()
          .min(1)
          .max(1024)
          .meta({ description: 'The description of the distribution configuration.' })
          .exactOptional(),
        distributions: z
          .array(DistributionSchema)
          .meta({ description: 'The distributions of the distribution configuration.' }),
        tags: z
          .record(z.string(), TagValueSchema)
          .meta({ description: 'The tags of the distribution configuration.' })
          .exactOptional(),
        clientToken: z
          .string()
          .min(1)
          .max(36)
          .meta({ description: 'The idempotency token of the distribution configuration.' }),
      }),
    )
    .output(CreateDistributionConfigurationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
