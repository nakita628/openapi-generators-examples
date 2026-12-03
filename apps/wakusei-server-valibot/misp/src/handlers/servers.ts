import { os } from '@orpc/server'
import * as v from 'valibot'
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
  .output(v.partial(v.object({ Server: ServerSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putServersEditServerId = os
  .route({
    method: 'PUT',
    path: '/servers/edit/{serverId}',
    tags: ['Servers'],
    summary: 'Edit server',
    successDescription: 'Server response',
  })
  .input(v.object({ serverId: v.union([ServerIdSchema, UUIDSchema]) }))
  .output(v.partial(v.object({ Server: ServerSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postServersDeleteServerId = os
  .route({
    method: 'POST',
    path: '/servers/delete/{serverId}',
    tags: ['Servers'],
    summary: 'Delete server',
    successDescription: 'Delete server response',
  })
  .input(v.object({ serverId: v.union([ServerIdSchema, UUIDSchema]) }))
  .output(
    v.partial(
      v.object({
        saved: v.boolean(),
        success: v.boolean(),
        name: v.pipe(v.string(), v.metadata({ examples: ['Server deleted'] })),
        message: v.pipe(v.string(), v.metadata({ examples: ['Server deleted'] })),
        url: v.pipe(v.string(), v.metadata({ examples: ['/servers/delete/1'] })),
      }),
    ),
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
    v.object({
      serverId: v.union([ServerIdSchema, UUIDSchema]),
      pullTechnique: v.picklist(['full', 'incremental', 'pull_relevant_clusters']),
    }),
  )
  .output(
    v.partial(
      v.object({
        saved: v.boolean(),
        success: v.boolean(),
        name: v.pipe(
          v.string(),
          v.metadata({ examples: ['Pull queued for background execution. Job ID: 1'] }),
        ),
        message: v.pipe(
          v.string(),
          v.metadata({ examples: ['Pull queued for background execution. Job ID: 1'] }),
        ),
        url: v.pipe(v.string(), v.metadata({ examples: ['/servers/pull/1'] })),
      }),
    ),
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
    v.object({
      serverId: v.union([ServerIdSchema, UUIDSchema]),
      pushTechnique: v.picklist(['full', 'incremental']),
    }),
  )
  .output(
    v.partial(
      v.object({
        saved: v.boolean(),
        success: v.boolean(),
        name: v.pipe(
          v.string(),
          v.metadata({ examples: ['Push queued for background execution. Job ID: 1'] }),
        ),
        message: v.pipe(
          v.string(),
          v.metadata({ examples: ['Push queued for background execution. Job ID: 1'] }),
        ),
        url: v.pipe(v.string(), v.metadata({ examples: ['/servers/push/1'] })),
      }),
    ),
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
    v.partial(
      v.object({
        version: v.pipe(v.string(), v.metadata({ examples: ['2.4.142'] })),
        perm_sync: v.nullable(v.boolean()),
        perm_sighting: v.nullable(v.boolean()),
        perm_galaxy_editor: v.nullable(v.boolean()),
        request_encoding: v.array(v.picklist(['gzip', 'br'])),
      }),
    ),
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
    v.partial(v.object({ version: v.pipe(v.string(), v.metadata({ examples: ['2.4.142'] })) })),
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
    v.partial(
      v.object({
        version: v.partial(
          v.object({
            current: v.pipe(v.string(), v.metadata({ examples: ['v2.4.142'] })),
            newest: v.pipe(v.string(), v.metadata({ examples: ['v2.4.142'] })),
            upToDate: v.pipe(v.string(), v.metadata({ examples: ['same'] })),
          }),
        ),
        phpSettings: v.partial(
          v.object({
            max_execution_time: PhpServerSettingSchema,
            memory_limit: PhpServerSettingSchema,
            upload_max_filesize: PhpServerSettingSchema,
            post_max_size: PhpServerSettingSchema,
          }),
        ),
        gpgStatus: v.pipe(v.string(), v.metadata({ examples: ['FAIL: Failed to load GnuPG'] })),
        proxyStatus: v.pipe(
          v.string(),
          v.metadata({ examples: ['not configured (so not tested)'] }),
        ),
        zmqStatus: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
        stix: v.partial(
          v.object({
            operational: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
            stix: ServerPackageVersionSchema,
            cybox: ServerPackageVersionSchema,
            mixbox: ServerPackageVersionSchema,
            maec: ServerPackageVersionSchema,
            stix2: ServerPackageVersionSchema,
            pymisp: ServerPackageVersionSchema,
          }),
        ),
        moduleStatus: v.partial(
          v.object({
            Enrichment: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
            Import: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
            Export: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
            Cortex: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
          }),
        ),
        writeableDirs: v.pipe(
          v.object({}),
          v.metadata({
            examples: [
              {
                '/tmp': 0,
                '/var/www/MISP/app/tmp': 0,
                '/var/www/MISP/app/files': 0,
                '/var/www/MISP/app/files/scripts/tmp': 0,
              },
            ],
          }),
        ),
        writeableFiles: v.pipe(
          v.object({}),
          v.metadata({
            examples: [
              { '/var/www/MISP/app/Config/config.php': 0, '/var/www/MISP/.git/ORIG_HEAD': 2 },
            ],
          }),
        ),
        readableFiles: v.pipe(
          v.object({}),
          v.metadata({ examples: [{ '/var/www/MISP/app/files/scripts/stixtest.py': 0 }] }),
        ),
        dbDiagnostics: v.pipe(
          v.object({}),
          v.metadata({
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
          }),
        ),
        dbSchemaDiagnostics: v.partial(
          v.object({
            dataSource: v.pipe(v.string(), v.metadata({ examples: ['Database/Mysql'] })),
            actual_db_version: v.pipe(
              v.pipe(v.string(), v.regex(/^\d+$/)),
              v.metadata({ examples: ['68'] }),
            ),
            checked_table_column: v.array(
              v.pipe(v.string(), v.metadata({ examples: ['column_name'] })),
            ),
            diagnostic: v.object({}),
            diagnostic_index: v.union([
              v.pipe(
                v.object({}),
                v.metadata({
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
              ),
              v.pipe(v.array(v.object({})), v.metadata({ examples: [[]] })),
            ]),
            expected_db_version: v.pipe(
              v.pipe(v.string(), v.regex(/^\d+$/)),
              v.metadata({ examples: ['70'] }),
            ),
            error: v.string(),
            update_locked: v.boolean(),
            remaining_lock_time: v.pipe(v.number(), v.metadata({ examples: [0] })),
            update_fail_number_reached: v.boolean(),
            indexes: v.pipe(
              v.object({}),
              v.metadata({ examples: [{ admin_settings: { id: true, setting: false } }] }),
            ),
            columnPerTable: v.pipe(
              v.object({}),
              v.metadata({ examples: [{ admin_settings: ['id', 'setting', 'value'] }] }),
            ),
          }),
        ),
        redisInfo: v.pipe(
          v.object({}),
          v.metadata({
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
          }),
        ),
        finalSettings: v.array(MispSettingSchema),
        extensions: v.partial(
          v.object({
            cli: v.partial(
              v.object({ phpversion: v.pipe(v.string(), v.metadata({ examples: ['7.4.3'] })) }),
            ),
            extensions: v.pipe(
              v.object({}),
              v.metadata({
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
              }),
            ),
          }),
        ),
        workers: v.partial(
          v.object({
            cache: WorkersStatusSchema,
            default: WorkersStatusSchema,
            email: WorkersStatusSchema,
            prio: WorkersStatusSchema,
            update: WorkersStatusSchema,
            scheduler: WorkersStatusSchema,
            proc_accessible: v.boolean(),
            controls: v.boolean(),
          }),
        ),
      }),
    ),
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
    v.partial(
      v.object({
        cache: WorkersStatusSchema,
        default: WorkersStatusSchema,
        email: WorkersStatusSchema,
        prio: WorkersStatusSchema,
        update: WorkersStatusSchema,
        scheduler: WorkersStatusSchema,
        proc_accessible: v.boolean(),
        controls: v.boolean(),
      }),
    ),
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
    v.object({
      workerType: v.picklist(['default', 'email', 'scheduler', 'cache', 'prio', 'update']),
    }),
  )
  .output(
    v.partial(
      v.object({
        saved: v.boolean(),
        success: v.boolean(),
        name: v.pipe(v.string(), v.metadata({ examples: ['Worker start signal sent'] })),
        message: v.pipe(v.string(), v.metadata({ examples: ['Worker start signal sent'] })),
        url: v.pipe(v.string(), v.metadata({ examples: ['/servers/startWorker/email'] })),
      }),
    ),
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
  .input(v.object({ workerPid: v.pipe(v.string(), v.regex(/^\d+$/)) }))
  .output(
    v.partial(
      v.object({
        saved: v.boolean(),
        success: v.boolean(),
        name: v.pipe(v.string(), v.metadata({ examples: ['Worker stop signal sent'] })),
        message: v.pipe(v.string(), v.metadata({ examples: ['Worker stop signal sent'] })),
        url: v.pipe(v.string(), v.metadata({ examples: ['/servers/startWorker/1234'] })),
      }),
    ),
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
    v.partial(
      v.object({
        saved: v.boolean(),
        success: v.boolean(),
        name: v.pipe(v.string(), v.metadata({ examples: ['Killing workers.'] })),
        message: v.pipe(v.string(), v.metadata({ examples: ['Killing workers.'] })),
        url: v.pipe(v.string(), v.metadata({ examples: ['/servers/killAllWorkers'] })),
      }),
    ),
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
    v.partial(
      v.object({
        saved: v.boolean(),
        success: v.boolean(),
        name: v.pipe(v.string(), v.metadata({ examples: ['Restarting workers.'] })),
        message: v.pipe(v.string(), v.metadata({ examples: ['Restarting workers.'] })),
        url: v.pipe(v.string(), v.metadata({ examples: ['/servers/restartWorkers'] })),
      }),
    ),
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
    v.partial(
      v.object({
        saved: v.boolean(),
        success: v.boolean(),
        name: v.pipe(v.string(), v.metadata({ examples: ['Restarting workers.'] })),
        message: v.pipe(v.string(), v.metadata({ examples: ['Restarting workers.'] })),
        url: v.pipe(v.string(), v.metadata({ examples: ['/servers/restartDeadWorkers'] })),
      }),
    ),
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
    v.partial(
      v.object({
        results: v.array(
          v.union([
            UpdateServerResultItemSchema,
            v.pipe(v.string(), v.metadata({ examples: ['Update failed, you are not on branch'] })),
          ]),
        ),
      }),
    ),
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
    v.union([
      v.partial(
        v.object({
          Galaxy: v.nullable(v.object({})),
          Noticelist: v.nullable(v.object({})),
          Warninglist: v.nullable(v.object({})),
          Taxonomy: v.nullable(v.object({})),
          ObjectTemplate: v.nullable(v.object({})),
          ObjectRelationship: v.nullable(v.object({})),
        }),
      ),
      v.partial(
        v.object({
          message: v.pipe(
            v.string(),
            v.metadata({ examples: ['Server updateJSON job queued. Job ID: 181'] }),
          ),
        }),
      ),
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
    v.partial(
      v.object({
        saved: v.boolean(),
        success: v.boolean(),
        name: v.pipe(v.string(), v.metadata({ examples: ['Server caching job initiated.'] })),
        message: v.pipe(v.string(), v.metadata({ examples: ['Server caching job initiated.'] })),
        url: v.pipe(v.string(), v.metadata({ examples: ['/servers/cache'] })),
      }),
    ),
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
    v.partial(
      v.object({
        Server: v.partial(
          v.object({
            url: v.pipe(v.string(), v.metadata({ examples: ['https://misppriv.circl.lu'] })),
            uuid: UUIDSchema,
            authkey: AuthKeyRawSchema,
            Organisation: v.partial(v.object({ name: OrganisationNameSchema, uuid: UUIDSchema })),
          }),
        ),
      }),
    ),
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
  .output(v.partial(v.object({ uuid: UUIDSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServersGetSettingSettingName = os
  .route({
    method: 'GET',
    path: '/servers/getSetting/{settingName}',
    tags: ['Servers'],
    summary: 'Get server setting by name',
    successDescription: 'Get setting response',
  })
  .input(
    v.object({
      settingName: v.pipe(v.string(), v.metadata({ examples: ['MISP.background_jobs'] })),
    }),
  )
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
    v.object({
      settingName: v.pipe(v.string(), v.metadata({ examples: ['MISP.background_jobs'] })),
      value: v.optional(v.union([v.string(), v.boolean(), v.number(), v.object({})])),
    }),
  )
  .output(
    v.partial(
      v.object({
        saved: v.boolean(),
        success: v.boolean(),
        name: v.pipe(v.string(), v.metadata({ examples: ['Field updated'] })),
        message: v.pipe(v.string(), v.metadata({ examples: ['Field updated'] })),
        url: v.pipe(v.string(), v.metadata({ examples: ['/servers/serverSettingsEdit'] })),
      }),
    ),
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
    v.partial(
      v.object({
        name: ServerNameSchema,
        url: v.pipe(v.string(), v.metadata({ examples: ['https://misppriv.circl.lu'] })),
        uuid: UUIDSchema,
        authkey: AuthKeyRawSchema,
        Organisation: v.partial(v.object({ name: OrganisationNameSchema })),
      }),
    ),
  )
  .output(v.partial(v.object({ Server: ServerSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
