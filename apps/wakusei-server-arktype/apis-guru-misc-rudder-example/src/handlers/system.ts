import { os } from '@orpc/server'
import { type } from 'arktype'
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
  .input(type({ archiveKind: type("'full' | 'groups' | 'rules' | 'directives' | 'parameters'") }))
  .output(
    type({
      action: type(
        "'archiveFull' | 'archiveGroups' | 'archiveRules' | 'archiveDirectives' | 'archiveParameters'",
      ).describe('The kind of the archive'),
      data: type({
        full: type(type({ commiter: 'string', gitCommit: 'string', id: 'string' })).array(),
      }),
      result: type("'success' | 'error'").describe('Result of the request'),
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
  .input(type({ archiveKind: type("'full' | 'groups' | 'rules' | 'directives' | 'parameters'") }))
  .output(
    type({
      action: type(
        "'archiveFull' | 'archiveGroups' | 'archiveRules' | 'archiveDirectives' | 'archiveParameters'",
      ).describe('The kind of the archive'),
      data: type({ full: type({ commiter: 'string', gitCommit: 'string', id: 'string' }) }),
      result: type("'success' | 'error'").describe('Result of the request'),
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
    type({
      archiveKind: type("'full' | 'groups' | 'rules' | 'directives' | 'parameters'"),
      archiveRestoreKind: type("'latestArchive' | 'latestCommit' | 'archive ID'").describe(
        'What archive to restore (latest archive, latest commit in configuration repository, or archive with ID as given by listArchive)',
      ),
    }),
  )
  .output(
    type({
      action: type(
        "'restoreFullLatestArchive' | 'restoreGroupLatestArchive' | 'restoreRulesLatestArchive' | 'restoreDirectivesLatestArchive' | 'restoreParametersLatestArchive' | 'restoreFullLatestCommit' | 'restoreGroupLatestCommit' | 'restoreRulesLatestCommit' | 'restoreDirectivesLatestCommit' | 'restoreParametersLatestCommit' | 'archiveFullDateRestore' | 'archiveGroupDateRestore' | 'archiveRulesDateRestore' | 'archiveDirectivesDateRestore' | 'archiveParametersDateRestore'",
      ).describe('The kind of the archive'),
      data: type({
        'directive?': 'string',
        'full?': 'string',
        'groups?': 'string',
        'parameters?': 'string',
        'rules?': 'string',
      }),
      result: type("'success' | 'error'").describe('Result of the request'),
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
    type({
      archiveKind: type("'full' | 'groups' | 'rules' | 'directives' | 'parameters'"),
      commitId: type('string'),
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
    type({
      action: type("'getHealthcheckResult'").describe('The id of the action'),
      data: type(CheckSchema).array(),
      result: type("'success' | 'error'").describe('Result of the request'),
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
    type({
      action: type("'getSystemInfo'").describe('The id of the action'),
      data: type({
        rudder: type({
          'build-time': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
          'full-version': 'string',
          'major-version': 'string',
        }),
      }).describe('Information about the service'),
      result: type("'success' | 'error'").describe('Result of the request'),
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
    type({
      action: type("'purgeSoftware'").describe('The id of the action'),
      data: type(type('string').describe('a success message.')).array(),
      result: type("'success' | 'error'").describe('Result of the request'),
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
    type({
      action: type("'regeneratePolicies'").describe('The id of the action'),
      data: type({ policies: "'Started'" }),
      result: type("'success' | 'error'").describe('Result of the request'),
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
    type({
      action: type("'reloadAll'").describe('The id of the action'),
      data: type({ groups: "'Started'", techniques: "'Started'" }),
      result: type("'success' | 'error'").describe('Result of the request'),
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
    type({
      action: type("'reloadGroups'").describe('The id of the action'),
      data: type({ groups: "'Started'" }),
      result: type("'success' | 'error'").describe('Result of the request'),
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
    type({
      action: type("'reloadTechniques'").describe('The id of the action'),
      data: type({ techniques: "'Started'" }),
      result: type("'success' | 'error'").describe('Result of the request'),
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
    type({
      action: type("'getStatus'").describe('The id of the action'),
      data: type({ 'global?': "'OK'" }).describe('Status of the service'),
      result: type("'success' | 'error'").describe('Result of the request'),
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
    type({
      action: type("'updatePolicies'").describe('The id of the action'),
      data: type({ policies: "'Started'" }),
      result: type("'success' | 'error'").describe('Result of the request'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
