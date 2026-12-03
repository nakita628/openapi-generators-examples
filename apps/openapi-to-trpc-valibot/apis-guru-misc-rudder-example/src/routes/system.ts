import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { CheckSchema } from '../components'

const t = initTRPC.create()

export const systemRouter = t.router({
  getSystemArchivesArchiveKind: t.procedure
    .input(
      v.object({
        archiveKind: v.pipe(
          v.picklist(['full', 'groups', 'rules', 'directives', 'parameters']),
          v.metadata({ examples: ['full'] }),
        ),
      }),
    )
    .output(
      v.object({
        action: v.pipe(
          v.picklist([
            'archiveFull',
            'archiveGroups',
            'archiveRules',
            'archiveDirectives',
            'archiveParameters',
          ]),
          v.description('The kind of the archive'),
          v.metadata({ examples: ['archiveFull'] }),
        ),
        data: v.object({
          full: v.array(
            v.object({
              commiter: v.pipe(v.string(), v.metadata({ examples: ['Rudder system account'] })),
              gitCommit: v.pipe(
                v.string(),
                v.metadata({ examples: ['546de1b211ecc5b7ca295abac2191bc6bb05d44e'] }),
              ),
              id: v.pipe(v.string(), v.metadata({ examples: ['2019-09-17_16-06-15.255'] })),
            }),
          ),
        }),
        result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSystemArchivesArchiveKind: t.procedure
    .input(
      v.object({
        archiveKind: v.pipe(
          v.picklist(['full', 'groups', 'rules', 'directives', 'parameters']),
          v.metadata({ examples: ['full'] }),
        ),
      }),
    )
    .output(
      v.object({
        action: v.pipe(
          v.picklist([
            'archiveFull',
            'archiveGroups',
            'archiveRules',
            'archiveDirectives',
            'archiveParameters',
          ]),
          v.description('The kind of the archive'),
          v.metadata({ examples: ['archiveFull'] }),
        ),
        data: v.object({
          full: v.object({
            commiter: v.pipe(v.string(), v.metadata({ examples: ['Rudder system account'] })),
            gitCommit: v.pipe(
              v.string(),
              v.metadata({ examples: ['546de1b211ecc5b7ca295abac2191bc6bb05d44e'] }),
            ),
            id: v.pipe(v.string(), v.metadata({ examples: ['2019-09-17_16-06-15.255'] })),
          }),
        }),
        result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSystemArchivesArchiveKindRestoreArchiveRestoreKind: t.procedure
    .input(
      v.object({
        archiveKind: v.pipe(
          v.picklist(['full', 'groups', 'rules', 'directives', 'parameters']),
          v.metadata({ examples: ['full'] }),
        ),
        archiveRestoreKind: v.pipe(
          v.picklist(['latestArchive', 'latestCommit', 'archive ID']),
          v.description(
            'What archive to restore (latest archive, latest commit in configuration repository, or archive with ID as given by listArchive)',
          ),
          v.metadata({ examples: ['latestCommit'] }),
        ),
      }),
    )
    .output(
      v.object({
        action: v.pipe(
          v.picklist([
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
          ]),
          v.description('The kind of the archive'),
          v.metadata({ examples: ['archirestoreFullLatestCommitveFull'] }),
        ),
        data: v.partial(
          v.object({
            directive: v.pipe(v.string(), v.metadata({ examples: ['Started'] })),
            full: v.pipe(v.string(), v.metadata({ examples: ['Started'] })),
            groups: v.pipe(v.string(), v.metadata({ examples: ['Started'] })),
            parameters: v.pipe(v.string(), v.metadata({ examples: ['Started'] })),
            rules: v.pipe(v.string(), v.metadata({ examples: ['Started'] })),
          }),
        ),
        result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSystemArchivesArchiveKindZipCommitId: t.procedure
    .input(
      v.object({
        archiveKind: v.pipe(
          v.picklist(['full', 'groups', 'rules', 'directives', 'parameters']),
          v.metadata({ examples: ['full'] }),
        ),
        commitId: v.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSystemHealthcheck: t.procedure
    .output(
      v.object({
        action: v.pipe(v.literal('getHealthcheckResult'), v.description('The id of the action')),
        data: v.array(CheckSchema),
        result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSystemInfo: t.procedure
    .output(
      v.object({
        action: v.pipe(v.literal('getSystemInfo'), v.description('The id of the action')),
        data: v.pipe(
          v.object({
            rudder: v.object({
              'build-time': v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                  ),
                ),
                v.metadata({ examples: ['2019-03-25T10:11:23Z'] }),
              ),
              'full-version': v.pipe(v.string(), v.metadata({ examples: ['6.0.4'] })),
              'major-version': v.pipe(v.string(), v.metadata({ examples: ['6.0'] })),
            }),
          }),
          v.description('Information about the service'),
        ),
        result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSystemMaintenancePurgeSoftware: t.procedure
    .output(
      v.object({
        action: v.pipe(v.literal('purgeSoftware'), v.description('The id of the action')),
        data: v.array(v.pipe(v.string(), v.description('a success message.'))),
        result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSystemRegeneratePolicies: t.procedure
    .output(
      v.object({
        action: v.pipe(v.literal('regeneratePolicies'), v.description('The id of the action')),
        data: v.object({ policies: v.literal('Started') }),
        result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSystemReload: t.procedure
    .output(
      v.object({
        action: v.pipe(v.literal('reloadAll'), v.description('The id of the action')),
        data: v.object({ groups: v.literal('Started'), techniques: v.literal('Started') }),
        result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSystemReloadGroups: t.procedure
    .output(
      v.object({
        action: v.pipe(v.literal('reloadGroups'), v.description('The id of the action')),
        data: v.object({ groups: v.literal('Started') }),
        result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSystemReloadTechniques: t.procedure
    .output(
      v.object({
        action: v.pipe(v.literal('reloadTechniques'), v.description('The id of the action')),
        data: v.object({ techniques: v.literal('Started') }),
        result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSystemStatus: t.procedure
    .output(
      v.object({
        action: v.pipe(v.literal('getStatus'), v.description('The id of the action')),
        data: v.pipe(
          v.partial(v.object({ global: v.literal('OK') })),
          v.description('Status of the service'),
        ),
        result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSystemUpdatePolicies: t.procedure
    .output(
      v.object({
        action: v.pipe(v.literal('updatePolicies'), v.description('The id of the action')),
        data: v.object({ policies: v.literal('Started') }),
        result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
