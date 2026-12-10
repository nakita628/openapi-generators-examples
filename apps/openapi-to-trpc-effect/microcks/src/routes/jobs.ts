import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  CounterSchema,
  ImportJobSchema,
  MetadataSchema,
  SecretRefSchema,
  ServiceRefSchema,
} from '../components'

const t = initTRPC.create()

export const jobsRouter = t.router({
  getJobs: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          size: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          name: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(ImportJobSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postJobs: t.procedure
    .input(Schema.toStandardSchemaV1(ImportJobSchema))
    .output(Schema.toStandardSchemaV1(ImportJobSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getJobsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(ImportJobSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postJobsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          name: Schema.String.annotate({ description: 'Unique distinct name of this ImportJob' }),
          repositoryUrl: Schema.String.annotate({
            description: 'URL of mocks and tests repository artifact',
          }),
          repositoryDisableSSLValidation: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether to disable SSL certificate verification when checking repository',
            }),
          ),
          frequency: Schema.optionalKey(
            Schema.String.annotate({ description: 'Reserved for future usage' }),
          ),
          createdDate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ description: 'Creation date for this ImportJob' }),
          ),
          lastImportDate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ description: 'Date last import was done' }),
          ),
          lastImportError: Schema.optionalKey(
            Schema.String.annotate({ description: 'Error message of last import (if any)' }),
          ),
          active: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Whether this ImportJob is active (ie. scheduled for execution)',
            }),
          ),
          etag: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Etag of repository URL during previous import. Is used for not re-importing if no recent changes',
            }),
          ),
          serviceRefs: Schema.optionalKey(
            Schema.Array(ServiceRefSchema).annotate({
              description: 'References of Services discovered when checking repository',
            }),
          ),
          metadata: Schema.optionalKey(
            MetadataSchema.annotate({ description: 'Metadata of ImportJob' }),
          ),
          secretRef: Schema.optionalKey(
            SecretRefSchema.annotate({
              description: 'Reference of a Secret to used when checking repository',
            }),
          ),
          mainArtifact: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Flag telling if considered as primary or secondary artifact. Default to `true`',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ImportJobSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteJobsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putJobsIdActivate: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(ImportJobSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putJobsIdStart: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(ImportJobSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putJobsIdStop: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(ImportJobSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getJobsCount: t.procedure.output(Schema.toStandardSchemaV1(CounterSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
