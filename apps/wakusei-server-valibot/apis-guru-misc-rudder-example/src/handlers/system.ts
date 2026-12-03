import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      archiveKind: v.pipe(
        v.picklist(['full', 'groups', 'rules', 'directives', 'parameters']),
        v.metadata({ examples: ['full'] }),
      ),
      commitId: v.string(),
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
    v.object({
      action: v.pipe(v.literal('getHealthcheckResult'), v.description('The id of the action')),
      data: v.array(CheckSchema),
      result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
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
    v.object({
      action: v.pipe(v.literal('purgeSoftware'), v.description('The id of the action')),
      data: v.array(v.pipe(v.string(), v.description('a success message.'))),
      result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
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
    v.object({
      action: v.pipe(v.literal('regeneratePolicies'), v.description('The id of the action')),
      data: v.object({ policies: v.literal('Started') }),
      result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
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
    v.object({
      action: v.pipe(v.literal('reloadAll'), v.description('The id of the action')),
      data: v.object({ groups: v.literal('Started'), techniques: v.literal('Started') }),
      result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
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
    v.object({
      action: v.pipe(v.literal('reloadGroups'), v.description('The id of the action')),
      data: v.object({ groups: v.literal('Started') }),
      result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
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
    v.object({
      action: v.pipe(v.literal('reloadTechniques'), v.description('The id of the action')),
      data: v.object({ techniques: v.literal('Started') }),
      result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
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
    v.object({
      action: v.pipe(v.literal('getStatus'), v.description('The id of the action')),
      data: v.pipe(
        v.partial(v.object({ global: v.literal('OK') })),
        v.description('Status of the service'),
      ),
      result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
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
    v.object({
      action: v.pipe(v.literal('updatePolicies'), v.description('The id of the action')),
      data: v.object({ policies: v.literal('Started') }),
      result: v.pipe(v.picklist(['success', 'error']), v.description('Result of the request')),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
