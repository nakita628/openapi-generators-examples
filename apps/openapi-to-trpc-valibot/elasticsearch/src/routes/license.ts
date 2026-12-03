import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.object({
        accept_enterprise: v.optional(v.boolean(), true),
        local: v.optional(v.boolean(), true),
      }),
    )
    .output(v.object({ license: LicenseGetLicenseInformationSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putLicense: t.procedure
    .input(
      v.object({
        acknowledge: v.optional(v.boolean(), false),
        master_timeout: v.optional(TypesDurationSchema, '30s'),
        timeout: v.optional(TypesDurationSchema, '30s'),
        license: v.optional(LicenseTypesLicenseSchema),
        licenses: v.optional(
          v.pipe(
            v.array(LicenseTypesLicenseSchema),
            v.description(
              'A sequence of one or more JSON documents containing the license information.',
            ),
          ),
        ),
      }),
    )
    .output(
      v.object({
        acknowledge: v.optional(LicensePostAcknowledgementSchema),
        acknowledged: v.boolean(),
        license_status: LicenseTypesLicenseStatusSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postLicense: t.procedure
    .input(
      v.object({
        acknowledge: v.optional(v.boolean(), false),
        master_timeout: v.optional(TypesDurationSchema, '30s'),
        timeout: v.optional(TypesDurationSchema, '30s'),
        license: v.optional(LicenseTypesLicenseSchema),
        licenses: v.optional(
          v.pipe(
            v.array(LicenseTypesLicenseSchema),
            v.description(
              'A sequence of one or more JSON documents containing the license information.',
            ),
          ),
        ),
      }),
    )
    .output(
      v.object({
        acknowledge: v.optional(LicensePostAcknowledgementSchema),
        acknowledged: v.boolean(),
        license_status: LicenseTypesLicenseStatusSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteLicense: t.procedure
    .input(
      v.object({
        master_timeout: v.optional(TypesDurationSchema, '30s'),
        timeout: v.optional(TypesDurationSchema, '30s'),
      }),
    )
    .output(TypesAcknowledgedResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLicenseBasicStatus: t.procedure
    .output(v.object({ eligible_to_start_basic: v.boolean() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLicenseTrialStatus: t.procedure
    .output(v.object({ eligible_to_start_trial: v.boolean() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postLicenseStartBasic: t.procedure
    .input(
      v.object({
        acknowledge: v.optional(v.boolean(), false),
        master_timeout: v.optional(TypesDurationSchema, '30s'),
        timeout: v.optional(TypesDurationSchema, '30s'),
      }),
    )
    .output(
      v.object({
        acknowledged: v.boolean(),
        basic_was_started: v.boolean(),
        error_message: v.optional(v.string()),
        type: v.optional(LicenseTypesLicenseTypeSchema),
        acknowledge: v.optional(v.record(v.string(), v.union([v.string(), v.array(v.string())]))),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postLicenseStartTrial: t.procedure
    .input(
      v.object({
        acknowledge: v.optional(v.boolean(), false),
        type: v.optional(v.string(), 'trial'),
        master_timeout: v.optional(TypesDurationSchema, '30s'),
      }),
    )
    .output(
      v.object({
        acknowledged: v.boolean(),
        error_message: v.optional(v.string()),
        trial_was_started: v.boolean(),
        type: v.optional(LicenseTypesLicenseTypeSchema),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
