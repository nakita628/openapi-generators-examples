import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { CheckSchema } from '../components'

const t = initTRPC.create()

export const systemRouter = t.router({
  getSystemArchivesArchiveKind: t.procedure
    .input(
      z.object({
        archiveKind: z
          .enum(['full', 'groups', 'rules', 'directives', 'parameters'])
          .meta({ examples: ['full'] }),
      }),
    )
    .output(
      z.object({
        action: z
          .enum([
            'archiveFull',
            'archiveGroups',
            'archiveRules',
            'archiveDirectives',
            'archiveParameters',
          ])
          .meta({ description: 'The kind of the archive', examples: ['archiveFull'] }),
        data: z.object({
          full: z.array(
            z.object({
              commiter: z.string().meta({ examples: ['Rudder system account'] }),
              gitCommit: z
                .string()
                .meta({ examples: ['546de1b211ecc5b7ca295abac2191bc6bb05d44e'] }),
              id: z.string().meta({ examples: ['2019-09-17_16-06-15.255'] }),
            }),
          ),
        }),
        result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSystemArchivesArchiveKind: t.procedure
    .input(
      z.object({
        archiveKind: z
          .enum(['full', 'groups', 'rules', 'directives', 'parameters'])
          .meta({ examples: ['full'] }),
      }),
    )
    .output(
      z.object({
        action: z
          .enum([
            'archiveFull',
            'archiveGroups',
            'archiveRules',
            'archiveDirectives',
            'archiveParameters',
          ])
          .meta({ description: 'The kind of the archive', examples: ['archiveFull'] }),
        data: z.object({
          full: z.object({
            commiter: z.string().meta({ examples: ['Rudder system account'] }),
            gitCommit: z.string().meta({ examples: ['546de1b211ecc5b7ca295abac2191bc6bb05d44e'] }),
            id: z.string().meta({ examples: ['2019-09-17_16-06-15.255'] }),
          }),
        }),
        result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSystemArchivesArchiveKindRestoreArchiveRestoreKind: t.procedure
    .input(
      z.object({
        archiveKind: z
          .enum(['full', 'groups', 'rules', 'directives', 'parameters'])
          .meta({ examples: ['full'] }),
        archiveRestoreKind: z
          .enum(['latestArchive', 'latestCommit', 'archive ID'])
          .meta({
            description:
              'What archive to restore (latest archive, latest commit in configuration repository, or archive with ID as given by listArchive)',
            examples: ['latestCommit'],
          }),
      }),
    )
    .output(
      z.object({
        action: z
          .enum([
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
          ])
          .meta({
            description: 'The kind of the archive',
            examples: ['archirestoreFullLatestCommitveFull'],
          }),
        data: z.object({
          directive: z
            .string()
            .meta({ examples: ['Started'] })
            .exactOptional(),
          full: z
            .string()
            .meta({ examples: ['Started'] })
            .exactOptional(),
          groups: z
            .string()
            .meta({ examples: ['Started'] })
            .exactOptional(),
          parameters: z
            .string()
            .meta({ examples: ['Started'] })
            .exactOptional(),
          rules: z
            .string()
            .meta({ examples: ['Started'] })
            .exactOptional(),
        }),
        result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSystemArchivesArchiveKindZipCommitId: t.procedure
    .input(
      z.object({
        archiveKind: z
          .enum(['full', 'groups', 'rules', 'directives', 'parameters'])
          .meta({ examples: ['full'] }),
        commitId: z.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSystemHealthcheck: t.procedure
    .output(
      z.object({
        action: z.literal('getHealthcheckResult').meta({ description: 'The id of the action' }),
        data: z.array(CheckSchema),
        result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSystemInfo: t.procedure
    .output(
      z.object({
        action: z.literal('getSystemInfo').meta({ description: 'The id of the action' }),
        data: z
          .object({
            rudder: z.object({
              'build-time': z.iso.date().meta({ examples: ['2019-03-25T10:11:23Z'] }),
              'full-version': z.string().meta({ examples: ['6.0.4'] }),
              'major-version': z.string().meta({ examples: ['6.0'] }),
            }),
          })
          .meta({ description: 'Information about the service' }),
        result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSystemMaintenancePurgeSoftware: t.procedure
    .output(
      z.object({
        action: z.literal('purgeSoftware').meta({ description: 'The id of the action' }),
        data: z.array(z.string().meta({ description: 'a success message.' })),
        result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSystemRegeneratePolicies: t.procedure
    .output(
      z.object({
        action: z.literal('regeneratePolicies').meta({ description: 'The id of the action' }),
        data: z.object({ policies: z.literal('Started') }),
        result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSystemReload: t.procedure
    .output(
      z.object({
        action: z.literal('reloadAll').meta({ description: 'The id of the action' }),
        data: z.object({ groups: z.literal('Started'), techniques: z.literal('Started') }),
        result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSystemReloadGroups: t.procedure
    .output(
      z.object({
        action: z.literal('reloadGroups').meta({ description: 'The id of the action' }),
        data: z.object({ groups: z.literal('Started') }),
        result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSystemReloadTechniques: t.procedure
    .output(
      z.object({
        action: z.literal('reloadTechniques').meta({ description: 'The id of the action' }),
        data: z.object({ techniques: z.literal('Started') }),
        result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSystemStatus: t.procedure
    .output(
      z.object({
        action: z.literal('getStatus').meta({ description: 'The id of the action' }),
        data: z
          .object({ global: z.literal('OK').exactOptional() })
          .meta({ description: 'Status of the service' }),
        result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSystemUpdatePolicies: t.procedure
    .output(
      z.object({
        action: z.literal('updatePolicies').meta({ description: 'The id of the action' }),
        data: z.object({ policies: z.literal('Started') }),
        result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
