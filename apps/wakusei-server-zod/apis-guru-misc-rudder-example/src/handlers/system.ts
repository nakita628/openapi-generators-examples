import { os } from '@orpc/server'
import * as z from 'zod'
import { CheckSchema } from '../components'

export const getSystemArchivesArchiveKind = os
  .route({
    method: 'GET',
    path: '/system/archives/{archiveKind}',
    tags: ['System'],
    summary: 'List archives',
    description: 'List configuration archives',
    successDescription: 'Success',
  })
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
            gitCommit: z.string().meta({ examples: ['546de1b211ecc5b7ca295abac2191bc6bb05d44e'] }),
            id: z.string().meta({ examples: ['2019-09-17_16-06-15.255'] }),
          }),
        ),
      }),
      result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSystemArchivesArchiveKind = os
  .route({
    method: 'POST',
    path: '/system/archives/{archiveKind}',
    tags: ['System'],
    summary: 'Create an archive',
    description: 'Create new archive of the given kind',
    successDescription: 'Success',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSystemArchivesArchiveKindRestoreArchiveRestoreKind = os
  .route({
    method: 'POST',
    path: '/system/archives/{archiveKind}/restore/{archiveRestoreKind}',
    tags: ['System'],
    summary: 'Restore an archive',
    description: 'Restore an archive of the given kind for the given moment',
    successDescription: 'Success',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSystemArchivesArchiveKindZipCommitId = os
  .route({
    method: 'GET',
    path: '/system/archives/{archiveKind}/zip/{commitId}',
    tags: ['System'],
    summary: 'Get an archive as a ZIP',
    description: 'Get an archive of the given kind as a zip',
    successDescription: 'Success',
  })
  .input(
    z.object({
      archiveKind: z
        .enum(['full', 'groups', 'rules', 'directives', 'parameters'])
        .meta({ examples: ['full'] }),
      commitId: z.string(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSystemHealthcheck = os
  .route({
    method: 'GET',
    path: '/system/healthcheck',
    tags: ['System'],
    summary: 'Get healthcheck',
    description: 'Run and get the result of all checks',
    successDescription: 'Healthcheck information',
  })
  .output(
    z.object({
      action: z.literal('getHealthcheckResult').meta({ description: 'The id of the action' }),
      data: z.array(CheckSchema),
      result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSystemInfo = os
  .route({
    method: 'GET',
    path: '/system/info',
    tags: ['System'],
    summary: 'Get server information',
    description: 'Get information about the server version',
    successDescription: 'Service information',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSystemMaintenancePurgeSoftware = os
  .route({
    method: 'POST',
    path: '/system/maintenance/purgeSoftware',
    tags: ['System'],
    summary: 'Trigger batch for cleaning unreferenced software',
    description: 'Start the software cleaning batch asynchronously.',
    successDescription: 'Purge Software',
  })
  .output(
    z.object({
      action: z.literal('purgeSoftware').meta({ description: 'The id of the action' }),
      data: z.array(z.string().meta({ description: 'a success message.' })),
      result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSystemRegeneratePolicies = os
  .route({
    method: 'POST',
    path: '/system/regenerate/policies',
    tags: ['System'],
    summary: 'Trigger a new policy generation',
    description: 'Trigger a full policy generation',
    successDescription: 'Success',
  })
  .output(
    z.object({
      action: z.literal('regeneratePolicies').meta({ description: 'The id of the action' }),
      data: z.object({ policies: z.literal('Started') }),
      result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSystemReload = os
  .route({
    method: 'POST',
    path: '/system/reload',
    tags: ['System'],
    summary: 'Reload both techniques and dynamic groups',
    description: 'Reload both techniques and dynamic groups',
    successDescription: 'Service reload',
  })
  .output(
    z.object({
      action: z.literal('reloadAll').meta({ description: 'The id of the action' }),
      data: z.object({ groups: z.literal('Started'), techniques: z.literal('Started') }),
      result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSystemReloadGroups = os
  .route({
    method: 'POST',
    path: '/system/reload/groups',
    tags: ['System'],
    summary: 'Reload dynamic groups',
    description: 'Reload dynamic groups',
    successDescription: 'Service reload',
  })
  .output(
    z.object({
      action: z.literal('reloadGroups').meta({ description: 'The id of the action' }),
      data: z.object({ groups: z.literal('Started') }),
      result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSystemReloadTechniques = os
  .route({
    method: 'POST',
    path: '/system/reload/techniques',
    tags: ['System'],
    summary: 'Reload techniques',
    description: 'Reload techniques from local technique library',
    successDescription: 'Service reload',
  })
  .output(
    z.object({
      action: z.literal('reloadTechniques').meta({ description: 'The id of the action' }),
      data: z.object({ techniques: z.literal('Started') }),
      result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSystemStatus = os
  .route({
    method: 'GET',
    path: '/system/status',
    tags: ['System'],
    summary: 'Get server status',
    description: 'Get information about current server status',
    successDescription: 'Service status',
  })
  .output(
    z.object({
      action: z.literal('getStatus').meta({ description: 'The id of the action' }),
      data: z
        .object({ global: z.literal('OK').exactOptional() })
        .meta({ description: 'Status of the service' }),
      result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSystemUpdatePolicies = os
  .route({
    method: 'POST',
    path: '/system/update/policies',
    tags: ['System'],
    summary: 'Trigger update of policies',
    description: 'Update configuration policies if needed',
    successDescription: 'Success',
  })
  .output(
    z.object({
      action: z.literal('updatePolicies').meta({ description: 'The id of the action' }),
      data: z.object({ policies: z.literal('Started') }),
      result: z.enum(['success', 'error']).meta({ description: 'Result of the request' }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
