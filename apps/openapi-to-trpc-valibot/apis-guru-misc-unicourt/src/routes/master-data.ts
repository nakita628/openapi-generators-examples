import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.object({
        q: v.optional(v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(2000))),
        pageNumber: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)),
            v.metadata({ examples: [1] }),
          ),
        ),
        sort: v.pipe(v.optional(v.literal('name'), 'name'), v.metadata({ examples: ['name'] })),
        order: v.pipe(
          v.optional(v.picklist(['asc', 'desc']), 'asc'),
          v.metadata({ examples: ['asc'] }),
        ),
      }),
    )
    .output(AreaOfLawResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMasterDataAreaOfLawAreaOfLawId: t.procedure
    .input(v.object({ areaOfLawId: v.pipe(v.string(), v.codePoints(18)) }))
    .output(AreaOfLawSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMasterDataAttorneyRepresentationType: t.procedure
    .input(
      v.object({
        q: v.optional(v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(2000))),
        pageNumber: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)),
            v.metadata({ examples: [1] }),
          ),
        ),
        sort: v.pipe(v.optional(v.literal('name'), 'name'), v.metadata({ examples: ['name'] })),
        order: v.pipe(
          v.optional(v.picklist(['asc', 'desc']), 'asc'),
          v.metadata({ examples: ['asc'] }),
        ),
      }),
    )
    .output(AttorneyRepresentationTypeResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMasterDataAttorneyRepresentationTypeAttorneyRepresentationTypeId: t.procedure
    .input(v.object({ attorneyRepresentationTypeId: v.pipe(v.string(), v.codePoints(18)) }))
    .output(AttorneyRepresentationTypeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMasterDataAttorneyType: t.procedure
    .input(
      v.object({
        q: v.optional(v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(2000))),
        pageNumber: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)),
            v.metadata({ examples: [1] }),
          ),
        ),
        sort: v.pipe(v.optional(v.literal('name'), 'name'), v.metadata({ examples: ['name'] })),
        order: v.pipe(
          v.optional(v.picklist(['asc', 'desc']), 'asc'),
          v.metadata({ examples: ['asc'] }),
        ),
      }),
    )
    .output(AttorneyTypeResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMasterDataAttorneyTypeAttorneyTypeId: t.procedure
    .input(v.object({ attorneyTypeId: v.pipe(v.string(), v.codePoints(18)) }))
    .output(AttorneyTypeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMasterDataCaseClass: t.procedure
    .input(
      v.object({
        q: v.optional(v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(2000))),
        pageNumber: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)),
            v.metadata({ examples: [1] }),
          ),
        ),
        sort: v.pipe(v.optional(v.literal('name'), 'name'), v.metadata({ examples: ['name'] })),
        order: v.pipe(
          v.optional(v.picklist(['asc', 'desc']), 'asc'),
          v.metadata({ examples: ['asc'] }),
        ),
      }),
    )
    .output(CaseClassResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMasterDataCaseClassCaseClassId: t.procedure
    .input(v.object({ caseClassId: v.pipe(v.string(), v.codePoints(18)) }))
    .output(CaseClassSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMasterDataCaseRelationshipType: t.procedure
    .input(
      v.object({
        q: v.optional(v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(2000))),
        pageNumber: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)),
            v.metadata({ examples: [1] }),
          ),
        ),
        sort: v.pipe(v.optional(v.literal('name'), 'name'), v.metadata({ examples: ['name'] })),
        order: v.pipe(
          v.optional(v.picklist(['asc', 'desc']), 'asc'),
          v.metadata({ examples: ['asc'] }),
        ),
      }),
    )
    .output(CaseRelationshipTypeResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMasterDataCaseRelationshipTypeCaseRelationshipTypeId: t.procedure
    .input(v.object({ caseRelationshipTypeId: v.pipe(v.string(), v.codePoints(18)) }))
    .output(CaseRelationshipTypeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMasterDataCaseStatus: t.procedure
    .input(
      v.object({
        q: v.optional(v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(2000))),
        pageNumber: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)),
            v.metadata({ examples: [1] }),
          ),
        ),
        sort: v.pipe(v.optional(v.literal('name'), 'name'), v.metadata({ examples: ['name'] })),
        order: v.pipe(
          v.optional(v.picklist(['asc', 'desc']), 'asc'),
          v.metadata({ examples: ['asc'] }),
        ),
      }),
    )
    .output(CaseStatusResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMasterDataCaseStatusCaseStatusId: t.procedure
    .input(v.object({ caseStatusId: v.pipe(v.string(), v.codePoints(18)) }))
    .output(CaseStatusSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMasterDataCaseStatusGroup: t.procedure
    .input(
      v.object({
        q: v.optional(v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(2000))),
        pageNumber: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)),
            v.metadata({ examples: [1] }),
          ),
        ),
        sort: v.pipe(v.optional(v.literal('name'), 'name'), v.metadata({ examples: ['name'] })),
        order: v.pipe(
          v.optional(v.picklist(['asc', 'desc']), 'asc'),
          v.metadata({ examples: ['asc'] }),
        ),
      }),
    )
    .output(CaseStatusGroupResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMasterDataCaseStatusGroupCaseStatusGroupId: t.procedure
    .input(v.object({ caseStatusGroupId: v.pipe(v.string(), v.codePoints(18)) }))
    .output(CaseStatusGroupSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMasterDataCaseType: t.procedure
    .input(
      v.object({
        q: v.optional(v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(2000))),
        pageNumber: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)),
            v.metadata({ examples: [1] }),
          ),
        ),
        sort: v.pipe(v.optional(v.literal('name'), 'name'), v.metadata({ examples: ['name'] })),
        order: v.pipe(
          v.optional(v.picklist(['asc', 'desc']), 'asc'),
          v.metadata({ examples: ['asc'] }),
        ),
      }),
    )
    .output(CaseTypeResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMasterDataCaseTypeCaseTypeId: t.procedure
    .input(v.object({ caseTypeId: v.pipe(v.string(), v.codePoints(18)) }))
    .output(CaseTypeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMasterDataCaseTypeGroup: t.procedure
    .input(
      v.object({
        q: v.optional(v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(2000))),
        pageNumber: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)),
            v.metadata({ examples: [1] }),
          ),
        ),
        sort: v.pipe(v.optional(v.literal('name'), 'name'), v.metadata({ examples: ['name'] })),
        order: v.pipe(
          v.optional(v.picklist(['asc', 'desc']), 'asc'),
          v.metadata({ examples: ['asc'] }),
        ),
      }),
    )
    .output(CaseTypeGroupResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMasterDataCaseTypeGroupCaseTypeGroupId: t.procedure
    .input(v.object({ caseTypeGroupId: v.pipe(v.string(), v.codePoints(18)) }))
    .output(CaseTypeGroupSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMasterDataCauseOfAction: t.procedure
    .input(
      v.object({
        q: v.optional(v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(2000))),
        pageNumber: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)),
            v.metadata({ examples: [1] }),
          ),
        ),
        sort: v.pipe(v.optional(v.literal('name'), 'name'), v.metadata({ examples: ['name'] })),
        order: v.pipe(
          v.optional(v.picklist(['asc', 'desc']), 'asc'),
          v.metadata({ examples: ['asc'] }),
        ),
      }),
    )
    .output(CauseOfActionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMasterDataCauseOfActionCauseOfActionId: t.procedure
    .input(v.object({ causeOfActionId: v.pipe(v.string(), v.codePoints(18)) }))
    .output(CauseOfActionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMasterDataCauseOfActionAdditionalData: t.procedure
    .input(
      v.object({
        q: v.optional(v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(2000))),
        pageNumber: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)),
            v.metadata({ examples: [1] }),
          ),
        ),
        sort: v.pipe(v.optional(v.literal('name'), 'name'), v.metadata({ examples: ['name'] })),
        order: v.pipe(
          v.optional(v.picklist(['asc', 'desc']), 'asc'),
          v.metadata({ examples: ['asc'] }),
        ),
      }),
    )
    .output(CauseOfActionAdditionalDataResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMasterDataCauseOfActionAdditionalDataCauseOfActionAdditionalDataId: t.procedure
    .input(v.object({ causeOfActionAdditionalDataId: v.pipe(v.string(), v.codePoints(18)) }))
    .output(CauseOfActionAdditionalDataSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMasterDataCauseOfActionGroup: t.procedure
    .input(
      v.object({
        q: v.optional(v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(2000))),
        pageNumber: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)),
            v.metadata({ examples: [1] }),
          ),
        ),
        sort: v.pipe(v.optional(v.literal('name'), 'name'), v.metadata({ examples: ['name'] })),
        order: v.pipe(
          v.optional(v.picklist(['asc', 'desc']), 'asc'),
          v.metadata({ examples: ['asc'] }),
        ),
      }),
    )
    .output(CauseOfActionGroupResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMasterDataCauseOfActionGroupCauseOfActionGroupId: t.procedure
    .input(v.object({ causeOfActionGroupId: v.pipe(v.string(), v.codePoints(18)) }))
    .output(CauseOfActionGroupSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMasterDataCharge: t.procedure
    .input(
      v.object({
        q: v.optional(v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(2000))),
        pageNumber: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)),
            v.metadata({ examples: [1] }),
          ),
        ),
        sort: v.pipe(v.optional(v.literal('name'), 'name'), v.metadata({ examples: ['name'] })),
        order: v.pipe(
          v.optional(v.picklist(['asc', 'desc']), 'asc'),
          v.metadata({ examples: ['asc'] }),
        ),
      }),
    )
    .output(ChargeResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMasterDataChargeChargeId: t.procedure
    .input(v.object({ chargeId: v.pipe(v.string(), v.codePoints(18)) }))
    .output(ChargeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMasterDataChargeAdditionalData: t.procedure
    .input(
      v.object({
        q: v.optional(v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(2000))),
        pageNumber: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)),
            v.metadata({ examples: [1] }),
          ),
        ),
        sort: v.pipe(v.optional(v.literal('name'), 'name'), v.metadata({ examples: ['name'] })),
        order: v.pipe(
          v.optional(v.picklist(['asc', 'desc']), 'asc'),
          v.metadata({ examples: ['asc'] }),
        ),
      }),
    )
    .output(ChargeAdditionalDataResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMasterDataChargeAdditionalDataChargeAdditionalDataId: t.procedure
    .input(v.object({ chargeAdditionalDataId: v.pipe(v.string(), v.codePoints(18)) }))
    .output(ChargeAdditionalDataSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMasterDataChargeDegree: t.procedure
    .input(
      v.object({
        q: v.optional(v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(2000))),
        pageNumber: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)),
            v.metadata({ examples: [1] }),
          ),
        ),
        sort: v.pipe(v.optional(v.literal('name'), 'name'), v.metadata({ examples: ['name'] })),
        order: v.pipe(
          v.optional(v.picklist(['asc', 'desc']), 'asc'),
          v.metadata({ examples: ['asc'] }),
        ),
      }),
    )
    .output(ChargeDegreeResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMasterDataChargeDegreeChargeDegreeId: t.procedure
    .input(v.object({ chargeDegreeId: v.pipe(v.string(), v.codePoints(18)) }))
    .output(ChargeDegreeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMasterDataChargeGroup: t.procedure
    .input(
      v.object({
        q: v.optional(v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(2000))),
        pageNumber: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)),
            v.metadata({ examples: [1] }),
          ),
        ),
        sort: v.pipe(v.optional(v.literal('name'), 'name'), v.metadata({ examples: ['name'] })),
        order: v.pipe(
          v.optional(v.picklist(['asc', 'desc']), 'asc'),
          v.metadata({ examples: ['asc'] }),
        ),
      }),
    )
    .output(ChargeGroupResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMasterDataChargeGroupChargeGroupId: t.procedure
    .input(v.object({ chargeGroupId: v.pipe(v.string(), v.codePoints(18)) }))
    .output(ChargeGroupSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMasterDataChargeSeverity: t.procedure
    .input(
      v.object({
        q: v.optional(v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(2000))),
        pageNumber: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)),
            v.metadata({ examples: [1] }),
          ),
        ),
        sort: v.pipe(v.optional(v.literal('name'), 'name'), v.metadata({ examples: ['name'] })),
        order: v.pipe(
          v.optional(v.picklist(['asc', 'desc']), 'asc'),
          v.metadata({ examples: ['asc'] }),
        ),
      }),
    )
    .output(ChargeSeverityResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMasterDataChargeSeverityChargeSeverityId: t.procedure
    .input(v.object({ chargeSeverityId: v.pipe(v.string(), v.codePoints(18)) }))
    .output(ChargeSeveritySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMasterDataCourt: t.procedure
    .input(
      v.object({
        q: v.optional(v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(2000))),
        pageNumber: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)),
            v.metadata({ examples: [1] }),
          ),
        ),
        sort: v.pipe(v.optional(v.literal('name'), 'name'), v.metadata({ examples: ['name'] })),
        order: v.pipe(
          v.optional(v.picklist(['asc', 'desc']), 'asc'),
          v.metadata({ examples: ['asc'] }),
        ),
      }),
    )
    .output(CourtResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMasterDataCourtCourtId: t.procedure
    .input(v.object({ courtId: v.pipe(v.string(), v.codePoints(18)) }))
    .output(CourtSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMasterDataCourtCourtIdAppealCourts: t.procedure
    .input(
      v.object({
        courtId: v.pipe(v.string(), v.codePoints(18)),
        pageNumber: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)),
            v.metadata({ examples: [1] }),
          ),
        ),
        sort: v.pipe(v.optional(v.literal('name'), 'name'), v.metadata({ examples: ['name'] })),
        order: v.pipe(
          v.optional(v.picklist(['asc', 'desc']), 'asc'),
          v.metadata({ examples: ['asc'] }),
        ),
      }),
    )
    .output(CourtResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMasterDataCourtCourtIdCourtLocations: t.procedure
    .input(
      v.object({
        courtId: v.pipe(v.string(), v.codePoints(18)),
        pageNumber: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)),
            v.metadata({ examples: [1] }),
          ),
        ),
        sort: v.pipe(v.optional(v.literal('name'), 'name'), v.metadata({ examples: ['name'] })),
        order: v.pipe(
          v.optional(v.picklist(['asc', 'desc']), 'asc'),
          v.metadata({ examples: ['asc'] }),
        ),
      }),
    )
    .output(CourtLocationResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMasterDataCourtCourtIdJurisdictionGeo: t.procedure
    .input(
      v.object({
        courtId: v.pipe(v.string(), v.codePoints(18)),
        pageNumber: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)),
            v.metadata({ examples: [1] }),
          ),
        ),
        sort: v.pipe(v.optional(v.literal('state'), 'state'), v.metadata({ examples: ['state'] })),
        order: v.pipe(
          v.optional(v.picklist(['asc', 'desc']), 'asc'),
          v.metadata({ examples: ['asc'] }),
        ),
      }),
    )
    .output(JurisdictionGeoResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMasterDataCourtLocation: t.procedure
    .input(
      v.object({
        q: v.optional(v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(2000))),
        pageNumber: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)),
            v.metadata({ examples: [1] }),
          ),
        ),
        sort: v.pipe(v.optional(v.literal('name'), 'name'), v.metadata({ examples: ['name'] })),
        order: v.pipe(
          v.optional(v.picklist(['asc', 'desc']), 'asc'),
          v.metadata({ examples: ['asc'] }),
        ),
      }),
    )
    .output(CourtLocationResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMasterDataCourtLocationCourtLocationId: t.procedure
    .input(v.object({ courtLocationId: v.pipe(v.string(), v.codePoints(18)) }))
    .output(CourtLocationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMasterDataCourtLocationCourtLocationIdCourts: t.procedure
    .input(
      v.object({
        courtLocationId: v.pipe(v.string(), v.codePoints(18)),
        pageNumber: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)),
            v.metadata({ examples: [1] }),
          ),
        ),
        sort: v.pipe(v.optional(v.literal('name'), 'name'), v.metadata({ examples: ['name'] })),
        order: v.pipe(
          v.optional(v.picklist(['asc', 'desc']), 'asc'),
          v.metadata({ examples: ['asc'] }),
        ),
      }),
    )
    .output(CourtResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMasterDataCourtServiceStatus: t.procedure
    .input(
      v.object({
        q: v.optional(v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(2000))),
        pageNumber: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)),
            v.metadata({ examples: [1] }),
          ),
        ),
        sort: v.pipe(v.optional(v.literal('name'), 'name'), v.metadata({ examples: ['name'] })),
        order: v.pipe(
          v.optional(v.picklist(['asc', 'desc']), 'asc'),
          v.metadata({ examples: ['asc'] }),
        ),
      }),
    )
    .output(CourtServiceStatusResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMasterDataCourtServiceStatusCourtServiceStatusId: t.procedure
    .input(v.object({ courtServiceStatusId: v.pipe(v.string(), v.codePoints(18)) }))
    .output(CourtServiceStatusSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMasterDataCourtSystem: t.procedure
    .input(
      v.object({
        q: v.optional(v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(2000))),
        pageNumber: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)),
            v.metadata({ examples: [1] }),
          ),
        ),
        sort: v.pipe(v.optional(v.literal('name'), 'name'), v.metadata({ examples: ['name'] })),
        order: v.pipe(
          v.optional(v.picklist(['asc', 'desc']), 'asc'),
          v.metadata({ examples: ['asc'] }),
        ),
      }),
    )
    .output(CourtSystemResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMasterDataCourtSystemCourtSystemId: t.procedure
    .input(v.object({ courtSystemId: v.pipe(v.string(), v.codePoints(18)) }))
    .output(CourtSystemSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMasterDataCourtType: t.procedure
    .input(
      v.object({
        q: v.optional(v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(2000))),
        pageNumber: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)),
            v.metadata({ examples: [1] }),
          ),
        ),
        sort: v.pipe(v.optional(v.literal('name'), 'name'), v.metadata({ examples: ['name'] })),
        order: v.pipe(
          v.optional(v.picklist(['asc', 'desc']), 'asc'),
          v.metadata({ examples: ['asc'] }),
        ),
      }),
    )
    .output(CourtTypeResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMasterDataCourtTypeCourtTypeId: t.procedure
    .input(v.object({ courtTypeId: v.pipe(v.string(), v.codePoints(18)) }))
    .output(CourtTypeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMasterDataJudgeType: t.procedure
    .input(
      v.object({
        q: v.optional(v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(2000))),
        pageNumber: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)),
            v.metadata({ examples: [1] }),
          ),
        ),
        sort: v.pipe(v.optional(v.literal('name'), 'name'), v.metadata({ examples: ['name'] })),
        order: v.pipe(
          v.optional(v.picklist(['asc', 'desc']), 'asc'),
          v.metadata({ examples: ['asc'] }),
        ),
      }),
    )
    .output(JudgeTypeResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMasterDataJudgeTypeJudgeTypeId: t.procedure
    .input(v.object({ judgeTypeId: v.pipe(v.string(), v.codePoints(18)) }))
    .output(JudgeTypeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMasterDataJurisdictionGeo: t.procedure
    .input(
      v.object({
        q: v.optional(v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(2000))),
        pageNumber: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)),
            v.metadata({ examples: [1] }),
          ),
        ),
        sort: v.pipe(v.optional(v.literal('state'), 'state'), v.metadata({ examples: ['state'] })),
        order: v.pipe(
          v.optional(v.picklist(['asc', 'desc']), 'asc'),
          v.metadata({ examples: ['asc'] }),
        ),
      }),
    )
    .output(JurisdictionGeoResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMasterDataJurisdictionGeoJurisdictionGeoId: t.procedure
    .input(v.object({ jurisdictionGeoId: v.pipe(v.string(), v.codePoints(18)) }))
    .output(JurisdictionGeoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMasterDataJurisdictionGeoJurisdictionGeoIdCourts: t.procedure
    .input(
      v.object({
        jurisdictionGeoId: v.pipe(v.string(), v.codePoints(18)),
        pageNumber: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)),
            v.metadata({ examples: [1] }),
          ),
        ),
        sort: v.pipe(v.optional(v.literal('name'), 'name'), v.metadata({ examples: ['name'] })),
        order: v.pipe(
          v.optional(v.picklist(['asc', 'desc']), 'asc'),
          v.metadata({ examples: ['asc'] }),
        ),
      }),
    )
    .output(CourtResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMasterDataPartyRole: t.procedure
    .input(
      v.object({
        q: v.optional(v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(2000))),
        pageNumber: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)),
            v.metadata({ examples: [1] }),
          ),
        ),
        sort: v.pipe(v.optional(v.literal('name'), 'name'), v.metadata({ examples: ['name'] })),
        order: v.pipe(
          v.optional(v.picklist(['asc', 'desc']), 'asc'),
          v.metadata({ examples: ['asc'] }),
        ),
      }),
    )
    .output(PartyRoleResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMasterDataPartyRolePartyRoleId: t.procedure
    .input(v.object({ partyRoleId: v.pipe(v.string(), v.codePoints(18)) }))
    .output(PartyRoleSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMasterDataPartyRoleGroup: t.procedure
    .input(
      v.object({
        q: v.optional(v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(2000))),
        pageNumber: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)),
            v.metadata({ examples: [1] }),
          ),
        ),
        sort: v.pipe(v.optional(v.literal('name'), 'name'), v.metadata({ examples: ['name'] })),
        order: v.pipe(
          v.optional(v.picklist(['asc', 'desc']), 'asc'),
          v.metadata({ examples: ['asc'] }),
        ),
      }),
    )
    .output(PartyRoleGroupResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMasterDataPartyRoleGroupPartyRoleGroupId: t.procedure
    .input(v.object({ partyRoleGroupId: v.pipe(v.string(), v.codePoints(18)) }))
    .output(PartyRoleGroupSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
