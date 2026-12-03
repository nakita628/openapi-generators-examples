import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import {
  AreaOfLawResponseSchema,
  AreaOfLawSchema,
  AttorneyRepresentationTypeResponseSchema,
  AttorneyRepresentationTypeSchema,
  AttorneyTypeResponseSchema,
  AttorneyTypeSchema,
  CaseClassResponseSchema,
  CaseClassSchema,
  CaseRelationshipTypeResponseSchema,
  CaseRelationshipTypeSchema,
  CaseStatusGroupResponseSchema,
  CaseStatusGroupSchema,
  CaseStatusResponseSchema,
  CaseStatusSchema,
  CaseTypeGroupResponseSchema,
  CaseTypeGroupSchema,
  CaseTypeResponseSchema,
  CaseTypeSchema,
  CauseOfActionAdditionalDataResponseSchema,
  CauseOfActionAdditionalDataSchema,
  CauseOfActionGroupResponseSchema,
  CauseOfActionGroupSchema,
  CauseOfActionResponseSchema,
  CauseOfActionSchema,
  ChargeAdditionalDataResponseSchema,
  ChargeAdditionalDataSchema,
  ChargeDegreeResponseSchema,
  ChargeDegreeSchema,
  ChargeGroupResponseSchema,
  ChargeGroupSchema,
  ChargeResponseSchema,
  ChargeSchema,
  ChargeSeverityResponseSchema,
  ChargeSeveritySchema,
  CourtLocationResponseSchema,
  CourtLocationSchema,
  CourtResponseSchema,
  CourtSchema,
  CourtServiceStatusResponseSchema,
  CourtServiceStatusSchema,
  CourtSystemResponseSchema,
  CourtSystemSchema,
  CourtTypeResponseSchema,
  CourtTypeSchema,
  JudgeTypeResponseSchema,
  JudgeTypeSchema,
  JurisdictionGeoResponseSchema,
  JurisdictionGeoSchema,
  PartyRoleGroupResponseSchema,
  PartyRoleGroupSchema,
  PartyRoleResponseSchema,
  PartyRoleSchema,
} from '../components'

const t = initTRPC.create()

