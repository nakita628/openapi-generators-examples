import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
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

const t = initTRPC.create()

export const serversRouter = t.router({
  postServersAdd: t.procedure
    .input(Schema.toStandardSchemaV1(ServerNoIdSchema))
    .output(Schema.toStandardSchemaV1(Schema.Struct({ Server: Schema.optionalKey(ServerSchema) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServersEditServerId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ serverId: Schema.Union([ServerIdSchema, UUIDSchema]), body: ServerSchema }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({ Server: Schema.optionalKey(ServerSchema) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServersDeleteServerId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ serverId: Schema.Union([ServerIdSchema, UUIDSchema]) }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          saved: Schema.optionalKey(Schema.Boolean),
          success: Schema.optionalKey(Schema.Boolean),
          name: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Server deleted'] }),
          ),
          message: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Server deleted'] }),
          ),
          url: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['/servers/delete/1'] }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServers: t.procedure.output(Schema.toStandardSchemaV1(ServerListSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getServersPullServerIdPullTechnique: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          serverId: Schema.Union([ServerIdSchema, UUIDSchema]),
          pullTechnique: Schema.Literals(['full', 'incremental', 'pull_relevant_clusters']),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          saved: Schema.optionalKey(Schema.Boolean),
          success: Schema.optionalKey(Schema.Boolean),
          name: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['Pull queued for background execution. Job ID: 1'],
            }),
          ),
          message: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['Pull queued for background execution. Job ID: 1'],
            }),
          ),
          url: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['/servers/pull/1'] }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServersPushServerIdPushTechnique: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          serverId: Schema.Union([ServerIdSchema, UUIDSchema]),
          pushTechnique: Schema.Literals(['full', 'incremental']),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          saved: Schema.optionalKey(Schema.Boolean),
          success: Schema.optionalKey(Schema.Boolean),
          name: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['Push queued for background execution. Job ID: 1'],
            }),
          ),
          message: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['Push queued for background execution. Job ID: 1'],
            }),
          ),
          url: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['/servers/push/1'] }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServersGetVersion: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          version: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['2.4.142'] })),
          perm_sync: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
          perm_sighting: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
          perm_galaxy_editor: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
          request_encoding: Schema.optionalKey(Schema.Array(Schema.Literals(['gzip', 'br']))),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServersGetPyMISPVersion: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          version: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['2.4.142'] })),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServersServerSettings: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          version: Schema.optionalKey(
            Schema.Struct({
              current: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['v2.4.142'] }),
              ),
              newest: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['v2.4.142'] }),
              ),
              upToDate: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['same'] }),
              ),
            }),
          ),
          phpSettings: Schema.optionalKey(
            Schema.Struct({
              max_execution_time: Schema.optionalKey(PhpServerSettingSchema),
              memory_limit: Schema.optionalKey(PhpServerSettingSchema),
              upload_max_filesize: Schema.optionalKey(PhpServerSettingSchema),
              post_max_size: Schema.optionalKey(PhpServerSettingSchema),
            }),
          ),
          gpgStatus: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['FAIL: Failed to load GnuPG'] }),
          ),
          proxyStatus: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['not configured (so not tested)'] }),
          ),
          zmqStatus: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
          ),
          stix: Schema.optionalKey(
            Schema.Struct({
              operational: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
              ),
              stix: Schema.optionalKey(ServerPackageVersionSchema),
              cybox: Schema.optionalKey(ServerPackageVersionSchema),
              mixbox: Schema.optionalKey(ServerPackageVersionSchema),
              maec: Schema.optionalKey(ServerPackageVersionSchema),
              stix2: Schema.optionalKey(ServerPackageVersionSchema),
              pymisp: Schema.optionalKey(ServerPackageVersionSchema),
            }),
          ),
          moduleStatus: Schema.optionalKey(
            Schema.Struct({
              Enrichment: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
              ),
              Import: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
              ),
              Export: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
              ),
              Cortex: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
              ),
            }),
          ),
          writeableDirs: Schema.optionalKey(
            Schema.Struct({}).annotate({
              jsonSchemaExamples: [
                {
                  '/tmp': 0,
                  '/var/www/MISP/app/tmp': 0,
                  '/var/www/MISP/app/files': 0,
                  '/var/www/MISP/app/files/scripts/tmp': 0,
                },
              ],
            }),
          ),
          writeableFiles: Schema.optionalKey(
            Schema.Struct({}).annotate({
              jsonSchemaExamples: [
                { '/var/www/MISP/app/Config/config.php': 0, '/var/www/MISP/.git/ORIG_HEAD': 2 },
              ],
            }),
          ),
          readableFiles: Schema.optionalKey(
            Schema.Struct({}).annotate({
              jsonSchemaExamples: [{ '/var/www/MISP/app/files/scripts/stixtest.py': 0 }],
            }),
          ),
          dbDiagnostics: Schema.optionalKey(
            Schema.Struct({}).annotate({
              jsonSchemaExamples: [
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
          dbSchemaDiagnostics: Schema.optionalKey(
            Schema.Struct({
              dataSource: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['Database/Mysql'] }),
              ),
              actual_db_version: Schema.optionalKey(
                Schema.String.check(Schema.isPattern(/^\d+$/)).annotate({
                  jsonSchemaExamples: ['68'],
                }),
              ),
              checked_table_column: Schema.optionalKey(
                Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['column_name'] })),
              ),
              diagnostic: Schema.optionalKey(Schema.Struct({})),
              diagnostic_index: Schema.optionalKey(
                Schema.Union([
                  Schema.Struct({}).annotate({
                    jsonSchemaExamples: [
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
                  Schema.Array(Schema.Struct({})).annotate({ jsonSchemaExamples: [[]] }),
                ]),
              ),
              expected_db_version: Schema.optionalKey(
                Schema.String.check(Schema.isPattern(/^\d+$/)).annotate({
                  jsonSchemaExamples: ['70'],
                }),
              ),
              error: Schema.optionalKey(Schema.String),
              update_locked: Schema.optionalKey(Schema.Boolean),
              remaining_lock_time: Schema.optionalKey(
                Schema.Number.annotate({ jsonSchemaExamples: [0] }),
              ),
              update_fail_number_reached: Schema.optionalKey(Schema.Boolean),
              indexes: Schema.optionalKey(
                Schema.Struct({}).annotate({
                  jsonSchemaExamples: [{ admin_settings: { id: true, setting: false } }],
                }),
              ),
              columnPerTable: Schema.optionalKey(
                Schema.Struct({}).annotate({
                  jsonSchemaExamples: [{ admin_settings: ['id', 'setting', 'value'] }],
                }),
              ),
            }),
          ),
          redisInfo: Schema.optionalKey(
            Schema.Struct({}).annotate({
              jsonSchemaExamples: [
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
          finalSettings: Schema.optionalKey(Schema.Array(MispSettingSchema)),
          extensions: Schema.optionalKey(
            Schema.Struct({
              cli: Schema.optionalKey(
                Schema.Struct({
                  phpversion: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['7.4.3'] }),
                  ),
                }),
              ),
              extensions: Schema.optionalKey(
                Schema.Struct({}).annotate({
                  jsonSchemaExamples: [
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
          workers: Schema.optionalKey(
            Schema.Struct({
              cache: Schema.optionalKey(WorkersStatusSchema),
              default: Schema.optionalKey(WorkersStatusSchema),
              email: Schema.optionalKey(WorkersStatusSchema),
              prio: Schema.optionalKey(WorkersStatusSchema),
              update: Schema.optionalKey(WorkersStatusSchema),
              scheduler: Schema.optionalKey(WorkersStatusSchema),
              proc_accessible: Schema.optionalKey(Schema.Boolean),
              controls: Schema.optionalKey(Schema.Boolean),
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServersGetWorkers: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cache: Schema.optionalKey(WorkersStatusSchema),
          default: Schema.optionalKey(WorkersStatusSchema),
          email: Schema.optionalKey(WorkersStatusSchema),
          prio: Schema.optionalKey(WorkersStatusSchema),
          update: Schema.optionalKey(WorkersStatusSchema),
          scheduler: Schema.optionalKey(WorkersStatusSchema),
          proc_accessible: Schema.optionalKey(Schema.Boolean),
          controls: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServersStartWorkerWorkerType: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workerType: Schema.Literals(['default', 'email', 'scheduler', 'cache', 'prio', 'update']),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          saved: Schema.optionalKey(Schema.Boolean),
          success: Schema.optionalKey(Schema.Boolean),
          name: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Worker start signal sent'] }),
          ),
          message: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Worker start signal sent'] }),
          ),
          url: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['/servers/startWorker/email'] }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServersStopWorkerWorkerPid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ workerPid: Schema.String.check(Schema.isPattern(/^\d+$/)) }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          saved: Schema.optionalKey(Schema.Boolean),
          success: Schema.optionalKey(Schema.Boolean),
          name: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Worker stop signal sent'] }),
          ),
          message: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Worker stop signal sent'] }),
          ),
          url: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['/servers/startWorker/1234'] }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServersKillAllWorkers: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          saved: Schema.optionalKey(Schema.Boolean),
          success: Schema.optionalKey(Schema.Boolean),
          name: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Killing workers.'] }),
          ),
          message: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Killing workers.'] }),
          ),
          url: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['/servers/killAllWorkers'] }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServersRestartWorkers: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          saved: Schema.optionalKey(Schema.Boolean),
          success: Schema.optionalKey(Schema.Boolean),
          name: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Restarting workers.'] }),
          ),
          message: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Restarting workers.'] }),
          ),
          url: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['/servers/restartWorkers'] }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServersRestartDeadWorkers: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          saved: Schema.optionalKey(Schema.Boolean),
          success: Schema.optionalKey(Schema.Boolean),
          name: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Restarting workers.'] }),
          ),
          message: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Restarting workers.'] }),
          ),
          url: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['/servers/restartDeadWorkers'] }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServersUpdate: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          results: Schema.optionalKey(
            Schema.Array(
              Schema.Union([
                UpdateServerResultItemSchema,
                Schema.String.annotate({
                  jsonSchemaExamples: ['Update failed, you are not on branch'],
                }),
              ]),
            ),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServersUpdateJSON: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([
          Schema.Struct({
            Galaxy: Schema.optionalKey(Schema.NullOr(Schema.Struct({}))),
            Noticelist: Schema.optionalKey(Schema.NullOr(Schema.Struct({}))),
            Warninglist: Schema.optionalKey(Schema.NullOr(Schema.Struct({}))),
            Taxonomy: Schema.optionalKey(Schema.NullOr(Schema.Struct({}))),
            ObjectTemplate: Schema.optionalKey(Schema.NullOr(Schema.Struct({}))),
            ObjectRelationship: Schema.optionalKey(Schema.NullOr(Schema.Struct({}))),
          }),
          Schema.Struct({
            message: Schema.optionalKey(
              Schema.String.annotate({
                jsonSchemaExamples: ['Server updateJSON job queued. Job ID: 181'],
              }),
            ),
          }),
        ]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServersCache: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          saved: Schema.optionalKey(Schema.Boolean),
          success: Schema.optionalKey(Schema.Boolean),
          name: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Server caching job initiated.'] }),
          ),
          message: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Server caching job initiated.'] }),
          ),
          url: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['/servers/cache'] }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServersCreateSync: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Server: Schema.optionalKey(
            Schema.Struct({
              url: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['https://misppriv.circl.lu'] }),
              ),
              uuid: Schema.optionalKey(UUIDSchema),
              authkey: Schema.optionalKey(AuthKeyRawSchema),
              Organisation: Schema.optionalKey(
                Schema.Struct({
                  name: Schema.optionalKey(OrganisationNameSchema),
                  uuid: Schema.optionalKey(UUIDSchema),
                }),
              ),
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServersGetInstanceUUID: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Struct({ uuid: Schema.optionalKey(UUIDSchema) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServersGetSettingSettingName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          settingName: Schema.String.annotate({ jsonSchemaExamples: ['MISP.background_jobs'] }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MispSettingSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServersServerSettingsEditSettingName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          settingName: Schema.String.annotate({ jsonSchemaExamples: ['MISP.background_jobs'] }),
          value: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Boolean, Schema.Number, Schema.Struct({})]),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          saved: Schema.optionalKey(Schema.Boolean),
          success: Schema.optionalKey(Schema.Boolean),
          name: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Field updated'] }),
          ),
          message: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Field updated'] }),
          ),
          url: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['/servers/serverSettingsEdit'] }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServersImport: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.optionalKey(ServerNameSchema),
          url: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['https://misppriv.circl.lu'] }),
          ),
          uuid: Schema.optionalKey(UUIDSchema),
          authkey: Schema.optionalKey(AuthKeyRawSchema),
          Organisation: Schema.optionalKey(
            Schema.Struct({ name: Schema.optionalKey(OrganisationNameSchema) }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({ Server: Schema.optionalKey(ServerSchema) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
