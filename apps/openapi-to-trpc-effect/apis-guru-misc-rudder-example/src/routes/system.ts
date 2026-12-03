import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CheckSchema } from '../components'

const t = initTRPC.create()

export const systemRouter = t.router({
  getSystemArchivesArchiveKind: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          archiveKind: Schema.Literals([
            'full',
            'groups',
            'rules',
            'directives',
            'parameters',
          ]).annotate({ jsonSchemaExamples: ['full'] }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          action: Schema.Literals([
            'archiveFull',
            'archiveGroups',
            'archiveRules',
            'archiveDirectives',
            'archiveParameters',
          ]).annotate({
            description: 'The kind of the archive',
            jsonSchemaExamples: ['archiveFull'],
          }),
          data: Schema.Struct({
            full: Schema.Array(
              Schema.Struct({
                commiter: Schema.String.annotate({ jsonSchemaExamples: ['Rudder system account'] }),
                gitCommit: Schema.String.annotate({
                  jsonSchemaExamples: ['546de1b211ecc5b7ca295abac2191bc6bb05d44e'],
                }),
                id: Schema.String.annotate({ jsonSchemaExamples: ['2019-09-17_16-06-15.255'] }),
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
  postSystemArchivesArchiveKind: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          archiveKind: Schema.Literals([
            'full',
            'groups',
            'rules',
            'directives',
            'parameters',
          ]).annotate({ jsonSchemaExamples: ['full'] }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          action: Schema.Literals([
            'archiveFull',
            'archiveGroups',
            'archiveRules',
            'archiveDirectives',
            'archiveParameters',
          ]).annotate({
            description: 'The kind of the archive',
            jsonSchemaExamples: ['archiveFull'],
          }),
          data: Schema.Struct({
            full: Schema.Struct({
              commiter: Schema.String.annotate({ jsonSchemaExamples: ['Rudder system account'] }),
              gitCommit: Schema.String.annotate({
                jsonSchemaExamples: ['546de1b211ecc5b7ca295abac2191bc6bb05d44e'],
              }),
              id: Schema.String.annotate({ jsonSchemaExamples: ['2019-09-17_16-06-15.255'] }),
            }),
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
  postSystemArchivesArchiveKindRestoreArchiveRestoreKind: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          archiveKind: Schema.Literals([
            'full',
            'groups',
            'rules',
            'directives',
            'parameters',
          ]).annotate({ jsonSchemaExamples: ['full'] }),
          archiveRestoreKind: Schema.Literals([
            'latestArchive',
            'latestCommit',
            'archive ID',
          ]).annotate({
            description:
              'What archive to restore (latest archive, latest commit in configuration repository, or archive with ID as given by listArchive)',
            jsonSchemaExamples: ['latestCommit'],
          }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          action: Schema.Literals([
            'restoreFullLatestArchive',
            'restoreGroupLatestArchive',
            'restoreRulesLatestArchive',
            'restoreDirectivesLatestArchive',
            'restoreParametersLatestArchive',
            'restoreFullLatestCommit',
            'restoreGroupLatestCommit',
            'restoreRulesLatestCommit',
            'restoreDirectivesLatestCommit',
            'restoreParametersLatestCommit',
            'archiveFullDateRestore',
            'archiveGroupDateRestore',
            'archiveRulesDateRestore',
            'archiveDirectivesDateRestore',
            'archiveParametersDateRestore',
          ]).annotate({
            description: 'The kind of the archive',
            jsonSchemaExamples: ['archirestoreFullLatestCommitveFull'],
          }),
          data: Schema.Struct({
            directive: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['Started'] }),
            ),
            full: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Started'] })),
            groups: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Started'] })),
            parameters: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['Started'] }),
            ),
            rules: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Started'] })),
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
  getSystemArchivesArchiveKindZipCommitId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          archiveKind: Schema.Literals([
            'full',
            'groups',
            'rules',
            'directives',
            'parameters',
          ]).annotate({ jsonSchemaExamples: ['full'] }),
          commitId: Schema.String,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSystemHealthcheck: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          action: Schema.Literal('getHealthcheckResult').annotate({
            description: 'The id of the action',
          }),
          data: Schema.Array(CheckSchema),
          result: Schema.Literals(['success', 'error']).annotate({
            description: 'Result of the request',
          }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSystemInfo: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          action: Schema.Literal('getSystemInfo').annotate({ description: 'The id of the action' }),
          data: Schema.Struct({
            rudder: Schema.Struct({
              'build-time': Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                ),
              ).annotate({ jsonSchemaExamples: ['2019-03-25T10:11:23Z'] }),
              'full-version': Schema.String.annotate({ jsonSchemaExamples: ['6.0.4'] }),
              'major-version': Schema.String.annotate({ jsonSchemaExamples: ['6.0'] }),
            }),
          }).annotate({ description: 'Information about the service' }),
          result: Schema.Literals(['success', 'error']).annotate({
            description: 'Result of the request',
          }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSystemMaintenancePurgeSoftware: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          action: Schema.Literal('purgeSoftware').annotate({ description: 'The id of the action' }),
          data: Schema.Array(Schema.String.annotate({ description: 'a success message.' })),
          result: Schema.Literals(['success', 'error']).annotate({
            description: 'Result of the request',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSystemRegeneratePolicies: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          action: Schema.Literal('regeneratePolicies').annotate({
            description: 'The id of the action',
          }),
          data: Schema.Struct({ policies: Schema.Literal('Started') }),
          result: Schema.Literals(['success', 'error']).annotate({
            description: 'Result of the request',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSystemReload: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          action: Schema.Literal('reloadAll').annotate({ description: 'The id of the action' }),
          data: Schema.Struct({
            groups: Schema.Literal('Started'),
            techniques: Schema.Literal('Started'),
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
  postSystemReloadGroups: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          action: Schema.Literal('reloadGroups').annotate({ description: 'The id of the action' }),
          data: Schema.Struct({ groups: Schema.Literal('Started') }),
          result: Schema.Literals(['success', 'error']).annotate({
            description: 'Result of the request',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSystemReloadTechniques: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          action: Schema.Literal('reloadTechniques').annotate({
            description: 'The id of the action',
          }),
          data: Schema.Struct({ techniques: Schema.Literal('Started') }),
          result: Schema.Literals(['success', 'error']).annotate({
            description: 'Result of the request',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSystemStatus: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          action: Schema.Literal('getStatus').annotate({ description: 'The id of the action' }),
          data: Schema.Struct({ global: Schema.optionalKey(Schema.Literal('OK')) }).annotate({
            description: 'Status of the service',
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
  postSystemUpdatePolicies: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          action: Schema.Literal('updatePolicies').annotate({
            description: 'The id of the action',
          }),
          data: Schema.Struct({ policies: Schema.Literal('Started') }),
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
