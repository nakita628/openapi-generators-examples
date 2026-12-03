import { initTRPC, TRPCError } from '@trpc/server'
import { Schema, SchemaTransformation } from 'effect'
import {
  ChargeLanguageCombinationDTOSchema,
  FileCategorizationDtoSchema,
  FileDTOSchema,
  FileLinkCategorizationDtoSchema,
  FilesDtoSchema,
  LanguageCombinationDtoSchema,
  ProjectCreateDTOSchema,
  ProjectDTOv2Schema,
  QuoteCreateDTOSchema,
  QuoteDTOv2Schema,
} from '../components'

const t = initTRPC.create()

export const v2Router = t.router({
  getV2JobsForExternalId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          externalProjectId: Schema.optionalKey(Schema.String),
          externalId: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2JobsJobId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ jobId: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV2JobsJobIdDates: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          jobId: Schema.String,
          actualEndDate: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              ),
          ),
          actualStartDate: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              ),
          ),
          deadline: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              ),
          ),
          startDate: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              ),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2JobsJobIdFilesAddExternalLink: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          jobId: Schema.String,
          category: Schema.optionalKey(Schema.String),
          externalInfo: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
          filename: Schema.optionalKey(Schema.String),
          languageCombinationIds: Schema.optionalKey(Schema.Array(LanguageCombinationDtoSchema)),
          languageIds: Schema.optionalKey(
            Schema.Array(
              Schema.Union([
                Schema.BigInt,
                Schema.Number.check(Schema.isInt()),
                Schema.String.check(Schema.isPattern(/^-?\d+$/)),
              ])
                .pipe(
                  Schema.decodeTo(
                    Schema.BigInt,
                    SchemaTransformation.transform({
                      decode: (input) => BigInt(input),
                      encode: (output) => output,
                    }),
                  ),
                )
                .check(
                  Schema.isBetweenBigInt({
                    minimum: -9223372036854775808n,
                    maximum: 9223372036854775807n,
                  }),
                ),
            ),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2JobsJobIdFilesDelivered: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ jobId: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV2JobsJobIdFilesDeliveredAdd: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          jobId: Schema.String,
          files: Schema.optionalKey(Schema.Array(FileCategorizationDtoSchema)),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2JobsJobIdFilesDeliveredAddLink: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          jobId: Schema.String,
          fileLinks: Schema.optionalKey(Schema.Array(FileLinkCategorizationDtoSchema)),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2JobsJobIdFilesDeliveredUpload: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ jobId: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2JobsJobIdFilesSharedReferenceFiles: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ jobId: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV2JobsJobIdFilesSharedReferenceFilesShare: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          jobId: Schema.String,
          files: Schema.optionalKey(Schema.Array(Schema.String).check(Schema.isUnique())),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2JobsJobIdFilesSharedWorkFiles: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ jobId: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV2JobsJobIdFilesSharedWorkFilesShare: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          jobId: Schema.String,
          files: Schema.optionalKey(Schema.Array(Schema.String).check(Schema.isUnique())),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV2JobsJobIdFilesStopSharing: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          jobId: Schema.String,
          files: Schema.optionalKey(Schema.Array(Schema.String).check(Schema.isUnique())),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV2JobsJobIdInstructions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ jobId: Schema.String, value: Schema.optionalKey(Schema.String) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV2JobsJobIdStatus: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          jobId: Schema.String,
          externalId: Schema.optionalKey(Schema.String),
          status: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV2JobsJobIdVendor: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          jobId: Schema.String,
          vendorPriceProfileId: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              ),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2Projects: t.procedure
    .input(Schema.toStandardSchemaV1(ProjectCreateDTOSchema))
    .output(Schema.toStandardSchemaV1(ProjectDTOv2Schema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2ProjectsFilesArchive: t.procedure
    .input(Schema.toStandardSchemaV1(FilesDtoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2ProjectsFilesFileId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ fileId: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2ProjectsFilesFileIdDownloadFileName: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ fileId: Schema.String, fileName: Schema.String })),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2ProjectsForExternalIdExternalProjectId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ externalProjectId: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2ProjectsProjectId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2ProjectsProjectIdAddJob: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2ProjectsProjectIdCatToolProject: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2ProjectsProjectIdClientContacts: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV2ProjectsProjectIdClientContacts: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectId: Schema.String,
          additionalIds: Schema.optionalKey(
            Schema.Array(
              Schema.Union([
                Schema.BigInt,
                Schema.Number.check(Schema.isInt()),
                Schema.String.check(Schema.isPattern(/^-?\d+$/)),
              ])
                .pipe(
                  Schema.decodeTo(
                    Schema.BigInt,
                    SchemaTransformation.transform({
                      decode: (input) => BigInt(input),
                      encode: (output) => output,
                    }),
                  ),
                )
                .check(
                  Schema.isBetweenBigInt({
                    minimum: -9223372036854775808n,
                    maximum: 9223372036854775807n,
                  }),
                ),
            ).check(Schema.isUnique()),
          ),
          primaryId: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              ),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV2ProjectsProjectIdClientDeadline: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectId: Schema.String,
          value: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              ),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV2ProjectsProjectIdClientNotes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ projectId: Schema.String, value: Schema.optionalKey(Schema.String) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV2ProjectsProjectIdClientReferenceNumber: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ projectId: Schema.String, value: Schema.optionalKey(Schema.String) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2ProjectsProjectIdCustomFields: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV2ProjectsProjectIdCustomFieldsKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectId: Schema.String,
          key: Schema.String,
          value: Schema.optionalKey(Schema.Struct({})),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2ProjectsProjectIdFiles: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV2ProjectsProjectIdFilesAdd: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectId: Schema.String,
          files: Schema.optionalKey(Schema.Array(FileCategorizationDtoSchema)),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2ProjectsProjectIdFilesAddExternalLink: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectId: Schema.String,
          category: Schema.optionalKey(Schema.String),
          externalInfo: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
          filename: Schema.optionalKey(Schema.String),
          languageCombinationIds: Schema.optionalKey(Schema.Array(LanguageCombinationDtoSchema)),
          languageIds: Schema.optionalKey(
            Schema.Array(
              Schema.Union([
                Schema.BigInt,
                Schema.Number.check(Schema.isInt()),
                Schema.String.check(Schema.isPattern(/^-?\d+$/)),
              ])
                .pipe(
                  Schema.decodeTo(
                    Schema.BigInt,
                    SchemaTransformation.transform({
                      decode: (input) => BigInt(input),
                      encode: (output) => output,
                    }),
                  ),
                )
                .check(
                  Schema.isBetweenBigInt({
                    minimum: -9223372036854775808n,
                    maximum: 9223372036854775807n,
                  }),
                ),
            ),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2ProjectsProjectIdFilesAddLink: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectId: Schema.String,
          fileLinks: Schema.optionalKey(Schema.Array(FileLinkCategorizationDtoSchema)),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2ProjectsProjectIdFilesDeliverable: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2ProjectsProjectIdFilesUpload: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2ProjectsProjectIdFinance: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2ProjectsProjectIdFinancePayables: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectId: Schema.String,
          calculationUnitId: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              ),
          ),
          catLogFile: Schema.optionalKey(FileDTOSchema),
          currencyId: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              ),
          ),
          description: Schema.optionalKey(Schema.String),
          id: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              ),
          ),
          ignoreMinimumCharge: Schema.optionalKey(Schema.Boolean),
          invoiceId: Schema.optionalKey(Schema.String),
          jobId: Schema.optionalKey(Schema.Struct({})),
          jobTypeId: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              ),
          ),
          languageCombination: Schema.optionalKey(ChargeLanguageCombinationDTOSchema),
          languageCombinationIdNumber: Schema.optionalKey(Schema.String),
          minimumCharge: Schema.optionalKey(Schema.Number),
          quantity: Schema.optionalKey(Schema.Number),
          rate: Schema.optionalKey(Schema.Number),
          rateOrigin: Schema.optionalKey(
            Schema.Literals(['PRICE_PROFILE', 'PRICE_LIST', 'FILLED_MANUALLY', 'AUTOCALCULATED']),
          ),
          total: Schema.optionalKey(Schema.Number),
          type: Schema.optionalKey(Schema.Literals(['SIMPLE', 'CAT'])),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV2ProjectsProjectIdFinancePayablesPayableId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectId: Schema.String,
          payableId: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          calculationUnitId: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              ),
          ),
          currencyId: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              ),
          ),
          description: Schema.optionalKey(Schema.String),
          id: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              ),
          ),
          ignoreMinimumCharge: Schema.optionalKey(Schema.Boolean),
          invoiceId: Schema.optionalKey(Schema.String),
          jobId: Schema.optionalKey(Schema.Struct({})),
          jobTypeId: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              ),
          ),
          languageCombination: Schema.optionalKey(ChargeLanguageCombinationDTOSchema),
          languageCombinationIdNumber: Schema.optionalKey(Schema.String),
          minimumCharge: Schema.optionalKey(Schema.Number),
          quantity: Schema.optionalKey(Schema.Number),
          rate: Schema.optionalKey(Schema.Number),
          rateOrigin: Schema.optionalKey(
            Schema.Literals(['PRICE_PROFILE', 'PRICE_LIST', 'FILLED_MANUALLY', 'AUTOCALCULATED']),
          ),
          total: Schema.optionalKey(Schema.Number),
          type: Schema.optionalKey(Schema.Literals(['SIMPLE', 'CAT'])),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2ProjectsProjectIdFinancePayablesPayableId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectId: Schema.String,
          payableId: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2ProjectsProjectIdFinanceReceivables: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectId: Schema.String,
          calculationUnitId: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              ),
          ),
          catLogFile: Schema.optionalKey(FileDTOSchema),
          currencyId: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              ),
          ),
          description: Schema.optionalKey(Schema.String),
          id: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              ),
          ),
          ignoreMinimumCharge: Schema.optionalKey(Schema.Boolean),
          invoiceId: Schema.optionalKey(Schema.String),
          jobTypeId: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              ),
          ),
          languageCombination: Schema.optionalKey(ChargeLanguageCombinationDTOSchema),
          languageCombinationIdNumber: Schema.optionalKey(Schema.String),
          minimumCharge: Schema.optionalKey(Schema.Number),
          quantity: Schema.optionalKey(Schema.Number),
          rate: Schema.optionalKey(Schema.Number),
          rateOrigin: Schema.optionalKey(
            Schema.Literals(['PRICE_PROFILE', 'PRICE_LIST', 'FILLED_MANUALLY', 'AUTOCALCULATED']),
          ),
          taskId: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              ),
          ),
          total: Schema.optionalKey(Schema.Number),
          type: Schema.optionalKey(Schema.Literals(['SIMPLE', 'CAT'])),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV2ProjectsProjectIdFinanceReceivablesReceivableId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectId: Schema.String,
          receivableId: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          calculationUnitId: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              ),
          ),
          currencyId: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              ),
          ),
          description: Schema.optionalKey(Schema.String),
          id: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              ),
          ),
          ignoreMinimumCharge: Schema.optionalKey(Schema.Boolean),
          invoiceId: Schema.optionalKey(Schema.String),
          jobTypeId: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              ),
          ),
          languageCombination: Schema.optionalKey(ChargeLanguageCombinationDTOSchema),
          languageCombinationIdNumber: Schema.optionalKey(Schema.String),
          minimumCharge: Schema.optionalKey(Schema.Number),
          quantity: Schema.optionalKey(Schema.Number),
          rate: Schema.optionalKey(Schema.Number),
          rateOrigin: Schema.optionalKey(
            Schema.Literals(['PRICE_PROFILE', 'PRICE_LIST', 'FILLED_MANUALLY', 'AUTOCALCULATED']),
          ),
          taskId: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              ),
          ),
          total: Schema.optionalKey(Schema.Number),
          type: Schema.optionalKey(Schema.Literals(['SIMPLE', 'CAT'])),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2ProjectsProjectIdFinanceReceivablesReceivableId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectId: Schema.String,
          receivableId: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV2ProjectsProjectIdInternalNotes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ projectId: Schema.String, value: Schema.optionalKey(Schema.String) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2ProjectsProjectIdJobs: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV2ProjectsProjectIdOrderDate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectId: Schema.String,
          value: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              ),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2ProjectsProjectIdProcess: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV2ProjectsProjectIdSourceLanguage: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectId: Schema.String,
          sourceLanguageId: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              ),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV2ProjectsProjectIdSpecialization: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectId: Schema.String,
          specializationId: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              ),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV2ProjectsProjectIdStatus: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ projectId: Schema.String, status: Schema.optionalKey(Schema.String) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV2ProjectsProjectIdTargetLanguages: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectId: Schema.String,
          targetLanguageIds: Schema.optionalKey(
            Schema.Array(
              Schema.Union([
                Schema.BigInt,
                Schema.Number.check(Schema.isInt()),
                Schema.String.check(Schema.isPattern(/^-?\d+$/)),
              ])
                .pipe(
                  Schema.decodeTo(
                    Schema.BigInt,
                    SchemaTransformation.transform({
                      decode: (input) => BigInt(input),
                      encode: (output) => output,
                    }),
                  ),
                )
                .check(
                  Schema.isBetweenBigInt({
                    minimum: -9223372036854775808n,
                    maximum: 9223372036854775807n,
                  }),
                ),
            ),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV2ProjectsProjectIdVendorInstructions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ projectId: Schema.String, value: Schema.optionalKey(Schema.String) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV2ProjectsProjectIdVolume: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ projectId: Schema.String, value: Schema.optionalKey(Schema.Number) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2Quotes: t.procedure
    .input(Schema.toStandardSchemaV1(QuoteCreateDTOSchema))
    .output(Schema.toStandardSchemaV1(QuoteDTOv2Schema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2QuotesFilesArchive: t.procedure
    .input(Schema.toStandardSchemaV1(FilesDtoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2QuotesFilesFileId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ fileId: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2QuotesFilesFileIdDownloadFileName: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ fileId: Schema.String, fileName: Schema.String })),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2QuotesQuoteId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ quoteId: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV2QuotesQuoteIdBusinessDays: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ quoteId: Schema.String, body: Schema.Number.check(Schema.isInt32()) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2QuotesQuoteIdClientContacts: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ quoteId: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV2QuotesQuoteIdClientContacts: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          quoteId: Schema.String,
          additionalIds: Schema.optionalKey(
            Schema.Array(
              Schema.Union([
                Schema.BigInt,
                Schema.Number.check(Schema.isInt()),
                Schema.String.check(Schema.isPattern(/^-?\d+$/)),
              ])
                .pipe(
                  Schema.decodeTo(
                    Schema.BigInt,
                    SchemaTransformation.transform({
                      decode: (input) => BigInt(input),
                      encode: (output) => output,
                    }),
                  ),
                )
                .check(
                  Schema.isBetweenBigInt({
                    minimum: -9223372036854775808n,
                    maximum: 9223372036854775807n,
                  }),
                ),
            ).check(Schema.isUnique()),
          ),
          primaryId: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              ),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV2QuotesQuoteIdClientNotes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ quoteId: Schema.String, value: Schema.optionalKey(Schema.String) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV2QuotesQuoteIdClientReferenceNumber: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ quoteId: Schema.String, value: Schema.optionalKey(Schema.String) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2QuotesQuoteIdCustomFields: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ quoteId: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV2QuotesQuoteIdCustomFieldsKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          quoteId: Schema.String,
          key: Schema.String,
          value: Schema.optionalKey(Schema.Struct({})),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV2QuotesQuoteIdExpectedDeliveryDate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          quoteId: Schema.String,
          value: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              ),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2QuotesQuoteIdFiles: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ quoteId: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV2QuotesQuoteIdFilesAdd: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          quoteId: Schema.String,
          value: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              ),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2QuotesQuoteIdFilesUpload: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ quoteId: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2QuotesQuoteIdFinance: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ quoteId: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2QuotesQuoteIdFinancePayables: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          quoteId: Schema.String,
          calculationUnitId: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              ),
          ),
          catLogFile: Schema.optionalKey(FileDTOSchema),
          currencyId: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              ),
          ),
          description: Schema.optionalKey(Schema.String),
          id: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              ),
          ),
          ignoreMinimumCharge: Schema.optionalKey(Schema.Boolean),
          invoiceId: Schema.optionalKey(Schema.String),
          jobId: Schema.optionalKey(Schema.Struct({})),
          jobTypeId: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              ),
          ),
          languageCombination: Schema.optionalKey(ChargeLanguageCombinationDTOSchema),
          languageCombinationIdNumber: Schema.optionalKey(Schema.String),
          minimumCharge: Schema.optionalKey(Schema.Number),
          quantity: Schema.optionalKey(Schema.Number),
          rate: Schema.optionalKey(Schema.Number),
          rateOrigin: Schema.optionalKey(
            Schema.Literals(['PRICE_PROFILE', 'PRICE_LIST', 'FILLED_MANUALLY', 'AUTOCALCULATED']),
          ),
          total: Schema.optionalKey(Schema.Number),
          type: Schema.optionalKey(Schema.Literals(['SIMPLE', 'CAT'])),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV2QuotesQuoteIdFinancePayablesPayableId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          quoteId: Schema.String,
          payableId: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          calculationUnitId: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              ),
          ),
          currencyId: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              ),
          ),
          description: Schema.optionalKey(Schema.String),
          id: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              ),
          ),
          ignoreMinimumCharge: Schema.optionalKey(Schema.Boolean),
          invoiceId: Schema.optionalKey(Schema.String),
          jobId: Schema.optionalKey(Schema.Struct({})),
          jobTypeId: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              ),
          ),
          languageCombination: Schema.optionalKey(ChargeLanguageCombinationDTOSchema),
          languageCombinationIdNumber: Schema.optionalKey(Schema.String),
          minimumCharge: Schema.optionalKey(Schema.Number),
          quantity: Schema.optionalKey(Schema.Number),
          rate: Schema.optionalKey(Schema.Number),
          rateOrigin: Schema.optionalKey(
            Schema.Literals(['PRICE_PROFILE', 'PRICE_LIST', 'FILLED_MANUALLY', 'AUTOCALCULATED']),
          ),
          total: Schema.optionalKey(Schema.Number),
          type: Schema.optionalKey(Schema.Literals(['SIMPLE', 'CAT'])),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2QuotesQuoteIdFinancePayablesPayableId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          quoteId: Schema.String,
          payableId: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2QuotesQuoteIdFinanceReceivables: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          quoteId: Schema.String,
          calculationUnitId: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              ),
          ),
          catLogFile: Schema.optionalKey(FileDTOSchema),
          currencyId: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              ),
          ),
          description: Schema.optionalKey(Schema.String),
          id: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              ),
          ),
          ignoreMinimumCharge: Schema.optionalKey(Schema.Boolean),
          invoiceId: Schema.optionalKey(Schema.String),
          jobTypeId: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              ),
          ),
          languageCombination: Schema.optionalKey(ChargeLanguageCombinationDTOSchema),
          languageCombinationIdNumber: Schema.optionalKey(Schema.String),
          minimumCharge: Schema.optionalKey(Schema.Number),
          quantity: Schema.optionalKey(Schema.Number),
          rate: Schema.optionalKey(Schema.Number),
          rateOrigin: Schema.optionalKey(
            Schema.Literals(['PRICE_PROFILE', 'PRICE_LIST', 'FILLED_MANUALLY', 'AUTOCALCULATED']),
          ),
          taskId: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              ),
          ),
          total: Schema.optionalKey(Schema.Number),
          type: Schema.optionalKey(Schema.Literals(['SIMPLE', 'CAT'])),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV2QuotesQuoteIdFinanceReceivablesReceivableId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          quoteId: Schema.String,
          receivableId: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          calculationUnitId: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              ),
          ),
          currencyId: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              ),
          ),
          description: Schema.optionalKey(Schema.String),
          id: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              ),
          ),
          ignoreMinimumCharge: Schema.optionalKey(Schema.Boolean),
          invoiceId: Schema.optionalKey(Schema.String),
          jobTypeId: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              ),
          ),
          languageCombination: Schema.optionalKey(ChargeLanguageCombinationDTOSchema),
          languageCombinationIdNumber: Schema.optionalKey(Schema.String),
          minimumCharge: Schema.optionalKey(Schema.Number),
          quantity: Schema.optionalKey(Schema.Number),
          rate: Schema.optionalKey(Schema.Number),
          rateOrigin: Schema.optionalKey(
            Schema.Literals(['PRICE_PROFILE', 'PRICE_LIST', 'FILLED_MANUALLY', 'AUTOCALCULATED']),
          ),
          taskId: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              ),
          ),
          total: Schema.optionalKey(Schema.Number),
          type: Schema.optionalKey(Schema.Literals(['SIMPLE', 'CAT'])),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2QuotesQuoteIdFinanceReceivablesReceivableId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          quoteId: Schema.String,
          receivableId: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV2QuotesQuoteIdInternalNotes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ quoteId: Schema.String, value: Schema.optionalKey(Schema.String) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2QuotesQuoteIdJobs: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ quoteId: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV2QuotesQuoteIdQuoteExpiry: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          quoteId: Schema.String,
          value: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              ),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV2QuotesQuoteIdSourceLanguage: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          quoteId: Schema.String,
          sourceLanguageId: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              ),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV2QuotesQuoteIdSpecialization: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          quoteId: Schema.String,
          specializationId: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              ),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV2QuotesQuoteIdStatus: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ quoteId: Schema.String, status: Schema.optionalKey(Schema.String) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV2QuotesQuoteIdTargetLanguages: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          quoteId: Schema.String,
          targetLanguageIds: Schema.optionalKey(
            Schema.Array(
              Schema.Union([
                Schema.BigInt,
                Schema.Number.check(Schema.isInt()),
                Schema.String.check(Schema.isPattern(/^-?\d+$/)),
              ])
                .pipe(
                  Schema.decodeTo(
                    Schema.BigInt,
                    SchemaTransformation.transform({
                      decode: (input) => BigInt(input),
                      encode: (output) => output,
                    }),
                  ),
                )
                .check(
                  Schema.isBetweenBigInt({
                    minimum: -9223372036854775808n,
                    maximum: 9223372036854775807n,
                  }),
                ),
            ),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV2QuotesQuoteIdVendorInstructions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ quoteId: Schema.String, value: Schema.optionalKey(Schema.String) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV2QuotesQuoteIdVolume: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ quoteId: Schema.String, value: Schema.optionalKey(Schema.Number) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
