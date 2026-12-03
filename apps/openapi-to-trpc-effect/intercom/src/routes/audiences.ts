import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  AudienceListSchema,
  AudienceSchema,
  CreateAudienceRequestSchema,
  PredicateSchema,
} from '../components'

const t = initTRPC.create()

export const audiencesRouter = t.router({
  getAudiences: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          per_page: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(50)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AudienceListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAudiences: t.procedure
    .input(Schema.toStandardSchemaV1(CreateAudienceRequestSchema))
    .output(Schema.toStandardSchemaV1(AudienceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAudiencesId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(AudienceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAudiencesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          name: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The name of the audience.',
              jsonSchemaExamples: ['Enterprise Accounts'],
            }),
          ),
          predicates: Schema.optionalKey(
            Schema.Array(PredicateSchema).annotate({
              description: 'The predicates that define which contacts belong to the audience.',
              jsonSchemaExamples: [
                [
                  {
                    attribute: 'custom_attributes.plan',
                    type: 'string',
                    comparison: 'eq',
                    value: 'enterprise',
                  },
                ],
              ],
            }),
          ),
          role_predicates: Schema.optionalKey(
            Schema.Array(PredicateSchema).annotate({
              description:
                'Role-based predicates that further filter audience membership by contact role.',
              jsonSchemaExamples: [
                [
                  {
                    attribute: 'role',
                    type: 'role',
                    comparison: 'in',
                    value: ['user_role', 'contact_role', 'visitor_role'],
                  },
                ],
              ],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AudienceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAudiencesId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
