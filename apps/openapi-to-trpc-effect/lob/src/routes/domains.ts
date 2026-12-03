import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import {
  DomainDeleteSchema,
  DomainResponseSchema,
  DomainsResponseSchema,
  DomainsSchema,
} from '../components'

const t = initTRPC.create()

export const domainsRouter = t.router({
  getDomainsDomainId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ domain_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(DomainResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDomainsDomainId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ domain_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(DomainDeleteSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDomains: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          )
            .pipe(Schema.withDecodingDefault(Effect.succeed(10)))
            .annotate({ jsonSchemaExamples: [10] }),
          'before/after': Schema.optionalKey(
            Schema.Struct({
              before: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'A reference to a list entry used for paginating to the previous set of entries. This field is pre-populated in the `previous_url` field in the return response.\n',
                }),
              ),
              after: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'A reference to a list entry used for paginating to the next set of entries. This field is pre-populated in the `next_url` field in the return response.\n',
                }),
              ),
            }).check(
              Schema.makeFilter((input) =>
                Schema.is(Schema.Union([Schema.Unknown, Schema.Unknown]))(input),
              ),
            ),
          ),
          status: Schema.optionalKey(Schema.Literals(['configured', 'not_configured'])),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DomainsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDomains: t.procedure
    .input(Schema.toStandardSchemaV1(DomainsSchema))
    .output(Schema.toStandardSchemaV1(DomainResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
