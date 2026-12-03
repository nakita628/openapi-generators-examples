import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.object({
        status: v.pipe(
          v.picklist(['ENABLED', 'DISABLED']),
          v.description(
            'The status of the automated sensitive data discovery configuration for an Amazon Macie account. Valid values are:',
          ),
        ),
      }),
    )
    .output(UpdateAutomatedDiscoveryConfigurationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
