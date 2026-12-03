import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ListSecurityProfilesForTargetResponseSchema } from '../components'

const t = initTRPC.create()

export const securityProfilesForTargetSecurityProfileTargetArnRouter = t.router({
  getSecurityProfilesForTargetSecurityProfileTargetArn: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          nextToken: Schema.optionalKey(Schema.String),
          maxResults: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(250),
            ),
          ),
          recursive: Schema.optionalKey(Schema.Boolean),
          securityProfileTargetArn: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListSecurityProfilesForTargetResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
