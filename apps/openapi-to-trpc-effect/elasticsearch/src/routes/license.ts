import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accept_enterprise: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          local: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ license: LicenseGetLicenseInformationSchema })),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putLicense: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          acknowledge: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          master_timeout: TypesDurationSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('30s')),
          ),
          timeout: TypesDurationSchema.pipe(Schema.withDecodingDefault(Effect.succeed('30s'))),
          license: Schema.optionalKey(LicenseTypesLicenseSchema),
          licenses: Schema.optionalKey(
            Schema.Array(LicenseTypesLicenseSchema).annotate({
              description:
                'A sequence of one or more JSON documents containing the license information.',
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          acknowledge: Schema.optionalKey(LicensePostAcknowledgementSchema),
          acknowledged: Schema.Boolean,
          license_status: LicenseTypesLicenseStatusSchema,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postLicense: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          acknowledge: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          master_timeout: TypesDurationSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('30s')),
          ),
          timeout: TypesDurationSchema.pipe(Schema.withDecodingDefault(Effect.succeed('30s'))),
          license: Schema.optionalKey(LicenseTypesLicenseSchema),
          licenses: Schema.optionalKey(
            Schema.Array(LicenseTypesLicenseSchema).annotate({
              description:
                'A sequence of one or more JSON documents containing the license information.',
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          acknowledge: Schema.optionalKey(LicensePostAcknowledgementSchema),
          acknowledged: Schema.Boolean,
          license_status: LicenseTypesLicenseStatusSchema,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteLicense: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          master_timeout: TypesDurationSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('30s')),
          ),
          timeout: TypesDurationSchema.pipe(Schema.withDecodingDefault(Effect.succeed('30s'))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TypesAcknowledgedResponseBaseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLicenseBasicStatus: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Struct({ eligible_to_start_basic: Schema.Boolean })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLicenseTrialStatus: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Struct({ eligible_to_start_trial: Schema.Boolean })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postLicenseStartBasic: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          acknowledge: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          master_timeout: TypesDurationSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('30s')),
          ),
          timeout: TypesDurationSchema.pipe(Schema.withDecodingDefault(Effect.succeed('30s'))),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          acknowledged: Schema.Boolean,
          basic_was_started: Schema.Boolean,
          error_message: Schema.optionalKey(Schema.String),
          type: Schema.optionalKey(LicenseTypesLicenseTypeSchema),
          acknowledge: Schema.optionalKey(
            Schema.Record(
              Schema.String,
              Schema.Union([Schema.String, Schema.Array(Schema.String)]),
            ),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postLicenseStartTrial: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          acknowledge: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          type: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('trial'))),
          master_timeout: TypesDurationSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('30s')),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          acknowledged: Schema.Boolean,
          error_message: Schema.optionalKey(Schema.String),
          trial_was_started: Schema.Boolean,
          type: Schema.optionalKey(LicenseTypesLicenseTypeSchema),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