export const masterDataRouter = t.router({
  getMasterDataAreaOfLaw: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          q: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 3, {
                expected: 'a string of at least 3 characters',
              }),
              Schema.makeFilter((input) => [...input].length <= 2000, {
                expected: 'a string of at most 2000 characters',
              }),
            ),
          ),
          pageNumber: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            ).annotate({ jsonSchemaExamples: [1] }),
          ),
          sort: Schema.Literal('name')
            .pipe(Schema.withDecodingDefault(Effect.succeed('name')))
            .annotate({ jsonSchemaExamples: ['name'] }),
          order: Schema.Literals(['asc', 'desc'])
            .pipe(Schema.withDecodingDefault(Effect.succeed('asc')))
            .annotate({ jsonSchemaExamples: ['asc'] }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AreaOfLawResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMasterDataAreaOfLawAreaOfLawId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          areaOfLawId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length === 18, {
              expected: 'a string of 18 characters',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AreaOfLawSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMasterDataAttorneyRepresentationType: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          q: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 3, {
                expected: 'a string of at least 3 characters',
              }),
              Schema.makeFilter((input) => [...input].length <= 2000, {
                expected: 'a string of at most 2000 characters',
              }),
            ),
          ),
          pageNumber: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            ).annotate({ jsonSchemaExamples: [1] }),
          ),
          sort: Schema.Literal('name')
            .pipe(Schema.withDecodingDefault(Effect.succeed('name')))
            .annotate({ jsonSchemaExamples: ['name'] }),
          order: Schema.Literals(['asc', 'desc'])
            .pipe(Schema.withDecodingDefault(Effect.succeed('asc')))
            .annotate({ jsonSchemaExamples: ['asc'] }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AttorneyRepresentationTypeResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMasterDataAttorneyRepresentationTypeAttorneyRepresentationTypeId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          attorneyRepresentationTypeId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length === 18, {
              expected: 'a string of 18 characters',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AttorneyRepresentationTypeSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMasterDataAttorneyType: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          q: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 3, {
                expected: 'a string of at least 3 characters',
              }),
              Schema.makeFilter((input) => [...input].length <= 2000, {
                expected: 'a string of at most 2000 characters',
              }),
            ),
          ),
          pageNumber: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            ).annotate({ jsonSchemaExamples: [1] }),
          ),
          sort: Schema.Literal('name')
            .pipe(Schema.withDecodingDefault(Effect.succeed('name')))
            .annotate({ jsonSchemaExamples: ['name'] }),
          order: Schema.Literals(['asc', 'desc'])
            .pipe(Schema.withDecodingDefault(Effect.succeed('asc')))
            .annotate({ jsonSchemaExamples: ['asc'] }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AttorneyTypeResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMasterDataAttorneyTypeAttorneyTypeId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          attorneyTypeId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length === 18, {
              expected: 'a string of 18 characters',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AttorneyTypeSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMasterDataCaseClass: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          q: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 3, {
                expected: 'a string of at least 3 characters',
              }),
              Schema.makeFilter((input) => [...input].length <= 2000, {
                expected: 'a string of at most 2000 characters',
              }),
            ),
          ),
          pageNumber: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            ).annotate({ jsonSchemaExamples: [1] }),
          ),
          sort: Schema.Literal('name')
            .pipe(Schema.withDecodingDefault(Effect.succeed('name')))
            .annotate({ jsonSchemaExamples: ['name'] }),
          order: Schema.Literals(['asc', 'desc'])
            .pipe(Schema.withDecodingDefault(Effect.succeed('asc')))
            .annotate({ jsonSchemaExamples: ['asc'] }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CaseClassResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMasterDataCaseClassCaseClassId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          caseClassId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length === 18, {
              expected: 'a string of 18 characters',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CaseClassSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMasterDataCaseRelationshipType: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          q: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 3, {
                expected: 'a string of at least 3 characters',
              }),
              Schema.makeFilter((input) => [...input].length <= 2000, {
                expected: 'a string of at most 2000 characters',
              }),
            ),
          ),
          pageNumber: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            ).annotate({ jsonSchemaExamples: [1] }),
          ),
          sort: Schema.Literal('name')
            .pipe(Schema.withDecodingDefault(Effect.succeed('name')))
            .annotate({ jsonSchemaExamples: ['name'] }),
          order: Schema.Literals(['asc', 'desc'])
            .pipe(Schema.withDecodingDefault(Effect.succeed('asc')))
            .annotate({ jsonSchemaExamples: ['asc'] }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CaseRelationshipTypeResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMasterDataCaseRelationshipTypeCaseRelationshipTypeId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          caseRelationshipTypeId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length === 18, {
              expected: 'a string of 18 characters',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CaseRelationshipTypeSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMasterDataCaseStatus: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          q: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 3, {
                expected: 'a string of at least 3 characters',
              }),
              Schema.makeFilter((input) => [...input].length <= 2000, {
                expected: 'a string of at most 2000 characters',
              }),
            ),
          ),
          pageNumber: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            ).annotate({ jsonSchemaExamples: [1] }),
          ),
          sort: Schema.Literal('name')
            .pipe(Schema.withDecodingDefault(Effect.succeed('name')))
            .annotate({ jsonSchemaExamples: ['name'] }),
          order: Schema.Literals(['asc', 'desc'])
            .pipe(Schema.withDecodingDefault(Effect.succeed('asc')))
            .annotate({ jsonSchemaExamples: ['asc'] }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CaseStatusResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMasterDataCaseStatusCaseStatusId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          caseStatusId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length === 18, {
              expected: 'a string of 18 characters',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CaseStatusSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMasterDataCaseStatusGroup: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          q: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 3, {
                expected: 'a string of at least 3 characters',
              }),
              Schema.makeFilter((input) => [...input].length <= 2000, {
                expected: 'a string of at most 2000 characters',
              }),
            ),
          ),
          pageNumber: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            ).annotate({ jsonSchemaExamples: [1] }),
          ),
          sort: Schema.Literal('name')
            .pipe(Schema.withDecodingDefault(Effect.succeed('name')))
            .annotate({ jsonSchemaExamples: ['name'] }),
          order: Schema.Literals(['asc', 'desc'])
            .pipe(Schema.withDecodingDefault(Effect.succeed('asc')))
            .annotate({ jsonSchemaExamples: ['asc'] }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CaseStatusGroupResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMasterDataCaseStatusGroupCaseStatusGroupId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          caseStatusGroupId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length === 18, {
              expected: 'a string of 18 characters',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CaseStatusGroupSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMasterDataCaseType: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          q: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 3, {
                expected: 'a string of at least 3 characters',
              }),
              Schema.makeFilter((input) => [...input].length <= 2000, {
                expected: 'a string of at most 2000 characters',
              }),
            ),
          ),
          pageNumber: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            ).annotate({ jsonSchemaExamples: [1] }),
          ),
          sort: Schema.Literal('name')
            .pipe(Schema.withDecodingDefault(Effect.succeed('name')))
            .annotate({ jsonSchemaExamples: ['name'] }),
          order: Schema.Literals(['asc', 'desc'])
            .pipe(Schema.withDecodingDefault(Effect.succeed('asc')))
            .annotate({ jsonSchemaExamples: ['asc'] }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CaseTypeResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMasterDataCaseTypeCaseTypeId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          caseTypeId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length === 18, {
              expected: 'a string of 18 characters',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CaseTypeSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMasterDataCaseTypeGroup: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          q: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 3, {
                expected: 'a string of at least 3 characters',
              }),
              Schema.makeFilter((input) => [...input].length <= 2000, {
                expected: 'a string of at most 2000 characters',
              }),
            ),
          ),
          pageNumber: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            ).annotate({ jsonSchemaExamples: [1] }),
          ),
          sort: Schema.Literal('name')
            .pipe(Schema.withDecodingDefault(Effect.succeed('name')))
            .annotate({ jsonSchemaExamples: ['name'] }),
          order: Schema.Literals(['asc', 'desc'])
            .pipe(Schema.withDecodingDefault(Effect.succeed('asc')))
            .annotate({ jsonSchemaExamples: ['asc'] }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CaseTypeGroupResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMasterDataCaseTypeGroupCaseTypeGroupId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          caseTypeGroupId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length === 18, {
              expected: 'a string of 18 characters',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CaseTypeGroupSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMasterDataCauseOfAction: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          q: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 3, {
                expected: 'a string of at least 3 characters',
              }),
              Schema.makeFilter((input) => [...input].length <= 2000, {
                expected: 'a string of at most 2000 characters',
              }),
            ),
          ),
          pageNumber: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            ).annotate({ jsonSchemaExamples: [1] }),
          ),
          sort: Schema.Literal('name')
            .pipe(Schema.withDecodingDefault(Effect.succeed('name')))
            .annotate({ jsonSchemaExamples: ['name'] }),
          order: Schema.Literals(['asc', 'desc'])
            .pipe(Schema.withDecodingDefault(Effect.succeed('asc')))
            .annotate({ jsonSchemaExamples: ['asc'] }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CauseOfActionResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMasterDataCauseOfActionCauseOfActionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          causeOfActionId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length === 18, {
              expected: 'a string of 18 characters',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CauseOfActionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMasterDataCauseOfActionAdditionalData: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          q: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 3, {
                expected: 'a string of at least 3 characters',
              }),
              Schema.makeFilter((input) => [...input].length <= 2000, {
                expected: 'a string of at most 2000 characters',
              }),
            ),
          ),
          pageNumber: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            ).annotate({ jsonSchemaExamples: [1] }),
          ),
          sort: Schema.Literal('name')
            .pipe(Schema.withDecodingDefault(Effect.succeed('name')))
            .annotate({ jsonSchemaExamples: ['name'] }),
          order: Schema.Literals(['asc', 'desc'])
            .pipe(Schema.withDecodingDefault(Effect.succeed('asc')))
            .annotate({ jsonSchemaExamples: ['asc'] }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CauseOfActionAdditionalDataResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMasterDataCauseOfActionAdditionalDataCauseOfActionAdditionalDataId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          causeOfActionAdditionalDataId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length === 18, {
              expected: 'a string of 18 characters',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CauseOfActionAdditionalDataSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMasterDataCauseOfActionGroup: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          q: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 3, {
                expected: 'a string of at least 3 characters',
              }),
              Schema.makeFilter((input) => [...input].length <= 2000, {
                expected: 'a string of at most 2000 characters',
              }),
            ),
          ),
          pageNumber: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            ).annotate({ jsonSchemaExamples: [1] }),
          ),
          sort: Schema.Literal('name')
            .pipe(Schema.withDecodingDefault(Effect.succeed('name')))
            .annotate({ jsonSchemaExamples: ['name'] }),
          order: Schema.Literals(['asc', 'desc'])
            .pipe(Schema.withDecodingDefault(Effect.succeed('asc')))
            .annotate({ jsonSchemaExamples: ['asc'] }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CauseOfActionGroupResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMasterDataCauseOfActionGroupCauseOfActionGroupId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          causeOfActionGroupId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length === 18, {
              expected: 'a string of 18 characters',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CauseOfActionGroupSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMasterDataCharge: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          q: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 3, {
                expected: 'a string of at least 3 characters',
              }),
              Schema.makeFilter((input) => [...input].length <= 2000, {
                expected: 'a string of at most 2000 characters',
              }),
            ),
          ),
          pageNumber: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            ).annotate({ jsonSchemaExamples: [1] }),
          ),
          sort: Schema.Literal('name')
            .pipe(Schema.withDecodingDefault(Effect.succeed('name')))
            .annotate({ jsonSchemaExamples: ['name'] }),
          order: Schema.Literals(['asc', 'desc'])
            .pipe(Schema.withDecodingDefault(Effect.succeed('asc')))
            .annotate({ jsonSchemaExamples: ['asc'] }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ChargeResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMasterDataChargeChargeId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          chargeId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length === 18, {
              expected: 'a string of 18 characters',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ChargeSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMasterDataChargeAdditionalData: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          q: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 3, {
                expected: 'a string of at least 3 characters',
              }),
              Schema.makeFilter((input) => [...input].length <= 2000, {
                expected: 'a string of at most 2000 characters',
              }),
            ),
          ),
          pageNumber: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            ).annotate({ jsonSchemaExamples: [1] }),
          ),
          sort: Schema.Literal('name')
            .pipe(Schema.withDecodingDefault(Effect.succeed('name')))
            .annotate({ jsonSchemaExamples: ['name'] }),
          order: Schema.Literals(['asc', 'desc'])
            .pipe(Schema.withDecodingDefault(Effect.succeed('asc')))
            .annotate({ jsonSchemaExamples: ['asc'] }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ChargeAdditionalDataResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMasterDataChargeAdditionalDataChargeAdditionalDataId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          chargeAdditionalDataId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length === 18, {
              expected: 'a string of 18 characters',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ChargeAdditionalDataSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMasterDataChargeDegree: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          q: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 3, {
                expected: 'a string of at least 3 characters',
              }),
              Schema.makeFilter((input) => [...input].length <= 2000, {
                expected: 'a string of at most 2000 characters',
              }),
            ),
          ),
          pageNumber: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            ).annotate({ jsonSchemaExamples: [1] }),
          ),
          sort: Schema.Literal('name')
            .pipe(Schema.withDecodingDefault(Effect.succeed('name')))
            .annotate({ jsonSchemaExamples: ['name'] }),
          order: Schema.Literals(['asc', 'desc'])
            .pipe(Schema.withDecodingDefault(Effect.succeed('asc')))
            .annotate({ jsonSchemaExamples: ['asc'] }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ChargeDegreeResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMasterDataChargeDegreeChargeDegreeId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          chargeDegreeId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length === 18, {
              expected: 'a string of 18 characters',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ChargeDegreeSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMasterDataChargeGroup: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          q: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 3, {
                expected: 'a string of at least 3 characters',
              }),
              Schema.makeFilter((input) => [...input].length <= 2000, {
                expected: 'a string of at most 2000 characters',
              }),
            ),
          ),
          pageNumber: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            ).annotate({ jsonSchemaExamples: [1] }),
          ),
          sort: Schema.Literal('name')
            .pipe(Schema.withDecodingDefault(Effect.succeed('name')))
            .annotate({ jsonSchemaExamples: ['name'] }),
          order: Schema.Literals(['asc', 'desc'])
            .pipe(Schema.withDecodingDefault(Effect.succeed('asc')))
            .annotate({ jsonSchemaExamples: ['asc'] }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ChargeGroupResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMasterDataChargeGroupChargeGroupId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          chargeGroupId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length === 18, {
              expected: 'a string of 18 characters',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ChargeGroupSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMasterDataChargeSeverity: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          q: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 3, {
                expected: 'a string of at least 3 characters',
              }),
              Schema.makeFilter((input) => [...input].length <= 2000, {
                expected: 'a string of at most 2000 characters',
              }),
            ),
          ),
          pageNumber: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            ).annotate({ jsonSchemaExamples: [1] }),
          ),
          sort: Schema.Literal('name')
            .pipe(Schema.withDecodingDefault(Effect.succeed('name')))
            .annotate({ jsonSchemaExamples: ['name'] }),
          order: Schema.Literals(['asc', 'desc'])
            .pipe(Schema.withDecodingDefault(Effect.succeed('asc')))
            .annotate({ jsonSchemaExamples: ['asc'] }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ChargeSeverityResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMasterDataChargeSeverityChargeSeverityId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          chargeSeverityId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length === 18, {
              expected: 'a string of 18 characters',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ChargeSeveritySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMasterDataCourt: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          q: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 3, {
                expected: 'a string of at least 3 characters',
              }),
              Schema.makeFilter((input) => [...input].length <= 2000, {
                expected: 'a string of at most 2000 characters',
              }),
            ),
          ),
          pageNumber: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            ).annotate({ jsonSchemaExamples: [1] }),
          ),
          sort: Schema.Literal('name')
            .pipe(Schema.withDecodingDefault(Effect.succeed('name')))
            .annotate({ jsonSchemaExamples: ['name'] }),
          order: Schema.Literals(['asc', 'desc'])
            .pipe(Schema.withDecodingDefault(Effect.succeed('asc')))
            .annotate({ jsonSchemaExamples: ['asc'] }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CourtResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMasterDataCourtCourtId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          courtId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length === 18, {
              expected: 'a string of 18 characters',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CourtSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMasterDataCourtCourtIdAppealCourts: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          courtId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length === 18, {
              expected: 'a string of 18 characters',
            }),
          ),
          pageNumber: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            ).annotate({ jsonSchemaExamples: [1] }),
          ),
          sort: Schema.Literal('name')
            .pipe(Schema.withDecodingDefault(Effect.succeed('name')))
            .annotate({ jsonSchemaExamples: ['name'] }),
          order: Schema.Literals(['asc', 'desc'])
            .pipe(Schema.withDecodingDefault(Effect.succeed('asc')))
            .annotate({ jsonSchemaExamples: ['asc'] }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CourtResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMasterDataCourtCourtIdCourtLocations: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          courtId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length === 18, {
              expected: 'a string of 18 characters',
            }),
          ),
          pageNumber: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            ).annotate({ jsonSchemaExamples: [1] }),
          ),
          sort: Schema.Literal('name')
            .pipe(Schema.withDecodingDefault(Effect.succeed('name')))
            .annotate({ jsonSchemaExamples: ['name'] }),
          order: Schema.Literals(['asc', 'desc'])
            .pipe(Schema.withDecodingDefault(Effect.succeed('asc')))
            .annotate({ jsonSchemaExamples: ['asc'] }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CourtLocationResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMasterDataCourtCourtIdJurisdictionGeo: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          courtId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length === 18, {
              expected: 'a string of 18 characters',
            }),
          ),
          pageNumber: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            ).annotate({ jsonSchemaExamples: [1] }),
          ),
          sort: Schema.Literal('state')
            .pipe(Schema.withDecodingDefault(Effect.succeed('state')))
            .annotate({ jsonSchemaExamples: ['state'] }),
          order: Schema.Literals(['asc', 'desc'])
            .pipe(Schema.withDecodingDefault(Effect.succeed('asc')))
            .annotate({ jsonSchemaExamples: ['asc'] }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(JurisdictionGeoResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMasterDataCourtLocation: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          q: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 3, {
                expected: 'a string of at least 3 characters',
              }),
              Schema.makeFilter((input) => [...input].length <= 2000, {
                expected: 'a string of at most 2000 characters',
              }),
            ),
          ),
          pageNumber: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            ).annotate({ jsonSchemaExamples: [1] }),
          ),
          sort: Schema.Literal('name')
            .pipe(Schema.withDecodingDefault(Effect.succeed('name')))
            .annotate({ jsonSchemaExamples: ['name'] }),
          order: Schema.Literals(['asc', 'desc'])
            .pipe(Schema.withDecodingDefault(Effect.succeed('asc')))
            .annotate({ jsonSchemaExamples: ['asc'] }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CourtLocationResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMasterDataCourtLocationCourtLocationId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          courtLocationId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length === 18, {
              expected: 'a string of 18 characters',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CourtLocationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMasterDataCourtLocationCourtLocationIdCourts: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          courtLocationId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length === 18, {
              expected: 'a string of 18 characters',
            }),
          ),
          pageNumber: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            ).annotate({ jsonSchemaExamples: [1] }),
          ),
          sort: Schema.Literal('name')
            .pipe(Schema.withDecodingDefault(Effect.succeed('name')))
            .annotate({ jsonSchemaExamples: ['name'] }),
          order: Schema.Literals(['asc', 'desc'])
            .pipe(Schema.withDecodingDefault(Effect.succeed('asc')))
            .annotate({ jsonSchemaExamples: ['asc'] }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CourtResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMasterDataCourtServiceStatus: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          q: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 3, {
                expected: 'a string of at least 3 characters',
              }),
              Schema.makeFilter((input) => [...input].length <= 2000, {
                expected: 'a string of at most 2000 characters',
              }),
            ),
          ),
          pageNumber: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            ).annotate({ jsonSchemaExamples: [1] }),
          ),
          sort: Schema.Literal('name')
            .pipe(Schema.withDecodingDefault(Effect.succeed('name')))
            .annotate({ jsonSchemaExamples: ['name'] }),
          order: Schema.Literals(['asc', 'desc'])
            .pipe(Schema.withDecodingDefault(Effect.succeed('asc')))
            .annotate({ jsonSchemaExamples: ['asc'] }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CourtServiceStatusResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMasterDataCourtServiceStatusCourtServiceStatusId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          courtServiceStatusId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length === 18, {
              expected: 'a string of 18 characters',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CourtServiceStatusSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMasterDataCourtSystem: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          q: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 3, {
                expected: 'a string of at least 3 characters',
              }),
              Schema.makeFilter((input) => [...input].length <= 2000, {
                expected: 'a string of at most 2000 characters',
              }),
            ),
          ),
          pageNumber: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            ).annotate({ jsonSchemaExamples: [1] }),
          ),
          sort: Schema.Literal('name')
            .pipe(Schema.withDecodingDefault(Effect.succeed('name')))
            .annotate({ jsonSchemaExamples: ['name'] }),
          order: Schema.Literals(['asc', 'desc'])
            .pipe(Schema.withDecodingDefault(Effect.succeed('asc')))
            .annotate({ jsonSchemaExamples: ['asc'] }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CourtSystemResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMasterDataCourtSystemCourtSystemId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          courtSystemId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length === 18, {
              expected: 'a string of 18 characters',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CourtSystemSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMasterDataCourtType: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          q: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 3, {
                expected: 'a string of at least 3 characters',
              }),
              Schema.makeFilter((input) => [...input].length <= 2000, {
                expected: 'a string of at most 2000 characters',
              }),
            ),
          ),
          pageNumber: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            ).annotate({ jsonSchemaExamples: [1] }),
          ),
          sort: Schema.Literal('name')
            .pipe(Schema.withDecodingDefault(Effect.succeed('name')))
            .annotate({ jsonSchemaExamples: ['name'] }),
          order: Schema.Literals(['asc', 'desc'])
            .pipe(Schema.withDecodingDefault(Effect.succeed('asc')))
            .annotate({ jsonSchemaExamples: ['asc'] }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CourtTypeResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMasterDataCourtTypeCourtTypeId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          courtTypeId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length === 18, {
              expected: 'a string of 18 characters',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CourtTypeSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMasterDataJudgeType: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          q: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 3, {
                expected: 'a string of at least 3 characters',
              }),
              Schema.makeFilter((input) => [...input].length <= 2000, {
                expected: 'a string of at most 2000 characters',
              }),
            ),
          ),
          pageNumber: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            ).annotate({ jsonSchemaExamples: [1] }),
          ),
          sort: Schema.Literal('name')
            .pipe(Schema.withDecodingDefault(Effect.succeed('name')))
            .annotate({ jsonSchemaExamples: ['name'] }),
          order: Schema.Literals(['asc', 'desc'])
            .pipe(Schema.withDecodingDefault(Effect.succeed('asc')))
            .annotate({ jsonSchemaExamples: ['asc'] }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(JudgeTypeResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMasterDataJudgeTypeJudgeTypeId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          judgeTypeId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length === 18, {
              expected: 'a string of 18 characters',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(JudgeTypeSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMasterDataJurisdictionGeo: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          q: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 3, {
                expected: 'a string of at least 3 characters',
              }),
              Schema.makeFilter((input) => [...input].length <= 2000, {
                expected: 'a string of at most 2000 characters',
              }),
            ),
          ),
          pageNumber: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            ).annotate({ jsonSchemaExamples: [1] }),
          ),
          sort: Schema.Literal('state')
            .pipe(Schema.withDecodingDefault(Effect.succeed('state')))
            .annotate({ jsonSchemaExamples: ['state'] }),
          order: Schema.Literals(['asc', 'desc'])
            .pipe(Schema.withDecodingDefault(Effect.succeed('asc')))
            .annotate({ jsonSchemaExamples: ['asc'] }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(JurisdictionGeoResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMasterDataJurisdictionGeoJurisdictionGeoId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          jurisdictionGeoId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length === 18, {
              expected: 'a string of 18 characters',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(JurisdictionGeoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMasterDataJurisdictionGeoJurisdictionGeoIdCourts: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          jurisdictionGeoId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length === 18, {
              expected: 'a string of 18 characters',
            }),
          ),
          pageNumber: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            ).annotate({ jsonSchemaExamples: [1] }),
          ),
          sort: Schema.Literal('name')
            .pipe(Schema.withDecodingDefault(Effect.succeed('name')))
            .annotate({ jsonSchemaExamples: ['name'] }),
          order: Schema.Literals(['asc', 'desc'])
            .pipe(Schema.withDecodingDefault(Effect.succeed('asc')))
            .annotate({ jsonSchemaExamples: ['asc'] }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CourtResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMasterDataPartyRole: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          q: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 3, {
                expected: 'a string of at least 3 characters',
              }),
              Schema.makeFilter((input) => [...input].length <= 2000, {
                expected: 'a string of at most 2000 characters',
              }),
            ),
          ),
          pageNumber: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            ).annotate({ jsonSchemaExamples: [1] }),
          ),
          sort: Schema.Literal('name')
            .pipe(Schema.withDecodingDefault(Effect.succeed('name')))
            .annotate({ jsonSchemaExamples: ['name'] }),
          order: Schema.Literals(['asc', 'desc'])
            .pipe(Schema.withDecodingDefault(Effect.succeed('asc')))
            .annotate({ jsonSchemaExamples: ['asc'] }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PartyRoleResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMasterDataPartyRolePartyRoleId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          partyRoleId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length === 18, {
              expected: 'a string of 18 characters',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PartyRoleSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMasterDataPartyRoleGroup: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          q: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 3, {
                expected: 'a string of at least 3 characters',
              }),
              Schema.makeFilter((input) => [...input].length <= 2000, {
                expected: 'a string of at most 2000 characters',
              }),
            ),
          ),
          pageNumber: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            ).annotate({ jsonSchemaExamples: [1] }),
          ),
          sort: Schema.Literal('name')
            .pipe(Schema.withDecodingDefault(Effect.succeed('name')))
            .annotate({ jsonSchemaExamples: ['name'] }),
          order: Schema.Literals(['asc', 'desc'])
            .pipe(Schema.withDecodingDefault(Effect.succeed('asc')))
            .annotate({ jsonSchemaExamples: ['asc'] }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PartyRoleGroupResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMasterDataPartyRoleGroupPartyRoleGroupId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          partyRoleGroupId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length === 18, {
              expected: 'a string of 18 characters',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PartyRoleGroupSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
