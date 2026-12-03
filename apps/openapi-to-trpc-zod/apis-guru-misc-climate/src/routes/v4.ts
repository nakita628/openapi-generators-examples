import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  ApplicationActivitiesSchema,
  BoundariesQuerySchema,
  BoundariesSchema,
  BoundarySchema,
  BoundaryUploadSchema,
  CreatedExportSchema,
  CreatedUploadSchema,
  ExportSchema,
  ExportStatusSchema,
  FarmOrganizationSchema,
  FieldSchema,
  FieldsSchema,
  HarvestActivitiesSchema,
  OperationsSchema,
  PlantingActivitiesSchema,
  ResourceOwnerSchema,
  ScoutingObservationAttachmentsSchema,
  ScoutingObservationSchema,
  ScoutingObservationsSchema,
  UploadSchema,
  UploadStatusQuerySchema,
  UploadStatusSchema,
  UploadStatusesSchema,
  UploadedBoundaryIdSchema,
} from '../components'

const t = initTRPC.create()

export const v4Router = t.router({
  postV4Boundaries: t.procedure
    .input(BoundaryUploadSchema)
    .output(UploadedBoundaryIdSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV4BoundariesQuery: t.procedure
    .input(BoundariesQuerySchema)
    .output(BoundariesSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4BoundariesBoundaryId: t.procedure
    .input(z.object({ boundaryId: z.uuid() }))
    .output(BoundarySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV4Exports: t.procedure
    .input(ExportSchema)
    .output(CreatedExportSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4ExportsExportIdContents: t.procedure.input(z.object({ exportId: z.uuid() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV4ExportsExportIdStatus: t.procedure
    .input(z.object({ exportId: z.uuid() }))
    .output(ExportStatusSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4FarmOrganizationsFarmOrganizationTypeFarmOrganizationId: t.procedure
    .input(z.object({ farmOrganizationType: z.literal('farm'), farmOrganizationId: z.uuid() }))
    .output(FarmOrganizationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4Fields: t.procedure
    .input(z.object({ fieldName: z.string().exactOptional() }))
    .output(FieldsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4FieldsAll: t.procedure
    .input(z.object({ fieldName: z.string().exactOptional() }))
    .output(FieldsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4FieldsFieldId: t.procedure
    .input(z.object({ fieldId: z.uuid() }))
    .output(FieldSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4LayersAsApplied: t.procedure
    .input(
      z.object({
        resourceOwnerId: z.uuid().exactOptional(),
        occurredAfter: z.iso.datetime({ offset: true }).exactOptional(),
        occurredBefore: z.iso.datetime({ offset: true }).exactOptional(),
        updatedAfter: z.iso.datetime({ offset: true }).exactOptional(),
      }),
    )
    .output(ApplicationActivitiesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4LayersAsAppliedActivityIdContents: t.procedure
    .input(z.object({ activityId: z.uuid() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4LayersAsHarvested: t.procedure
    .input(
      z.object({
        resourceOwnerId: z.uuid().exactOptional(),
        occurredAfter: z.iso.datetime({ offset: true }).exactOptional(),
        occurredBefore: z.iso.datetime({ offset: true }).exactOptional(),
        updatedAfter: z.iso.datetime({ offset: true }).exactOptional(),
      }),
    )
    .output(HarvestActivitiesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4LayersAsHarvestedActivityIdContents: t.procedure
    .input(z.object({ activityId: z.uuid() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4LayersAsPlanted: t.procedure
    .input(
      z.object({
        resourceOwnerId: z.uuid().exactOptional(),
        occurredAfter: z.iso.datetime({ offset: true }).exactOptional(),
        occurredBefore: z.iso.datetime({ offset: true }).exactOptional(),
        updatedAfter: z.iso.datetime({ offset: true }).exactOptional(),
      }),
    )
    .output(PlantingActivitiesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4LayersAsPlantedActivityIdContents: t.procedure
    .input(z.object({ activityId: z.uuid() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4LayersScoutingObservations: t.procedure
    .input(
      z.object({
        occurredAfter: z.iso.datetime({ offset: true }).exactOptional(),
        occurredBefore: z.iso.datetime({ offset: true }).exactOptional(),
      }),
    )
    .output(ScoutingObservationsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4LayersScoutingObservationsScoutingObservationId: t.procedure
    .input(z.object({ scoutingObservationId: z.uuid() }))
    .output(ScoutingObservationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4LayersScoutingObservationsScoutingObservationIdAttachments: t.procedure
    .input(z.object({ scoutingObservationId: z.uuid() }))
    .output(ScoutingObservationAttachmentsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4LayersScoutingObservationsScoutingObservationIdAttachmentsAttachmentIdContents: t.procedure
    .input(z.object({ scoutingObservationId: z.uuid(), attachmentId: z.uuid() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4OperationsAll: t.procedure
    .input(z.object({ resourceOwnerId: z.string().exactOptional() }))
    .output(OperationsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4ResourceOwnersResourceOwnerId: t.procedure
    .input(z.object({ resourceOwnerId: z.uuid() }))
    .output(ResourceOwnerSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV4Uploads: t.procedure
    .input(UploadSchema)
    .output(CreatedUploadSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV4UploadsStatusQuery: t.procedure
    .input(UploadStatusQuerySchema)
    .output(UploadStatusesSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV4UploadsUploadId: t.procedure.input(z.object({ uploadId: z.uuid() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV4UploadsUploadIdStatus: t.procedure
    .input(z.object({ uploadId: z.uuid() }))
    .output(UploadStatusSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
