import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  BranchModelResultsSchema,
  BranchModelSchema,
  LandlordAccountingModelSchema,
  LandlordCrmEntrySchema,
  LandlordMaintenanceModelSchema,
  LandlordPhotoModelResultsSchema,
  LandlordProfitLossModelSchema,
  LandlordRentArrearsModelSchema,
  LandlordSettingsModelSchema,
  LandlordSummaryModelSchema,
  LandlordTenancyModelSchema,
  ObjectSchema,
} from '../components'

const t = initTRPC.create()

export const v2Router = t.router({
  getV2CustomerShortNameBranchBranches: t.procedure
    .input(z.object({ shortName: z.string(), offset: z.int32(), count: z.int32() }))
    .output(BranchModelResultsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2CustomerShortNameBranchBranchesBranchID: t.procedure
    .input(z.object({ shortName: z.string(), branchID: z.string() }))
    .output(BranchModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2CustomerShortNameLandlordAccounting: t.procedure
    .input(z.object({ shortName: z.string(), token: z.string() }))
    .output(LandlordAccountingModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2CustomerShortNameLandlordDocument: t.procedure
    .input(z.object({ shortName: z.string(), token: z.string(), ID: z.string() }))
    .output(ObjectSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2CustomerShortNameLandlordInventory: t.procedure
    .input(z.object({ shortName: z.string(), token: z.string(), tenancyID: z.string() }))
    .output(ObjectSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2CustomerShortNameLandlordInvoice: t.procedure
    .input(z.object({ shortName: z.string(), token: z.string(), invoiceID: z.string() }))
    .output(ObjectSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2CustomerShortNameLandlordLandlordcrmentries: t.procedure
    .input(z.object({ shortName: z.string(), token: z.string() }))
    .output(z.array(LandlordCrmEntrySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2CustomerShortNameLandlordMaintenance: t.procedure
    .input(z.object({ shortName: z.string(), token: z.string() }))
    .output(LandlordMaintenanceModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2CustomerShortNameLandlordProfitloss: t.procedure
    .input(z.object({ shortName: z.string(), token: z.string() }))
    .output(LandlordProfitLossModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2CustomerShortNameLandlordRentarrears: t.procedure
    .input(z.object({ shortName: z.string(), token: z.string() }))
    .output(LandlordRentArrearsModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2CustomerShortNameLandlordSas: t.procedure
    .input(z.object({ shortName: z.string(), token: z.string(), yearEnd: z.int32() }))
    .output(ObjectSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2CustomerShortNameLandlordSettings: t.procedure
    .input(z.object({ shortName: z.string(), token: z.string() }))
    .output(LandlordSettingsModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2CustomerShortNameLandlordSummary: t.procedure
    .input(z.object({ shortName: z.string(), token: z.string() }))
    .output(LandlordSummaryModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2CustomerShortNameLandlordTenancy: t.procedure
    .input(z.object({ shortName: z.string(), token: z.string(), tenancyID: z.string() }))
    .output(LandlordTenancyModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2CustomerShortNameLandlordTenancyMaintenancePreference: t.procedure
    .input(
      z.object({
        shortName: z.string(),
        token: z.string(),
        tenancyID: z.string(),
        name: z.string(),
        notes: z.string(),
      }),
    )
    .output(z.string())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2CustomerShortNameLandlordTenancyagreement: t.procedure
    .input(z.object({ shortName: z.string(), token: z.string(), tenancyID: z.string() }))
    .output(ObjectSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2CustomerShortNamePhotoDownload: t.procedure
    .input(
      z.object({
        shortName: z.string(),
        token: z.string(),
        photoID: z.string(),
        width: z.int32().exactOptional(),
        height: z.int32().exactOptional(),
      }),
    )
    .output(ObjectSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2CustomerShortNamePropertyPropertyIDPhotos: t.procedure
    .input(
      z.object({
        shortName: z.string(),
        token: z.string(),
        propertyID: z.string(),
        offset: z.int32(),
        count: z.int32(),
      }),
    )
    .output(LandlordPhotoModelResultsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2CustomerShortNameSession: t.procedure
    .input(z.object({ shortName: z.string(), token: z.string() }))
    .output(z.string())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2CustomerShortNameSession: t.procedure
    .input(z.object({ shortName: z.string(), username: z.string(), password: z.string() }))
    .output(z.string())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2CustomerShortNameSession: t.procedure
    .input(z.object({ shortName: z.string(), token: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2CustomerShortNameSessionCreatelandlordlogin: t.procedure
    .input(
      z.object({
        shortName: z.string(),
        email: z.string(),
        title: z.string(),
        forename: z.string(),
        surname: z.string(),
        propertyAddress: z.string(),
        contactDetails: z.string(),
        branchID: z.string().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV2CustomerShortNameSessionPassword: t.procedure
    .input(
      z.object({
        shortName: z.string(),
        token: z.string(),
        oldPassword: z.string(),
        newPassword: z.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2CustomerShortNameSessionResetpassword: t.procedure
    .input(z.object({ shortName: z.string(), email: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
