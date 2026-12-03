import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
    .input(
      v.object({
        shortName: v.string(),
        offset: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        count: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      }),
    )
    .output(BranchModelResultsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2CustomerShortNameBranchBranchesBranchID: t.procedure
    .input(v.object({ shortName: v.string(), branchID: v.string() }))
    .output(BranchModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2CustomerShortNameLandlordAccounting: t.procedure
    .input(v.object({ shortName: v.string(), token: v.string() }))
    .output(LandlordAccountingModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2CustomerShortNameLandlordDocument: t.procedure
    .input(v.object({ shortName: v.string(), token: v.string(), ID: v.string() }))
    .output(ObjectSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2CustomerShortNameLandlordInventory: t.procedure
    .input(v.object({ shortName: v.string(), token: v.string(), tenancyID: v.string() }))
    .output(ObjectSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2CustomerShortNameLandlordInvoice: t.procedure
    .input(v.object({ shortName: v.string(), token: v.string(), invoiceID: v.string() }))
    .output(ObjectSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2CustomerShortNameLandlordLandlordcrmentries: t.procedure
    .input(v.object({ shortName: v.string(), token: v.string() }))
    .output(v.array(LandlordCrmEntrySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2CustomerShortNameLandlordMaintenance: t.procedure
    .input(v.object({ shortName: v.string(), token: v.string() }))
    .output(LandlordMaintenanceModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2CustomerShortNameLandlordProfitloss: t.procedure
    .input(v.object({ shortName: v.string(), token: v.string() }))
    .output(LandlordProfitLossModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2CustomerShortNameLandlordRentarrears: t.procedure
    .input(v.object({ shortName: v.string(), token: v.string() }))
    .output(LandlordRentArrearsModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2CustomerShortNameLandlordSas: t.procedure
    .input(
      v.object({
        shortName: v.string(),
        token: v.string(),
        yearEnd: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      }),
    )
    .output(ObjectSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2CustomerShortNameLandlordSettings: t.procedure
    .input(v.object({ shortName: v.string(), token: v.string() }))
    .output(LandlordSettingsModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2CustomerShortNameLandlordSummary: t.procedure
    .input(v.object({ shortName: v.string(), token: v.string() }))
    .output(LandlordSummaryModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2CustomerShortNameLandlordTenancy: t.procedure
    .input(v.object({ shortName: v.string(), token: v.string(), tenancyID: v.string() }))
    .output(LandlordTenancyModelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2CustomerShortNameLandlordTenancyMaintenancePreference: t.procedure
    .input(
      v.object({
        shortName: v.string(),
        token: v.string(),
        tenancyID: v.string(),
        name: v.string(),
        notes: v.string(),
      }),
    )
    .output(v.string())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2CustomerShortNameLandlordTenancyagreement: t.procedure
    .input(v.object({ shortName: v.string(), token: v.string(), tenancyID: v.string() }))
    .output(ObjectSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2CustomerShortNamePhotoDownload: t.procedure
    .input(
      v.object({
        shortName: v.string(),
        token: v.string(),
        photoID: v.string(),
        width: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        height: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
      }),
    )
    .output(ObjectSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2CustomerShortNamePropertyPropertyIDPhotos: t.procedure
    .input(
      v.object({
        shortName: v.string(),
        token: v.string(),
        propertyID: v.string(),
        offset: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        count: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      }),
    )
    .output(LandlordPhotoModelResultsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2CustomerShortNameSession: t.procedure
    .input(v.object({ shortName: v.string(), token: v.string() }))
    .output(v.string())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2CustomerShortNameSession: t.procedure
    .input(v.object({ shortName: v.string(), username: v.string(), password: v.string() }))
    .output(v.string())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2CustomerShortNameSession: t.procedure
    .input(v.object({ shortName: v.string(), token: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2CustomerShortNameSessionCreatelandlordlogin: t.procedure
    .input(
      v.object({
        shortName: v.string(),
        email: v.string(),
        title: v.string(),
        forename: v.string(),
        surname: v.string(),
        propertyAddress: v.string(),
        contactDetails: v.string(),
        branchID: v.optional(v.string()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV2CustomerShortNameSessionPassword: t.procedure
    .input(
      v.object({
        shortName: v.string(),
        token: v.string(),
        oldPassword: v.string(),
        newPassword: v.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2CustomerShortNameSessionResetpassword: t.procedure
    .input(v.object({ shortName: v.string(), email: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
