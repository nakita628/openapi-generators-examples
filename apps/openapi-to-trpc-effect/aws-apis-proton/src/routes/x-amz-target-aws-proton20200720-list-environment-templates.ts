import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ListEnvironmentTemplatesOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAwsProton20200720ListEnvironmentTemplatesRouter = t.router({
  postXAmzTargetAwsProton20200720ListEnvironmentTemplates: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          maxResults: Schema.optionalKey(Schema.String),
          nextToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListEnvironmentTemplatesOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
