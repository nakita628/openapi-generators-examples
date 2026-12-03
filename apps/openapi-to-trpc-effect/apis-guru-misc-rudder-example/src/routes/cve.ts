import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CveCheckSchema, CveDetailsSchema } from '../components'

const t = initTRPC.create()

export const cveRouter = t.router({
  getCve: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          action: Schema.Literal('getAllCve').annotate({ description: 'The id of the action' }),
          data: Schema.Struct({ CVEs: Schema.Array(CveDetailsSchema) }),
          result: Schema.Literals(['success', 'error']).annotate({
            description: 'Result of the request',
          }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCveCheck: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          action: Schema.Literal('checkCVE').annotate({ description: 'The id of the action' }),
          data: Schema.Struct({ cveChecks: Schema.Array(CveCheckSchema) }),
          result: Schema.Literals(['success', 'error']).annotate({
            description: 'Result of the request',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCveCheckConfig: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          action: Schema.Literal('getCVECheckConfiguration').annotate({
            description: 'The id of the action',
          }),
          data: Schema.Struct({
            apiKey: Schema.optionalKey(
              Schema.String.annotate({
                description: 'Token used by to contact the API to check CVE',
              }),
            ),
            url: Schema.optionalKey(
              Schema.String.annotate({
                description: 'Url used to check CVE',
                jsonSchemaExamples: ['https://api.rudder.io/cve/v1/'],
              }),
            ),
          }),
          result: Schema.Literals(['success', 'error']).annotate({
            description: 'Result of the request',
          }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCveCheckConfig: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          apiKey: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Token used by to contact the API to check CVE',
            }),
          ),
          url: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Url used to check CVE',
              jsonSchemaExamples: ['https://api.rudder.io/cve/v1/'],
            }),
          ),
        }).annotate({ description: 'CVE check config' }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          action: Schema.Literal('updateCVECheckConfiguration').annotate({
            description: 'The id of the action',
          }),
          data: Schema.Struct({
            apiKey: Schema.optionalKey(
              Schema.String.annotate({
                description: 'Token used by to contact the API to check CVE',
              }),
            ),
            url: Schema.optionalKey(
              Schema.String.annotate({
                description: 'Url used to check CVE',
                jsonSchemaExamples: ['https://api.rudder.io/cve/v1/'],
              }),
            ),
          }),
          result: Schema.Literals(['success', 'error']).annotate({
            description: 'Result of the request',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCveCheckLast: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          action: Schema.Literal('getLastCVECheck').annotate({
            description: 'The id of the action',
          }),
          data: Schema.Struct({ CVEChecks: Schema.Array(CveCheckSchema) }),
          result: Schema.Literals(['success', 'error']).annotate({
            description: 'Result of the request',
          }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCveList: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cveIds: Schema.optionalKey(
            Schema.Array(
              Schema.String.annotate({
                description: 'CVE id',
                jsonSchemaExamples: ['CVE-2019-5953'],
              }),
            ),
          ),
        }).annotate({ description: 'cveList' }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          action: Schema.Literal('getCVEList').annotate({ description: 'The id of the action' }),
          data: Schema.Struct({ CVEs: Schema.Array(CveDetailsSchema) }),
          result: Schema.Literals(['success', 'error']).annotate({
            description: 'Result of the request',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCveUpdate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          url: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Url used to update CVE, will default to one set in config',
              jsonSchemaExamples: ['https://nvd.nist.gov/feeds/json/cve/1.1'],
            }),
          ),
          years: Schema.optionalKey(
            Schema.Array(
              Schema.String.annotate({
                description: 'Year of the CVE archive to download',
                jsonSchemaExamples: ['2019'],
              }),
            ),
          ),
        }).annotate({ description: 'CVE update config' }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          action: Schema.Literal('updateCVE').annotate({ description: 'The id of the action' }),
          data: Schema.Struct({
            CVEs: Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [12345] }),
          }),
          result: Schema.Literals(['success', 'error']).annotate({
            description: 'Result of the request',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCveUpdateFs: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          action: Schema.Literal('readCVEfromFS').annotate({ description: 'The id of the action' }),
          data: Schema.Struct({
            CVEs: Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [12345] }),
          }),
          result: Schema.Literals(['success', 'error']).annotate({
            description: 'Result of the request',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
