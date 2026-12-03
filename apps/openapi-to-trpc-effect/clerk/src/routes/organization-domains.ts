import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import { OrganizationDomainsSchema } from '../components'

const t = initTRPC.create()

export const organizationDomainsRouter = t.router({
  getOrganizationDomains: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization_id: Schema.optionalKey(Schema.String),
          verified: Schema.optionalKey(Schema.Literals(['true', 'false'])),
          enrollment_mode: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'manual_invitation',
                'automatic_invitation',
                'automatic_suggestion',
                'enterprise_sso',
                '-manual_invitation',
                '-automatic_invitation',
                '-automatic_suggestion',
                '-enterprise_sso',
              ]),
            ),
          ),
          query: Schema.optionalKey(Schema.String),
          domains: Schema.optionalKey(Schema.Array(Schema.String)),
          order_by: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('-created_at'))),
          offset: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
          limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(500),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(10))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OrganizationDomainsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
