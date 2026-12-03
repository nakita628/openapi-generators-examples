import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ListStandardsControlAssociationsResponseSchema } from '../components'

const t = initTRPC.create()

export const associationsSecurityControlIdRouter = t.router({
  getAssociationsSecurityControlId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          SecurityControlId: Schema.String.check(Schema.isPattern(/.*\S.*/)),
          NextToken: Schema.optionalKey(Schema.String),
          MaxResults: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListStandardsControlAssociationsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
