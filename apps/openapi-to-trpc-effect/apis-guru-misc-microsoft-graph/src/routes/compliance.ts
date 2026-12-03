import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { MicrosoftGraphComplianceSchema } from '../components'

const t = initTRPC.create()

export const complianceRouter = t.router({
  getCompliance: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          $select: Schema.optionalKey(Schema.Array(Schema.String).check(Schema.isUnique())),
          $expand: Schema.optionalKey(Schema.Array(Schema.Literal('*')).check(Schema.isUnique())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MicrosoftGraphComplianceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchCompliance: t.procedure
    .input(Schema.toStandardSchemaV1(MicrosoftGraphComplianceSchema))
    .output(Schema.toStandardSchemaV1(MicrosoftGraphComplianceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
