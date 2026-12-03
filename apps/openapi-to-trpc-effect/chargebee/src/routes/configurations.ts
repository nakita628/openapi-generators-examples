import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ConfigurationSchema } from '../components'

const t = initTRPC.create()

export const configurationsRouter = t.router({
  getConfigurations: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          configurations: Schema.Array(
            ConfigurationSchema.annotate({
              description: 'Resource object representing configuration',
            }),
          ).annotate({
            description: 'Resource object representing configuration\n',
            jsonSchemaExamples: [null],
          }),
        }).annotate({ jsonSchemaExamples: [null] }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
