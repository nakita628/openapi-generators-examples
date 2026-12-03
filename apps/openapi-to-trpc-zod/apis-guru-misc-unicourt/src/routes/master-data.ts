import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        q: z.string().min(3).max(2000).exactOptional(),
        pageNumber: z
          .int()
          .min(1)
          .max(100)
          .meta({ examples: [1] })
          .exactOptional(),
        sort: z
          .literal('name')
          .default('name')
          .meta({ examples: ['name'] })
          .exactOptional(),
        order: z
          .enum(['asc', 'desc'])
          .default('asc')
          .meta({ examples: ['asc'] })
          .exactOptional(),
      }),
    )
    .output(AreaOfLawResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMasterDataAreaOfLawAreaOfLawId: t.procedure
    .input(z.object({ areaOfLawId: z.string().length(18) }))
    .output(AreaOfLawSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMasterDataAttorneyRepresentationType: t.procedure
    .input(
      z.object({
        q: z.string().min(3).max(2000).exactOptional(),
        pageNumber: z
          .int()
          .min(1)
          .max(100)
          .meta({ examples: [1] })
          .exactOptional(),
        sort: z
          .literal('name')
          .default('name')
          .meta({ examples: ['name'] })
          .exactOptional(),
        order: z
          .enum(['asc', 'desc'])
          .default('asc')
          .meta({ examples: ['asc'] })
          .exactOptional(),
      }),
    )
    .output(AttorneyRepresentationTypeResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMasterDataAttorneyRepresentationTypeAttorneyRepresentationTypeId: t.procedure
    .input(z.object({ attorneyRepresentationTypeId: z.string().length(18) }))
    .output(AttorneyRepresentationTypeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMasterDataAttorneyType: t.procedure
    .input(
      z.object({
        q: z.string().min(3).max(2000).exactOptional(),
        pageNumber: z
          .int()
          .min(1)
          .max(100)
          .meta({ examples: [1] })
          .exactOptional(),
        sort: z
          .literal('name')
          .default('name')
          .meta({ examples: ['name'] })
          .exactOptional(),
        order: z
          .enum(['asc', 'desc'])
          .default('asc')
          .meta({ examples: ['asc'] })
          .exactOptional(),
      }),
    )
    .output(AttorneyTypeResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMasterDataAttorneyTypeAttorneyTypeId: t.procedure
    .input(z.object({ attorneyTypeId: z.string().length(18) }))
    .output(AttorneyTypeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMasterDataCaseClass: t.procedure
    .input(
      z.object({
        q: z.string().min(3).max(2000).exactOptional(),
        pageNumber: z
          .int()
          .min(1)
          .max(100)
          .meta({ examples: [1] })
          .exactOptional(),
        sort: z
          .literal('name')
          .default('name')
          .meta({ examples: ['name'] })
          .exactOptional(),
        order: z
          .enum(['asc', 'desc'])
          .default('asc')
          .meta({ examples: ['asc'] })
          .exactOptional(),
      }),
    )
    .output(CaseClassResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMasterDataCaseClassCaseClassId: t.procedure
    .input(z.object({ caseClassId: z.string().length(18) }))
    .output(CaseClassSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMasterDataCaseRelationshipType: t.procedure
    .input(
      z.object({
        q: z.string().min(3).max(2000).exactOptional(),
        pageNumber: z
          .int()
          .min(1)
          .max(100)
          .meta({ examples: [1] })
          .exactOptional(),
        sort: z
          .literal('name')
          .default('name')
          .meta({ examples: ['name'] })
          .exactOptional(),
        order: z
          .enum(['asc', 'desc'])
          .default('asc')
          .meta({ examples: ['asc'] })
          .exactOptional(),
      }),
    )
    .output(CaseRelationshipTypeResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMasterDataCaseRelationshipTypeCaseRelationshipTypeId: t.procedure
    .input(z.object({ caseRelationshipTypeId: z.string().length(18) }))
    .output(CaseRelationshipTypeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMasterDataCaseStatus: t.procedure
    .input(
      z.object({
        q: z.string().min(3).max(2000).exactOptional(),
        pageNumber: z
          .int()
          .min(1)
          .max(100)
          .meta({ examples: [1] })
          .exactOptional(),
        sort: z
          .literal('name')
          .default('name')
          .meta({ examples: ['name'] })
          .exactOptional(),
        order: z
          .enum(['asc', 'desc'])
          .default('asc')
          .meta({ examples: ['asc'] })
          .exactOptional(),
      }),
    )
    .output(CaseStatusResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMasterDataCaseStatusCaseStatusId: t.procedure
    .input(z.object({ caseStatusId: z.string().length(18) }))
    .output(CaseStatusSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMasterDataCaseStatusGroup: t.procedure
    .input(
      z.object({
        q: z.string().min(3).max(2000).exactOptional(),
        pageNumber: z
          .int()
          .min(1)
          .max(100)
          .meta({ examples: [1] })
          .exactOptional(),
        sort: z
          .literal('name')
          .default('name')
          .meta({ examples: ['name'] })
          .exactOptional(),
        order: z
          .enum(['asc', 'desc'])
          .default('asc')
          .meta({ examples: ['asc'] })
          .exactOptional(),
      }),
    )
    .output(CaseStatusGroupResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMasterDataCaseStatusGroupCaseStatusGroupId: t.procedure
    .input(z.object({ caseStatusGroupId: z.string().length(18) }))
    .output(CaseStatusGroupSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMasterDataCaseType: t.procedure
    .input(
      z.object({
        q: z.string().min(3).max(2000).exactOptional(),
        pageNumber: z
          .int()
          .min(1)
          .max(100)
          .meta({ examples: [1] })
          .exactOptional(),
        sort: z
          .literal('name')
          .default('name')
          .meta({ examples: ['name'] })
          .exactOptional(),
        order: z
          .enum(['asc', 'desc'])
          .default('asc')
          .meta({ examples: ['asc'] })
          .exactOptional(),
      }),
    )
    .output(CaseTypeResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMasterDataCaseTypeCaseTypeId: t.procedure
    .input(z.object({ caseTypeId: z.string().length(18) }))
    .output(CaseTypeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMasterDataCaseTypeGroup: t.procedure
    .input(
      z.object({
        q: z.string().min(3).max(2000).exactOptional(),
        pageNumber: z
          .int()
          .min(1)
          .max(100)
          .meta({ examples: [1] })
          .exactOptional(),
        sort: z
          .literal('name')
          .default('name')
          .meta({ examples: ['name'] })
          .exactOptional(),
        order: z
          .enum(['asc', 'desc'])
          .default('asc')
          .meta({ examples: ['asc'] })
          .exactOptional(),
      }),
    )
    .output(CaseTypeGroupResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMasterDataCaseTypeGroupCaseTypeGroupId: t.procedure
    .input(z.object({ caseTypeGroupId: z.string().length(18) }))
    .output(CaseTypeGroupSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMasterDataCauseOfAction: t.procedure
    .input(
      z.object({
        q: z.string().min(3).max(2000).exactOptional(),
        pageNumber: z
          .int()
          .min(1)
          .max(100)
          .meta({ examples: [1] })
          .exactOptional(),
        sort: z
          .literal('name')
          .default('name')
          .meta({ examples: ['name'] })
          .exactOptional(),
        order: z
          .enum(['asc', 'desc'])
          .default('asc')
          .meta({ examples: ['asc'] })
          .exactOptional(),
      }),
    )
    .output(CauseOfActionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMasterDataCauseOfActionCauseOfActionId: t.procedure
    .input(z.object({ causeOfActionId: z.string().length(18) }))
    .output(CauseOfActionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMasterDataCauseOfActionAdditionalData: t.procedure
    .input(
      z.object({
        q: z.string().min(3).max(2000).exactOptional(),
        pageNumber: z
          .int()
          .min(1)
          .max(100)
          .meta({ examples: [1] })
          .exactOptional(),
        sort: z
          .literal('name')
          .default('name')
          .meta({ examples: ['name'] })
          .exactOptional(),
        order: z
          .enum(['asc', 'desc'])
          .default('asc')
          .meta({ examples: ['asc'] })
          .exactOptional(),
      }),
    )
    .output(CauseOfActionAdditionalDataResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMasterDataCauseOfActionAdditionalDataCauseOfActionAdditionalDataId: t.procedure
    .input(z.object({ causeOfActionAdditionalDataId: z.string().length(18) }))
    .output(CauseOfActionAdditionalDataSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMasterDataCauseOfActionGroup: t.procedure
    .input(
      z.object({
        q: z.string().min(3).max(2000).exactOptional(),
        pageNumber: z
          .int()
          .min(1)
          .max(100)
          .meta({ examples: [1] })
          .exactOptional(),
        sort: z
          .literal('name')
          .default('name')
          .meta({ examples: ['name'] })
          .exactOptional(),
        order: z
          .enum(['asc', 'desc'])
          .default('asc')
          .meta({ examples: ['asc'] })
          .exactOptional(),
      }),
    )
    .output(CauseOfActionGroupResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMasterDataCauseOfActionGroupCauseOfActionGroupId: t.procedure
    .input(z.object({ causeOfActionGroupId: z.string().length(18) }))
    .output(CauseOfActionGroupSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMasterDataCharge: t.procedure
    .input(
      z.object({
        q: z.string().min(3).max(2000).exactOptional(),
        pageNumber: z
          .int()
          .min(1)
          .max(100)
          .meta({ examples: [1] })
          .exactOptional(),
        sort: z
          .literal('name')
          .default('name')
          .meta({ examples: ['name'] })
          .exactOptional(),
        order: z
          .enum(['asc', 'desc'])
          .default('asc')
          .meta({ examples: ['asc'] })
          .exactOptional(),
      }),
    )
    .output(ChargeResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMasterDataChargeChargeId: t.procedure
    .input(z.object({ chargeId: z.string().length(18) }))
    .output(ChargeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMasterDataChargeAdditionalData: t.procedure
    .input(
      z.object({
        q: z.string().min(3).max(2000).exactOptional(),
        pageNumber: z
          .int()
          .min(1)
          .max(100)
          .meta({ examples: [1] })
          .exactOptional(),
        sort: z
          .literal('name')
          .default('name')
          .meta({ examples: ['name'] })
          .exactOptional(),
        order: z
          .enum(['asc', 'desc'])
          .default('asc')
          .meta({ examples: ['asc'] })
          .exactOptional(),
      }),
    )
    .output(ChargeAdditionalDataResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMasterDataChargeAdditionalDataChargeAdditionalDataId: t.procedure
    .input(z.object({ chargeAdditionalDataId: z.string().length(18) }))
    .output(ChargeAdditionalDataSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMasterDataChargeDegree: t.procedure
    .input(
      z.object({
        q: z.string().min(3).max(2000).exactOptional(),
        pageNumber: z
          .int()
          .min(1)
          .max(100)
          .meta({ examples: [1] })
          .exactOptional(),
        sort: z
          .literal('name')
          .default('name')
          .meta({ examples: ['name'] })
          .exactOptional(),
        order: z
          .enum(['asc', 'desc'])
          .default('asc')
          .meta({ examples: ['asc'] })
          .exactOptional(),
      }),
    )
    .output(ChargeDegreeResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMasterDataChargeDegreeChargeDegreeId: t.procedure
    .input(z.object({ chargeDegreeId: z.string().length(18) }))
    .output(ChargeDegreeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMasterDataChargeGroup: t.procedure
    .input(
      z.object({
        q: z.string().min(3).max(2000).exactOptional(),
        pageNumber: z
          .int()
          .min(1)
          .max(100)
          .meta({ examples: [1] })
          .exactOptional(),
        sort: z
          .literal('name')
          .default('name')
          .meta({ examples: ['name'] })
          .exactOptional(),
        order: z
          .enum(['asc', 'desc'])
          .default('asc')
          .meta({ examples: ['asc'] })
          .exactOptional(),
      }),
    )
    .output(ChargeGroupResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMasterDataChargeGroupChargeGroupId: t.procedure
    .input(z.object({ chargeGroupId: z.string().length(18) }))
    .output(ChargeGroupSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMasterDataChargeSeverity: t.procedure
    .input(
      z.object({
        q: z.string().min(3).max(2000).exactOptional(),
        pageNumber: z
          .int()
          .min(1)
          .max(100)
          .meta({ examples: [1] })
          .exactOptional(),
        sort: z
          .literal('name')
          .default('name')
          .meta({ examples: ['name'] })
          .exactOptional(),
        order: z
          .enum(['asc', 'desc'])
          .default('asc')
          .meta({ examples: ['asc'] })
          .exactOptional(),
      }),
    )
    .output(ChargeSeverityResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMasterDataChargeSeverityChargeSeverityId: t.procedure
    .input(z.object({ chargeSeverityId: z.string().length(18) }))
    .output(ChargeSeveritySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMasterDataCourt: t.procedure
    .input(
      z.object({
        q: z.string().min(3).max(2000).exactOptional(),
        pageNumber: z
          .int()
          .min(1)
          .max(100)
          .meta({ examples: [1] })
          .exactOptional(),
        sort: z
          .literal('name')
          .default('name')
          .meta({ examples: ['name'] })
          .exactOptional(),
        order: z
          .enum(['asc', 'desc'])
          .default('asc')
          .meta({ examples: ['asc'] })
          .exactOptional(),
      }),
    )
    .output(CourtResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMasterDataCourtCourtId: t.procedure
    .input(z.object({ courtId: z.string().length(18) }))
    .output(CourtSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMasterDataCourtCourtIdAppealCourts: t.procedure
    .input(
      z.object({
        courtId: z.string().length(18),
        pageNumber: z
          .int()
          .min(1)
          .max(100)
          .meta({ examples: [1] })
          .exactOptional(),
        sort: z
          .literal('name')
          .default('name')
          .meta({ examples: ['name'] })
          .exactOptional(),
        order: z
          .enum(['asc', 'desc'])
          .default('asc')
          .meta({ examples: ['asc'] })
          .exactOptional(),
      }),
    )
    .output(CourtResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMasterDataCourtCourtIdCourtLocations: t.procedure
    .input(
      z.object({
        courtId: z.string().length(18),
        pageNumber: z
          .int()
          .min(1)
          .max(100)
          .meta({ examples: [1] })
          .exactOptional(),
        sort: z
          .literal('name')
          .default('name')
          .meta({ examples: ['name'] })
          .exactOptional(),
        order: z
          .enum(['asc', 'desc'])
          .default('asc')
          .meta({ examples: ['asc'] })
          .exactOptional(),
      }),
    )
    .output(CourtLocationResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMasterDataCourtCourtIdJurisdictionGeo: t.procedure
    .input(
      z.object({
        courtId: z.string().length(18),
        pageNumber: z
          .int()
          .min(1)
          .max(100)
          .meta({ examples: [1] })
          .exactOptional(),
        sort: z
          .literal('state')
          .default('state')
          .meta({ examples: ['state'] })
          .exactOptional(),
        order: z
          .enum(['asc', 'desc'])
          .default('asc')
          .meta({ examples: ['asc'] })
          .exactOptional(),
      }),
    )
    .output(JurisdictionGeoResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMasterDataCourtLocation: t.procedure
    .input(
      z.object({
        q: z.string().min(3).max(2000).exactOptional(),
        pageNumber: z
          .int()
          .min(1)
          .max(100)
          .meta({ examples: [1] })
          .exactOptional(),
        sort: z
          .literal('name')
          .default('name')
          .meta({ examples: ['name'] })
          .exactOptional(),
        order: z
          .enum(['asc', 'desc'])
          .default('asc')
          .meta({ examples: ['asc'] })
          .exactOptional(),
      }),
    )
    .output(CourtLocationResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMasterDataCourtLocationCourtLocationId: t.procedure
    .input(z.object({ courtLocationId: z.string().length(18) }))
    .output(CourtLocationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMasterDataCourtLocationCourtLocationIdCourts: t.procedure
    .input(
      z.object({
        courtLocationId: z.string().length(18),
        pageNumber: z
          .int()
          .min(1)
          .max(100)
          .meta({ examples: [1] })
          .exactOptional(),
        sort: z
          .literal('name')
          .default('name')
          .meta({ examples: ['name'] })
          .exactOptional(),
        order: z
          .enum(['asc', 'desc'])
          .default('asc')
          .meta({ examples: ['asc'] })
          .exactOptional(),
      }),
    )
    .output(CourtResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMasterDataCourtServiceStatus: t.procedure
    .input(
      z.object({
        q: z.string().min(3).max(2000).exactOptional(),
        pageNumber: z
          .int()
          .min(1)
          .max(100)
          .meta({ examples: [1] })
          .exactOptional(),
        sort: z
          .literal('name')
          .default('name')
          .meta({ examples: ['name'] })
          .exactOptional(),
        order: z
          .enum(['asc', 'desc'])
          .default('asc')
          .meta({ examples: ['asc'] })
          .exactOptional(),
      }),
    )
    .output(CourtServiceStatusResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMasterDataCourtServiceStatusCourtServiceStatusId: t.procedure
    .input(z.object({ courtServiceStatusId: z.string().length(18) }))
    .output(CourtServiceStatusSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMasterDataCourtSystem: t.procedure
    .input(
      z.object({
        q: z.string().min(3).max(2000).exactOptional(),
        pageNumber: z
          .int()
          .min(1)
          .max(100)
          .meta({ examples: [1] })
          .exactOptional(),
        sort: z
          .literal('name')
          .default('name')
          .meta({ examples: ['name'] })
          .exactOptional(),
        order: z
          .enum(['asc', 'desc'])
          .default('asc')
          .meta({ examples: ['asc'] })
          .exactOptional(),
      }),
    )
    .output(CourtSystemResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMasterDataCourtSystemCourtSystemId: t.procedure
    .input(z.object({ courtSystemId: z.string().length(18) }))
    .output(CourtSystemSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMasterDataCourtType: t.procedure
    .input(
      z.object({
        q: z.string().min(3).max(2000).exactOptional(),
        pageNumber: z
          .int()
          .min(1)
          .max(100)
          .meta({ examples: [1] })
          .exactOptional(),
        sort: z
          .literal('name')
          .default('name')
          .meta({ examples: ['name'] })
          .exactOptional(),
        order: z
          .enum(['asc', 'desc'])
          .default('asc')
          .meta({ examples: ['asc'] })
          .exactOptional(),
      }),
    )
    .output(CourtTypeResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMasterDataCourtTypeCourtTypeId: t.procedure
    .input(z.object({ courtTypeId: z.string().length(18) }))
    .output(CourtTypeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMasterDataJudgeType: t.procedure
    .input(
      z.object({
        q: z.string().min(3).max(2000).exactOptional(),
        pageNumber: z
          .int()
          .min(1)
          .max(100)
          .meta({ examples: [1] })
          .exactOptional(),
        sort: z
          .literal('name')
          .default('name')
          .meta({ examples: ['name'] })
          .exactOptional(),
        order: z
          .enum(['asc', 'desc'])
          .default('asc')
          .meta({ examples: ['asc'] })
          .exactOptional(),
      }),
    )
    .output(JudgeTypeResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMasterDataJudgeTypeJudgeTypeId: t.procedure
    .input(z.object({ judgeTypeId: z.string().length(18) }))
    .output(JudgeTypeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMasterDataJurisdictionGeo: t.procedure
    .input(
      z.object({
        q: z.string().min(3).max(2000).exactOptional(),
        pageNumber: z
          .int()
          .min(1)
          .max(100)
          .meta({ examples: [1] })
          .exactOptional(),
        sort: z
          .literal('state')
          .default('state')
          .meta({ examples: ['state'] })
          .exactOptional(),
        order: z
          .enum(['asc', 'desc'])
          .default('asc')
          .meta({ examples: ['asc'] })
          .exactOptional(),
      }),
    )
    .output(JurisdictionGeoResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMasterDataJurisdictionGeoJurisdictionGeoId: t.procedure
    .input(z.object({ jurisdictionGeoId: z.string().length(18) }))
    .output(JurisdictionGeoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMasterDataJurisdictionGeoJurisdictionGeoIdCourts: t.procedure
    .input(
      z.object({
        jurisdictionGeoId: z.string().length(18),
        pageNumber: z
          .int()
          .min(1)
          .max(100)
          .meta({ examples: [1] })
          .exactOptional(),
        sort: z
          .literal('name')
          .default('name')
          .meta({ examples: ['name'] })
          .exactOptional(),
        order: z
          .enum(['asc', 'desc'])
          .default('asc')
          .meta({ examples: ['asc'] })
          .exactOptional(),
      }),
    )
    .output(CourtResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMasterDataPartyRole: t.procedure
    .input(
      z.object({
        q: z.string().min(3).max(2000).exactOptional(),
        pageNumber: z
          .int()
          .min(1)
          .max(100)
          .meta({ examples: [1] })
          .exactOptional(),
        sort: z
          .literal('name')
          .default('name')
          .meta({ examples: ['name'] })
          .exactOptional(),
        order: z
          .enum(['asc', 'desc'])
          .default('asc')
          .meta({ examples: ['asc'] })
          .exactOptional(),
      }),
    )
    .output(PartyRoleResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMasterDataPartyRolePartyRoleId: t.procedure
    .input(z.object({ partyRoleId: z.string().length(18) }))
    .output(PartyRoleSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMasterDataPartyRoleGroup: t.procedure
    .input(
      z.object({
        q: z.string().min(3).max(2000).exactOptional(),
        pageNumber: z
          .int()
          .min(1)
          .max(100)
          .meta({ examples: [1] })
          .exactOptional(),
        sort: z
          .literal('name')
          .default('name')
          .meta({ examples: ['name'] })
          .exactOptional(),
        order: z
          .enum(['asc', 'desc'])
          .default('asc')
          .meta({ examples: ['asc'] })
          .exactOptional(),
      }),
    )
    .output(PartyRoleGroupResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMasterDataPartyRoleGroupPartyRoleGroupId: t.procedure
    .input(z.object({ partyRoleGroupId: z.string().length(18) }))
    .output(PartyRoleGroupSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
