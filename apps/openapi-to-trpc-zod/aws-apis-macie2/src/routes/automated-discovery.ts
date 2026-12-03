import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  GetAutomatedDiscoveryConfigurationResponseSchema,
  UpdateAutomatedDiscoveryConfigurationResponseSchema,
} from '../components'

const t = initTRPC.create()

export const automatedDiscoveryRouter = t.router({
  getAutomatedDiscoveryConfiguration: t.procedure
    .output(GetAutomatedDiscoveryConfigurationResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAutomatedDiscoveryConfiguration: t.procedure
    .input(
      z.object({
        status: z
          .enum(['ENABLED', 'DISABLED'])
          .meta({
            description:
              'The status of the automated sensitive data discovery configuration for an Amazon Macie account. Valid values are:',
          }),
      }),
    )
    .output(UpdateAutomatedDiscoveryConfigurationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
