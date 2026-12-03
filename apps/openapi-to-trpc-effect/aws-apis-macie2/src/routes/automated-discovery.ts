import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  GetAutomatedDiscoveryConfigurationResponseSchema,
  UpdateAutomatedDiscoveryConfigurationResponseSchema,
} from '../components'

const t = initTRPC.create()

export const automatedDiscoveryRouter = t.router({
  getAutomatedDiscoveryConfiguration: t.procedure
    .output(Schema.toStandardSchemaV1(GetAutomatedDiscoveryConfigurationResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAutomatedDiscoveryConfiguration: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status: Schema.Literals(['ENABLED', 'DISABLED']).annotate({
            description:
              'The status of the automated sensitive data discovery configuration for an Amazon Macie account. Valid values are:',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UpdateAutomatedDiscoveryConfigurationResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
