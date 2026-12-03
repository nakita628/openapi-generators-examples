import { os } from '@orpc/server'
import * as z from 'zod'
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
  .output(z.object({ Server: ServerSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putServersEditServerId = os
  .route({
    method: 'PUT',
    path: '/servers/edit/{serverId}',
    tags: ['Servers'],
    summary: 'Edit server',
    successDescription: 'Server response',
  })
  .input(z.object({ serverId: z.union([ServerIdSchema, UUIDSchema]) }))
  .output(z.object({ Server: ServerSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postServersDeleteServerId = os
  .route({
    method: 'POST',
    path: '/servers/delete/{serverId}',
    tags: ['Servers'],
    summary: 'Delete server',
    successDescription: 'Delete server response',
  })
  .input(z.object({ serverId: z.union([ServerIdSchema, UUIDSchema]) }))
  .output(
    z.object({
      saved: z.boolean().exactOptional(),
      success: z.boolean().exactOptional(),
      name: z
        .string()
        .meta({ examples: ['Server deleted'] })
        .exactOptional(),
      message: z
        .string()
        .meta({ examples: ['Server deleted'] })
        .exactOptional(),
      url: z
        .string()
        .meta({ examples: ['/servers/delete/1'] })
        .exactOptional(),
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
    z.object({
      serverId: z.union([ServerIdSchema, UUIDSchema]),
      pullTechnique: z.enum(['full', 'incremental', 'pull_relevant_clusters']),
    }),
  )
  .output(
    z.object({
      saved: z.boolean().exactOptional(),
      success: z.boolean().exactOptional(),
      name: z
        .string()
        .meta({ examples: ['Pull queued for background execution. Job ID: 1'] })
        .exactOptional(),
      message: z
        .string()
        .meta({ examples: ['Pull queued for background execution. Job ID: 1'] })
        .exactOptional(),
      url: z
        .string()
        .meta({ examples: ['/servers/pull/1'] })
        .exactOptional(),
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
    z.object({
      serverId: z.union([ServerIdSchema, UUIDSchema]),
      pushTechnique: z.enum(['full', 'incremental']),
    }),
  )
  .output(
    z.object({
      saved: z.boolean().exactOptional(),
      success: z.boolean().exactOptional(),
      name: z
        .string()
        .meta({ examples: ['Push queued for background execution. Job ID: 1'] })
        .exactOptional(),
      message: z
        .string()
        .meta({ examples: ['Push queued for background execution. Job ID: 1'] })
        .exactOptional(),
      url: z
        .string()
        .meta({ examples: ['/servers/push/1'] })
        .exactOptional(),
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
    z.object({
      version: z
        .string()
        .meta({ examples: ['2.4.142'] })
        .exactOptional(),
      perm_sync: z.boolean().nullable().exactOptional(),
      perm_sighting: z.boolean().nullable().exactOptional(),
      perm_galaxy_editor: z.boolean().nullable().exactOptional(),
      request_encoding: z.array(z.enum(['gzip', 'br'])).exactOptional(),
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
  .output(
    z.object({
      version: z
        .string()
        .meta({ examples: ['2.4.142'] })
        .exactOptional(),
    }),
  )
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
    z.object({
      version: z
        .object({
          current: z
            .string()
            .meta({ examples: ['v2.4.142'] })
            .exactOptional(),
          newest: z
            .string()
            .meta({ examples: ['v2.4.142'] })
            .exactOptional(),
          upToDate: z
            .string()
            .meta({ examples: ['same'] })
            .exactOptional(),
        })
        .exactOptional(),
      phpSettings: z
        .object({
          max_execution_time: PhpServerSettingSchema.exactOptional(),
          memory_limit: PhpServerSettingSchema.exactOptional(),
          upload_max_filesize: PhpServerSettingSchema.exactOptional(),
          post_max_size: PhpServerSettingSchema.exactOptional(),
        })
        .exactOptional(),
      gpgStatus: z
        .string()
        .meta({ examples: ['FAIL: Failed to load GnuPG'] })
        .exactOptional(),
      proxyStatus: z
        .string()
        .meta({ examples: ['not configured (so not tested)'] })
        .exactOptional(),
      zmqStatus: z
        .int()
        .meta({ examples: [1] })
        .exactOptional(),
      stix: z
        .object({
          operational: z
            .int()
            .meta({ examples: [1] })
            .exactOptional(),
          stix: ServerPackageVersionSchema.exactOptional(),
          cybox: ServerPackageVersionSchema.exactOptional(),
          mixbox: ServerPackageVersionSchema.exactOptional(),
          maec: ServerPackageVersionSchema.exactOptional(),
          stix2: ServerPackageVersionSchema.exactOptional(),
          pymisp: ServerPackageVersionSchema.exactOptional(),
        })
        .exactOptional(),
      moduleStatus: z
        .object({
          Enrichment: z
            .int()
            .meta({ examples: [1] })
            .exactOptional(),
          Import: z
            .int()
            .meta({ examples: [1] })
            .exactOptional(),
          Export: z
            .int()
            .meta({ examples: [1] })
            .exactOptional(),
          Cortex: z
            .int()
            .meta({ examples: [1] })
            .exactOptional(),
        })
        .exactOptional(),
      writeableDirs: z
        .object({})
        .meta({
          examples: [
            {
              '/tmp': 0,
              '/var/www/MISP/app/tmp': 0,
              '/var/www/MISP/app/files': 0,
              '/var/www/MISP/app/files/scripts/tmp': 0,
            },
          ],
        })
        .exactOptional(),
      writeableFiles: z
        .object({})
        .meta({
          examples: [
            { '/var/www/MISP/app/Config/config.php': 0, '/var/www/MISP/.git/ORIG_HEAD': 2 },
          ],
        })
        .exactOptional(),
      readableFiles: z
        .object({})
        .meta({ examples: [{ '/var/www/MISP/app/files/scripts/stixtest.py': 0 }] })
        .exactOptional(),
      dbDiagnostics: z
        .object({})
        .meta({
          examples: [
            {
              admin_settings: {
                table: 'admin_settings',
                used: '0.03 MB',
                reclaimable: '0 MB',
                data_in_bytes: 16384,
                index_in_bytes: 16384,
                reclaimable_in_bytes: 0,
              },
            },
          ],
        })
        .exactOptional(),
      dbSchemaDiagnostics: z
        .object({
          dataSource: z
            .string()
            .meta({ examples: ['Database/Mysql'] })
            .exactOptional(),
          actual_db_version: z
            .string()
            .regex(/^\d+$/)
            .meta({ examples: ['68'] })
            .exactOptional(),
          checked_table_column: z
            .array(z.string().meta({ examples: ['column_name'] }))
            .exactOptional(),
          diagnostic: z.object({}).exactOptional(),
          diagnostic_index: z
            .union([
              z
                .object({})
                .meta({
                  examples: [
                    {
                      event_reports: {
                        event_id: {
                          message: 'Column `event_id` is indexed but should not',
                          sql: 'DROP INDEX `event_id` ON event_reports;',
                        },
                      },
                    },
                  ],
                }),
              z.array(z.object({})).meta({ examples: [[]] }),
            ])
            .exactOptional(),
          expected_db_version: z
            .string()
            .regex(/^\d+$/)
            .meta({ examples: ['70'] })
            .exactOptional(),
          error: z.string().exactOptional(),
          update_locked: z.boolean().exactOptional(),
          remaining_lock_time: z
            .number()
            .meta({ examples: [0] })
            .exactOptional(),
          update_fail_number_reached: z.boolean().exactOptional(),
          indexes: z
            .object({})
            .meta({ examples: [{ admin_settings: { id: true, setting: false } }] })
            .exactOptional(),
          columnPerTable: z
            .object({})
            .meta({ examples: [{ admin_settings: ['id', 'setting', 'value'] }] })
            .exactOptional(),
        })
        .exactOptional(),
      redisInfo: z
        .object({})
        .meta({
          examples: [
            {
              extensionVersion: '5.1.1',
              connection: true,
              redis_version: '5.0.7',
              redis_git_sha1: 0,
              redis_git_dirty: 0,
              redis_build_id: '636cde3b5c7a3923',
              redis_mode: 'standalone',
              os: 'Linux 5.8.0-50-generic x86_64',
              arch_bits: 64,
              multiplexing_api: 'epoll',
              atomicvar_api: 'atomic-builtin',
              gcc_version: '9.2.1',
              process_id: 1051,
              run_id: 'f894944d92c978df93a18821fb5ebe30dfd0b257',
              tcp_port: 6379,
              uptime_in_seconds: 327116,
              uptime_in_days: 3,
              hz: 10,
              configured_hz: 10,
              lru_clock: 10365184,
              executable: '/usr/bin/redis-server',
              config_file: '/etc/redis/redis.conf',
              connected_clients: 18,
              client_recent_max_input_buffer: 2,
              client_recent_max_output_buffer: 0,
              blocked_clients: 0,
              used_memory: 1309488,
              used_memory_human: '1.25M',
              used_memory_rss: 5541888,
              used_memory_rss_human: '5.29M',
              used_memory_peak: 1410464,
              used_memory_peak_human: '1.35M',
              used_memory_peak_perc: '92.84%',
              used_memory_overhead: 1200800,
              used_memory_startup: 796232,
              used_memory_dataset: 108688,
              used_memory_dataset_perc: '21.18%',
              allocator_allocated: 1480176,
              allocator_active: 1896448,
              allocator_resident: 5890048,
              total_system_memory: 33406590976,
              total_system_memory_human: '31.11G',
              used_memory_lua: 41984,
              used_memory_lua_human: '41.00K',
              used_memory_scripts: 0,
              used_memory_scripts_human: '0B',
              number_of_cached_scripts: 0,
              maxmemory: 0,
              maxmemory_human: '0B',
              maxmemory_policy: 'noeviction',
              allocator_frag_ratio: 1.28,
              allocator_frag_bytes: 416272,
              allocator_rss_ratio: 3.11,
              allocator_rss_bytes: 3993600,
              rss_overhead_ratio: 0.94,
              rss_overhead_bytes: -348160,
              mem_fragmentation_ratio: 4.24,
              mem_fragmentation_bytes: 4233432,
              mem_not_counted_for_evict: 0,
              mem_replication_backlog: 0,
              mem_clients_slaves: 0,
              mem_clients_normal: 402912,
              mem_aof_buffer: 0,
              mem_allocator: 'jemalloc-5.2.1',
              active_defrag_running: 0,
              lazyfree_pending_objects: 0,
              loading: 0,
              rdb_changes_since_last_save: 0,
              rdb_bgsave_in_progress: 0,
              rdb_last_save_time: 1620977919,
              rdb_last_bgsave_status: 'ok',
              rdb_last_bgsave_time_sec: 0,
              rdb_current_bgsave_time_sec: -1,
              rdb_last_cow_size: 446464,
              aof_enabled: 0,
              aof_rewrite_in_progress: 0,
              aof_rewrite_scheduled: 0,
              aof_last_rewrite_time_sec: -1,
              aof_current_rewrite_time_sec: -1,
              aof_last_bgrewrite_status: 'ok',
              aof_last_write_status: 'ok',
              aof_last_cow_size: 0,
              total_connections_received: 289,
              total_commands_processed: 252747,
              instantaneous_ops_per_sec: 7,
              total_net_input_bytes: 12111506,
              total_net_output_bytes: 1232466,
              instantaneous_input_kbps: 0.36,
              instantaneous_output_kbps: 0.03,
              rejected_connections: 0,
              sync_full: 0,
              sync_partial_ok: 0,
              sync_partial_err: 0,
              expired_keys: 17,
              expired_stale_perc: 0,
              expired_time_cap_reached_count: 0,
              evicted_keys: 0,
              keyspace_hits: 70,
              keyspace_misses: 62805,
              pubsub_channels: 0,
              pubsub_patterns: 0,
              latest_fork_usec: 168,
              migrate_cached_sockets: 0,
              slave_expires_tracked_keys: 0,
              active_defrag_hits: 0,
              active_defrag_misses: 0,
              active_defrag_key_hits: 0,
              active_defrag_key_misses: 0,
              role: 'master',
              connected_slaves: 0,
              master_replid: 'd5e7afcf4fd1a31e539a4eadd5caf2a7da6d121c',
              master_replid2: 0,
              master_repl_offset: 0,
              second_repl_offset: -1,
              repl_backlog_active: 0,
              repl_backlog_size: 1048576,
              repl_backlog_first_byte_offset: 0,
              repl_backlog_histlen: 0,
              used_cpu_sys: 195.014281,
              used_cpu_user: 217.352183,
              used_cpu_sys_children: 0.050885,
              used_cpu_user_children: 0.076436,
              cluster_enabled: 0,
              db0: 'keys=15,expires=0,avg_ttl=0',
              db13: 'keys=12,expires=4,avg_ttl=21265731140',
            },
          ],
        })
        .exactOptional(),
      finalSettings: z.array(MispSettingSchema).exactOptional(),
      extensions: z
        .object({
          cli: z
            .object({
              phpversion: z
                .string()
                .meta({ examples: ['7.4.3'] })
                .exactOptional(),
            })
            .exactOptional(),
          extensions: z
            .object({})
            .meta({
              examples: [
                {
                  json: {
                    web_version: '7.4.3',
                    web_version_outdated: false,
                    cli_version: '7.4.3',
                    cli_version_outdated: false,
                    required: true,
                    info: null,
                  },
                },
              ],
            })
            .exactOptional(),
        })
        .exactOptional(),
      workers: z
        .object({
          cache: WorkersStatusSchema.exactOptional(),
          default: WorkersStatusSchema.exactOptional(),
          email: WorkersStatusSchema.exactOptional(),
          prio: WorkersStatusSchema.exactOptional(),
          update: WorkersStatusSchema.exactOptional(),
          scheduler: WorkersStatusSchema.exactOptional(),
          proc_accessible: z.boolean().exactOptional(),
          controls: z.boolean().exactOptional(),
        })
        .exactOptional(),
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
    z.object({
      cache: WorkersStatusSchema.exactOptional(),
      default: WorkersStatusSchema.exactOptional(),
      email: WorkersStatusSchema.exactOptional(),
      prio: WorkersStatusSchema.exactOptional(),
      update: WorkersStatusSchema.exactOptional(),
      scheduler: WorkersStatusSchema.exactOptional(),
      proc_accessible: z.boolean().exactOptional(),
      controls: z.boolean().exactOptional(),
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
    z.object({ workerType: z.enum(['default', 'email', 'scheduler', 'cache', 'prio', 'update']) }),
  )
  .output(
    z.object({
      saved: z.boolean().exactOptional(),
      success: z.boolean().exactOptional(),
      name: z
        .string()
        .meta({ examples: ['Worker start signal sent'] })
        .exactOptional(),
      message: z
        .string()
        .meta({ examples: ['Worker start signal sent'] })
        .exactOptional(),
      url: z
        .string()
        .meta({ examples: ['/servers/startWorker/email'] })
        .exactOptional(),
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
  .input(z.object({ workerPid: z.string().regex(/^\d+$/) }))
  .output(
    z.object({
      saved: z.boolean().exactOptional(),
      success: z.boolean().exactOptional(),
      name: z
        .string()
        .meta({ examples: ['Worker stop signal sent'] })
        .exactOptional(),
      message: z
        .string()
        .meta({ examples: ['Worker stop signal sent'] })
        .exactOptional(),
      url: z
        .string()
        .meta({ examples: ['/servers/startWorker/1234'] })
        .exactOptional(),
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
    z.object({
      saved: z.boolean().exactOptional(),
      success: z.boolean().exactOptional(),
      name: z
        .string()
        .meta({ examples: ['Killing workers.'] })
        .exactOptional(),
      message: z
        .string()
        .meta({ examples: ['Killing workers.'] })
        .exactOptional(),
      url: z
        .string()
        .meta({ examples: ['/servers/killAllWorkers'] })
        .exactOptional(),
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
    z.object({
      saved: z.boolean().exactOptional(),
      success: z.boolean().exactOptional(),
      name: z
        .string()
        .meta({ examples: ['Restarting workers.'] })
        .exactOptional(),
      message: z
        .string()
        .meta({ examples: ['Restarting workers.'] })
        .exactOptional(),
      url: z
        .string()
        .meta({ examples: ['/servers/restartWorkers'] })
        .exactOptional(),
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
    z.object({
      saved: z.boolean().exactOptional(),
      success: z.boolean().exactOptional(),
      name: z
        .string()
        .meta({ examples: ['Restarting workers.'] })
        .exactOptional(),
      message: z
        .string()
        .meta({ examples: ['Restarting workers.'] })
        .exactOptional(),
      url: z
        .string()
        .meta({ examples: ['/servers/restartDeadWorkers'] })
        .exactOptional(),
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
  .output(
    z.object({
      results: z
        .array(
          z.union([
            UpdateServerResultItemSchema,
            z.string().meta({ examples: ['Update failed, you are not on branch'] }),
          ]),
        )
        .exactOptional(),
    }),
  )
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
    z.xor([
      z.object({
        Galaxy: z.object({}).nullable().exactOptional(),
        Noticelist: z.object({}).nullable().exactOptional(),
        Warninglist: z.object({}).nullable().exactOptional(),
        Taxonomy: z.object({}).nullable().exactOptional(),
        ObjectTemplate: z.object({}).nullable().exactOptional(),
        ObjectRelationship: z.object({}).nullable().exactOptional(),
      }),
      z.object({
        message: z
          .string()
          .meta({ examples: ['Server updateJSON job queued. Job ID: 181'] })
          .exactOptional(),
      }),
    ]),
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
    z.object({
      saved: z.boolean().exactOptional(),
      success: z.boolean().exactOptional(),
      name: z
        .string()
        .meta({ examples: ['Server caching job initiated.'] })
        .exactOptional(),
      message: z
        .string()
        .meta({ examples: ['Server caching job initiated.'] })
        .exactOptional(),
      url: z
        .string()
        .meta({ examples: ['/servers/cache'] })
        .exactOptional(),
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
    z.object({
      Server: z
        .object({
          url: z
            .string()
            .meta({ examples: ['https://misppriv.circl.lu'] })
            .exactOptional(),
          uuid: UUIDSchema.exactOptional(),
          authkey: AuthKeyRawSchema.exactOptional(),
          Organisation: z
            .object({
              name: OrganisationNameSchema.exactOptional(),
              uuid: UUIDSchema.exactOptional(),
            })
            .exactOptional(),
        })
        .exactOptional(),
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
  .output(z.object({ uuid: UUIDSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServersGetSettingSettingName = os
  .route({
    method: 'GET',
    path: '/servers/getSetting/{settingName}',
    tags: ['Servers'],
    summary: 'Get server setting by name',
    successDescription: 'Get setting response',
  })
  .input(z.object({ settingName: z.string().meta({ examples: ['MISP.background_jobs'] }) }))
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
    z.object({
      settingName: z.string().meta({ examples: ['MISP.background_jobs'] }),
      value: z.union([z.string(), z.boolean(), z.number(), z.object({})]).exactOptional(),
    }),
  )
  .output(
    z.object({
      saved: z.boolean().exactOptional(),
      success: z.boolean().exactOptional(),
      name: z
        .string()
        .meta({ examples: ['Field updated'] })
        .exactOptional(),
      message: z
        .string()
        .meta({ examples: ['Field updated'] })
        .exactOptional(),
      url: z
        .string()
        .meta({ examples: ['/servers/serverSettingsEdit'] })
        .exactOptional(),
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
    z.object({
      name: ServerNameSchema.exactOptional(),
      url: z
        .string()
        .meta({ examples: ['https://misppriv.circl.lu'] })
        .exactOptional(),
      uuid: UUIDSchema.exactOptional(),
      authkey: AuthKeyRawSchema.exactOptional(),
      Organisation: z.object({ name: OrganisationNameSchema.exactOptional() }).exactOptional(),
    }),
  )
  .output(z.object({ Server: ServerSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
