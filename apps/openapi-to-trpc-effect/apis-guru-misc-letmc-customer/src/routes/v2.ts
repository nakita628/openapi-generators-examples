import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          shortName: Schema.String,
          offset: Schema.Number.check(Schema.isInt32()),
          count: Schema.Number.check(Schema.isInt32()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BranchModelResultsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2CustomerShortNameBranchBranchesBranchID: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ shortName: Schema.String, branchID: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BranchModelSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2CustomerShortNameLandlordAccounting: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ shortName: Schema.String, token: Schema.String })),
    )
    .output(Schema.toStandardSchemaV1(LandlordAccountingModelSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2CustomerShortNameLandlordDocument: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ shortName: Schema.String, token: Schema.String, ID: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ObjectSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2CustomerShortNameLandlordInventory: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ shortName: Schema.String, token: Schema.String, tenancyID: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ObjectSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2CustomerShortNameLandlordInvoice: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ shortName: Schema.String, token: Schema.String, invoiceID: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ObjectSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2CustomerShortNameLandlordLandlordcrmentries: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ shortName: Schema.String, token: Schema.String })),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(LandlordCrmEntrySchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2CustomerShortNameLandlordMaintenance: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ shortName: Schema.String, token: Schema.String })),
    )
    .output(Schema.toStandardSchemaV1(LandlordMaintenanceModelSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2CustomerShortNameLandlordProfitloss: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ shortName: Schema.String, token: Schema.String })),
    )
    .output(Schema.toStandardSchemaV1(LandlordProfitLossModelSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2CustomerShortNameLandlordRentarrears: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ shortName: Schema.String, token: Schema.String })),
    )
    .output(Schema.toStandardSchemaV1(LandlordRentArrearsModelSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2CustomerShortNameLandlordSas: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          shortName: Schema.String,
          token: Schema.String,
          yearEnd: Schema.Number.check(Schema.isInt32()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ObjectSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2CustomerShortNameLandlordSettings: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ shortName: Schema.String, token: Schema.String })),
    )
    .output(Schema.toStandardSchemaV1(LandlordSettingsModelSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2CustomerShortNameLandlordSummary: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ shortName: Schema.String, token: Schema.String })),
    )
    .output(Schema.toStandardSchemaV1(LandlordSummaryModelSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2CustomerShortNameLandlordTenancy: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ shortName: Schema.String, token: Schema.String, tenancyID: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LandlordTenancyModelSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2CustomerShortNameLandlordTenancyMaintenancePreference: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          shortName: Schema.String,
          token: Schema.String,
          tenancyID: Schema.String,
          name: Schema.String,
          notes: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.String))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2CustomerShortNameLandlordTenancyagreement: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ shortName: Schema.String, token: Schema.String, tenancyID: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ObjectSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2CustomerShortNamePhotoDownload: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          shortName: Schema.String,
          token: Schema.String,
          photoID: Schema.String,
          width: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          height: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ObjectSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2CustomerShortNamePropertyPropertyIDPhotos: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          shortName: Schema.String,
          token: Schema.String,
          propertyID: Schema.String,
          offset: Schema.Number.check(Schema.isInt32()),
          count: Schema.Number.check(Schema.isInt32()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LandlordPhotoModelResultsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2CustomerShortNameSession: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ shortName: Schema.String, token: Schema.String })),
    )
    .output(Schema.toStandardSchemaV1(Schema.String))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2CustomerShortNameSession: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          shortName: Schema.String,
          username: Schema.String,
          password: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.String))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2CustomerShortNameSession: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ shortName: Schema.String, token: Schema.String })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2CustomerShortNameSessionCreatelandlordlogin: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          shortName: Schema.String,
          email: Schema.String,
          title: Schema.String,
          forename: Schema.String,
          surname: Schema.String,
          propertyAddress: Schema.String,
          contactDetails: Schema.String,
          branchID: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV2CustomerShortNameSessionPassword: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          shortName: Schema.String,
          token: Schema.String,
          oldPassword: Schema.String,
          newPassword: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2CustomerShortNameSessionResetpassword: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ shortName: Schema.String, email: Schema.String })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
