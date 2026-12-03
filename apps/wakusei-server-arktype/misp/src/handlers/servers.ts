import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  AuthKeyRawSchema,
  MispSettingSchema,
  OrganisationNameSchema,
  PhpServerSettingSchema,
  ServerIdSchema,
  ServerListSchema,
  ServerNameSchema,
  ServerNoIdSchema,
  ServerPackageVersionSchema,
  ServerSchema,
  UUIDSchema,
  UpdateServerResultItemSchema,
  WorkersStatusSchema,
} from '../components'

export const postServersAdd = os
  .route({
    method: 'POST',
    path: '/servers/add',
    tags: ['Servers'],
    summary: 'Add server',
    successDescription: 'Server response',
  })
  .input(ServerNoIdSchema)
  .output(type({ 'Server?': ServerSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putServersEditServerId = os
  .route({
    method: 'PUT',
    path: '/servers/edit/{serverId}',
    tags: ['Servers'],
    summary: 'Edit server',
    successDescription: 'Server response',
  })
  .input(type({ serverId: type(ServerIdSchema).or(UUIDSchema) }))
  .output(type({ 'Server?': ServerSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postServersDeleteServerId = os
  .route({
    method: 'POST',
    path: '/servers/delete/{serverId}',
    tags: ['Servers'],
    summary: 'Delete server',
    successDescription: 'Delete server response',
  })
  .input(type({ serverId: type(ServerIdSchema).or(UUIDSchema) }))
  .output(
    type({
      'saved?': 'boolean',
      'success?': 'boolean',
      'name?': 'string',
      'message?': 'string',
      'url?': 'string',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServers = os
  .route({
    method: 'GET',
    path: '/servers',
    tags: ['Servers'],
    summary: 'Get servers',
    successDescription: 'Server list response',
  })
  .output(ServerListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServersPullServerIdPullTechnique = os
  .route({
    method: 'GET',
    path: '/servers/pull/{serverId}/{pullTechnique}',
    tags: ['Servers'],
    summary: 'Pull server',
    successDescription: 'Pull server response',
  })
  .input(
    type({
      serverId: type(ServerIdSchema).or(UUIDSchema),
      pullTechnique: type("'full' | 'incremental' | 'pull_relevant_clusters'"),
    }),
  )
  .output(
    type({
      'saved?': 'boolean',
      'success?': 'boolean',
      'name?': 'string',
      'message?': 'string',
      'url?': 'string',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServersPushServerIdPushTechnique = os
  .route({
    method: 'GET',
    path: '/servers/push/{serverId}/{pushTechnique}',
    tags: ['Servers'],
    summary: 'Push server',
    successDescription: 'Push server response',
  })
  .input(
    type({
      serverId: type(ServerIdSchema).or(UUIDSchema),
      pushTechnique: type("'full' | 'incremental'"),
    }),
  )
  .output(
    type({
      'saved?': 'boolean',
      'success?': 'boolean',
      'name?': 'string',
      'message?': 'string',
      'url?': 'string',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServersGetVersion = os
  .route({
    method: 'GET',
    path: '/servers/getVersion',
    tags: ['Servers'],
    summary: 'Get current instance version',
    successDescription: 'Server version',
  })
  .output(
    type({
      'version?': 'string',
      'perm_sync?': 'boolean | null',
      'perm_sighting?': 'boolean | null',
      'perm_galaxy_editor?': 'boolean | null',
      'request_encoding?': type("'gzip' | 'br'").array(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServersGetPyMISPVersion = os
  .route({
    method: 'GET',
    path: '/servers/getPyMISPVersion',
    tags: ['Servers'],
    summary: 'Get current instance PyMISP version',
    successDescription: 'Server PyMISP version',
  })
  .output(type({ 'version?': 'string' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServersServerSettings = os
  .route({
    method: 'GET',
    path: '/servers/serverSettings',
    tags: ['Servers'],
    summary: 'Get current instance settings and diagnostics',
    successDescription: 'Server settings and diagnostics',
  })
  .output(
    type({
      'version?': type({ 'current?': 'string', 'newest?': 'string', 'upToDate?': 'string' }),
      'phpSettings?': type({
        'max_execution_time?': PhpServerSettingSchema,
        'memory_limit?': PhpServerSettingSchema,
        'upload_max_filesize?': PhpServerSettingSchema,
        'post_max_size?': PhpServerSettingSchema,
      }),
      'gpgStatus?': 'string',
      'proxyStatus?': 'string',
      'zmqStatus?': 'number.integer',
      'stix?': type({
        'operational?': 'number.integer',
        'stix?': ServerPackageVersionSchema,
        'cybox?': ServerPackageVersionSchema,
        'mixbox?': ServerPackageVersionSchema,
        'maec?': ServerPackageVersionSchema,
        'stix2?': ServerPackageVersionSchema,
        'pymisp?': ServerPackageVersionSchema,
      }),
      'moduleStatus?': type({
        'Enrichment?': 'number.integer',
        'Import?': 'number.integer',
        'Export?': 'number.integer',
        'Cortex?': 'number.integer',
      }),
      'writeableDirs?': type({}),
      'writeableFiles?': type({}),
      'readableFiles?': type({}),
      'dbDiagnostics?': type({}),
      'dbSchemaDiagnostics?': type({
        'dataSource?': 'string',
        'actual_db_version?': type('string').and(/^\d+$/),
        'checked_table_column?': 'string[]',
        'diagnostic?': type({}),
        'diagnostic_index?': type(type({})).or(type(type({})).array()),
        'expected_db_version?': type('string').and(/^\d+$/),
        'error?': 'string',
        'update_locked?': 'boolean',
        'remaining_lock_time?': 'number',
        'update_fail_number_reached?': 'boolean',
        'indexes?': type({}),
        'columnPerTable?': type({}),
      }),
      'redisInfo?': type({}),
      'finalSettings?': type(MispSettingSchema).array(),
      'extensions?': type({ 'cli?': type({ 'phpversion?': 'string' }), 'extensions?': type({}) }),
      'workers?': type({
        'cache?': WorkersStatusSchema,
        'default?': WorkersStatusSchema,
        'email?': WorkersStatusSchema,
        'prio?': WorkersStatusSchema,
        'update?': WorkersStatusSchema,
        'scheduler?': WorkersStatusSchema,
        'proc_accessible?': 'boolean',
        'controls?': 'boolean',
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServersGetWorkers = os
  .route({
    method: 'GET',
    path: '/servers/getWorkers',
    tags: ['Servers'],
    summary: 'Get workers',
    successDescription: 'Stop worker response',
  })
  .output(
    type({
      'cache?': WorkersStatusSchema,
      'default?': WorkersStatusSchema,
      'email?': WorkersStatusSchema,
      'prio?': WorkersStatusSchema,
      'update?': WorkersStatusSchema,
      'scheduler?': WorkersStatusSchema,
      'proc_accessible?': 'boolean',
      'controls?': 'boolean',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postServersStartWorkerWorkerType = os
  .route({
    method: 'POST',
    path: '/servers/startWorker/{workerType}',
    tags: ['Servers'],
    summary: 'Start worker',
    successDescription: 'Start worker response',
  })
  .input(
    type({ workerType: type("'default' | 'email' | 'scheduler' | 'cache' | 'prio' | 'update'") }),
  )
  .output(
    type({
      'saved?': 'boolean',
      'success?': 'boolean',
      'name?': 'string',
      'message?': 'string',
      'url?': 'string',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postServersStopWorkerWorkerPid = os
  .route({
    method: 'POST',
    path: '/servers/stopWorker/{workerPid}',
    tags: ['Servers'],
    summary: 'Stop worker',
    successDescription: 'Stop worker response',
  })
  .input(type({ workerPid: type('string').and(/^\d+$/) }))
  .output(
    type({
      'saved?': 'boolean',
      'success?': 'boolean',
      'name?': 'string',
      'message?': 'string',
      'url?': 'string',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postServersKillAllWorkers = os
  .route({
    method: 'POST',
    path: '/servers/killAllWorkers',
    tags: ['Servers'],
    summary: 'Kill all workers',
    successDescription: 'Kill all workers response',
  })
  .output(
    type({
      'saved?': 'boolean',
      'success?': 'boolean',
      'name?': 'string',
      'message?': 'string',
      'url?': 'string',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postServersRestartWorkers = os
  .route({
    method: 'POST',
    path: '/servers/restartWorkers',
    tags: ['Servers'],
    summary: 'Restart workers',
    successDescription: 'Restart workers response',
  })
  .output(
    type({
      'saved?': 'boolean',
      'success?': 'boolean',
      'name?': 'string',
      'message?': 'string',
      'url?': 'string',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postServersRestartDeadWorkers = os
  .route({
    method: 'POST',
    path: '/servers/restartDeadWorkers',
    tags: ['Servers'],
    summary: 'Restart dead workers',
    successDescription: 'Restart dead workers response',
  })
  .output(
    type({
      'saved?': 'boolean',
      'success?': 'boolean',
      'name?': 'string',
      'message?': 'string',
      'url?': 'string',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postServersUpdate = os
  .route({
    method: 'POST',
    path: '/servers/update',
    tags: ['Servers'],
    summary: 'Update server',
    successDescription: 'Update server response',
  })
  .output(type({ 'results?': type(type(UpdateServerResultItemSchema).or('string')).array() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postServersUpdateJSON = os
  .route({
    method: 'POST',
    path: '/servers/updateJSON',
    tags: ['Servers'],
    summary:
      'Update server JSON libraries (galaxies, taxonomies, object templates, object relationships, noticelists, warninglists). For async updates, use the /servers/updateJSON/async:1 endpoint instead.',
    successDescription:
      'Update server JSON libraries response. Synchronous updates return the result for each updated library (a value of null indicates the library was up to date and not changed). Asynchronous updates (/servers/updateJSON/async:1) return the queued job information instead.',
  })
  .output(
    type(
      type({
        'Galaxy?': type(type({})).or('null'),
        'Noticelist?': type(type({})).or('null'),
        'Warninglist?': type(type({})).or('null'),
        'Taxonomy?': type(type({})).or('null'),
        'ObjectTemplate?': type(type({})).or('null'),
        'ObjectRelationship?': type(type({})).or('null'),
      }),
    ).or(type({ 'message?': 'string' })),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postServersCache = os
  .route({
    method: 'POST',
    path: '/servers/cache',
    tags: ['Servers'],
    summary: 'Cache server',
    successDescription: 'Cache server response',
  })
  .output(
    type({
      'saved?': 'boolean',
      'success?': 'boolean',
      'name?': 'string',
      'message?': 'string',
      'url?': 'string',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postServersCreateSync = os
  .route({
    method: 'POST',
    path: '/servers/createSync',
    tags: ['Servers'],
    summary: 'Create sync',
    successDescription: 'Create server sync',
  })
  .output(
    type({
      'Server?': type({
        'url?': 'string',
        'uuid?': UUIDSchema,
        'authkey?': AuthKeyRawSchema,
        'Organisation?': type({ 'name?': OrganisationNameSchema, 'uuid?': UUIDSchema }),
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServersGetInstanceUUID = os
  .route({
    method: 'GET',
    path: '/servers/getInstanceUUID',
    tags: ['Servers'],
    summary: 'Get instance UUID',
    successDescription: 'Get instance UUID response',
  })
  .output(type({ 'uuid?': UUIDSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServersGetSettingSettingName = os
  .route({
    method: 'GET',
    path: '/servers/getSetting/{settingName}',
    tags: ['Servers'],
    summary: 'Get server setting by name',
    successDescription: 'Get setting response',
  })
  .input(type({ settingName: type('string') }))
  .output(MispSettingSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postServersServerSettingsEditSettingName = os
  .route({
    method: 'POST',
    path: '/servers/serverSettingsEdit/{settingName}',
    tags: ['Servers'],
    summary: 'Edit server setting',
    successDescription: 'Edit setting response',
  })
  .input(
    type({
      settingName: type('string'),
      'value?': type(type(type('string').or('boolean')).or('number')).or(type({})),
    }),
  )
  .output(
    type({
      'saved?': 'boolean',
      'success?': 'boolean',
      'name?': 'string',
      'message?': 'string',
      'url?': 'string',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postServersImport = os
  .route({
    method: 'POST',
    path: '/servers/import',
    tags: ['Servers'],
    summary: 'Import server',
    successDescription: 'Server response',
  })
  .input(
    type({
      'name?': ServerNameSchema,
      'url?': 'string',
      'uuid?': UUIDSchema,
      'authkey?': AuthKeyRawSchema,
      'Organisation?': type({ 'name?': OrganisationNameSchema }),
    }),
  )
  .output(type({ 'Server?': ServerSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
