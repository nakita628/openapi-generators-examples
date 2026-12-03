import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import { MemberSchema, MemberSponsoredLegislationSchema, MembersSchema } from '../components'

const t = initTRPC.create()

export const memberRouter = t.router({
  getMember: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          format: Schema.Literals(['xml', 'json']).pipe(
            Schema.withDecodingDefault(Effect.succeed('xml')),
          ),
          offset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          fromDateTime: Schema.optionalKey(Schema.String),
          toDateTime: Schema.optionalKey(Schema.String),
          currentMember: Schema.optionalKey(
            Schema.Boolean.annotate({ jsonSchemaExamples: [true] }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MembersSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMemberBioguideId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          bioguideId: Schema.String,
          format: Schema.Literals(['xml', 'json']).pipe(
            Schema.withDecodingDefault(Effect.succeed('xml')),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MemberSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMemberBioguideIdSponsoredLegislation: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          bioguideId: Schema.String,
          format: Schema.Literals(['xml', 'json']).pipe(
            Schema.withDecodingDefault(Effect.succeed('xml')),
          ),
          offset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MemberSponsoredLegislationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMemberBioguideIdCosponsoredLegislation: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          bioguideId: Schema.String,
          format: Schema.Literals(['xml', 'json']).pipe(
            Schema.withDecodingDefault(Effect.succeed('xml')),
          ),
          offset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MemberSponsoredLegislationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMemberCongressCongress: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          congress: Schema.Number.check(
            Schema.isInt32(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(119),
          ),
          format: Schema.Literals(['xml', 'json']).pipe(
            Schema.withDecodingDefault(Effect.succeed('xml')),
          ),
          offset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          currentMember: Schema.optionalKey(
            Schema.Boolean.annotate({ jsonSchemaExamples: [true] }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MembersSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMemberStateCode: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          stateCode: Schema.String,
          format: Schema.Literals(['xml', 'json']).pipe(
            Schema.withDecodingDefault(Effect.succeed('xml')),
          ),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          currentMember: Schema.optionalKey(
            Schema.Boolean.annotate({ jsonSchemaExamples: [true] }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MembersSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMemberStateCodeDistrict: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          stateCode: Schema.String,
          district: Schema.Number.check(Schema.isInt()),
          format: Schema.Literals(['xml', 'json']).pipe(
            Schema.withDecodingDefault(Effect.succeed('xml')),
          ),
          currentMember: Schema.optionalKey(
            Schema.Boolean.annotate({ jsonSchemaExamples: [true] }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MembersSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMemberCongressCongressStateCodeDistrict: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          stateCode: Schema.String,
          district: Schema.Number.check(Schema.isInt()),
          congress: Schema.Number.check(
            Schema.isInt32(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(119),
          ),
          format: Schema.Literals(['xml', 'json']).pipe(
            Schema.withDecodingDefault(Effect.succeed('xml')),
          ),
          currentMember: Schema.optionalKey(
            Schema.Boolean.annotate({ jsonSchemaExamples: [true] }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MembersSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
