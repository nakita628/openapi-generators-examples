import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import { OrganizationInvitationsWithPublicOrganizationDataSchema } from '../components'

const t = initTRPC.create()

export const organizationInvitationsRouter = t.router({
  getOrganizationInvitations: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          order_by: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('-created_at'))),
          status: Schema.optionalKey(
            Schema.Literals(['pending', 'accepted', 'revoked', 'expired']),
          ),
          query: Schema.optionalKey(Schema.String),
          limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(500),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(10))),
          offset: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OrganizationInvitationsWithPublicOrganizationDataSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
