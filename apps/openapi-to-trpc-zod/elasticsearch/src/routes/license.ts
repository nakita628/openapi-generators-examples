import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  LicenseGetLicenseInformationSchema,
  LicensePostAcknowledgementSchema,
  LicenseTypesLicenseSchema,
  LicenseTypesLicenseStatusSchema,
  LicenseTypesLicenseTypeSchema,
  TypesAcknowledgedResponseBaseSchema,
  TypesDurationSchema,
} from '../components'

const t = initTRPC.create()

export const licenseRouter = t.router({
  getLicense: t.procedure
    .input(
      z.object({
        accept_enterprise: z.boolean().default(true).exactOptional(),
        local: z.boolean().default(true).exactOptional(),
      }),
    )
    .output(z.object({ license: LicenseGetLicenseInformationSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putLicense: t.procedure
    .input(
      z.object({
        acknowledge: z.boolean().default(false).exactOptional(),
        master_timeout: TypesDurationSchema.default('30s').exactOptional(),
        timeout: TypesDurationSchema.default('30s').exactOptional(),
        license: LicenseTypesLicenseSchema.exactOptional(),
        licenses: z
          .array(LicenseTypesLicenseSchema)
          .meta({
            description:
              'A sequence of one or more JSON documents containing the license information.',
          })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        acknowledge: LicensePostAcknowledgementSchema.exactOptional(),
        acknowledged: z.boolean(),
        license_status: LicenseTypesLicenseStatusSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postLicense: t.procedure
    .input(
      z.object({
        acknowledge: z.boolean().default(false).exactOptional(),
        master_timeout: TypesDurationSchema.default('30s').exactOptional(),
        timeout: TypesDurationSchema.default('30s').exactOptional(),
        license: LicenseTypesLicenseSchema.exactOptional(),
        licenses: z
          .array(LicenseTypesLicenseSchema)
          .meta({
            description:
              'A sequence of one or more JSON documents containing the license information.',
          })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        acknowledge: LicensePostAcknowledgementSchema.exactOptional(),
        acknowledged: z.boolean(),
        license_status: LicenseTypesLicenseStatusSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteLicense: t.procedure
    .input(
      z.object({
        master_timeout: TypesDurationSchema.default('30s').exactOptional(),
        timeout: TypesDurationSchema.default('30s').exactOptional(),
      }),
    )
    .output(TypesAcknowledgedResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLicenseBasicStatus: t.procedure
    .output(z.object({ eligible_to_start_basic: z.boolean() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLicenseTrialStatus: t.procedure
    .output(z.object({ eligible_to_start_trial: z.boolean() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postLicenseStartBasic: t.procedure
    .input(
      z.object({
        acknowledge: z.boolean().default(false).exactOptional(),
        master_timeout: TypesDurationSchema.default('30s').exactOptional(),
        timeout: TypesDurationSchema.default('30s').exactOptional(),
      }),
    )
    .output(
      z.object({
        acknowledged: z.boolean(),
        basic_was_started: z.boolean(),
        error_message: z.string().exactOptional(),
        type: LicenseTypesLicenseTypeSchema.exactOptional(),
        acknowledge: z.record(z.string(), z.xor([z.string(), z.array(z.string())])).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postLicenseStartTrial: t.procedure
    .input(
      z.object({
        acknowledge: z.boolean().default(false).exactOptional(),
        type: z.string().default('trial').exactOptional(),
        master_timeout: TypesDurationSchema.default('30s').exactOptional(),
      }),
    )
    .output(
      z.object({
        acknowledged: z.boolean(),
        error_message: z.string().exactOptional(),
        trial_was_started: z.boolean(),
        type: LicenseTypesLicenseTypeSchema.exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
