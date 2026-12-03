import { type } from 'arktype'

export const OrganizationSchema = type({ 'name?': 'string', 'slug?': 'string' })

export type OrganizationSchema = typeof OrganizationSchema.infer

export const AppSchema = type({
  'id?': 'string',
  'name?': 'string',
  'organization?': OrganizationSchema,
  'status?': 'string',
})

export type AppSchema = typeof AppSchema.infer

export const CheckStatusSchema = type({
  'name?': 'string',
  'output?': 'string',
  'status?': 'string',
  'updated_at?': 'string',
})

export type CheckStatusSchema = typeof CheckStatusSchema.infer

export const CreateAppRequestSchema = type({
  'app_name?': 'string',
  'app_role_id?': 'string',
  'network?': 'string',
  'org_slug?': 'string',
})

export type CreateAppRequestSchema = typeof CreateAppRequestSchema.infer

export const CreateLeaseRequestSchema = type({ 'description?': 'string', 'ttl?': 'number.integer' })

export type CreateLeaseRequestSchema = typeof CreateLeaseRequestSchema.infer

export const ApiMachineHTTPHeaderSchema = type({
  'name?': type('string').describe('The header name'),
  'values?': type('string[]').describe('The header value'),
}).describe(
  'For http checks, an array of objects with string field Name and array of strings field Values. The key/value pairs specify header and header values that will get passed with the check call.',
)

export type ApiMachineHTTPHeaderSchema = typeof ApiMachineHTTPHeaderSchema.infer

export const ApiMachineCheckSchema = type({
  'grace_period?': type('string').describe(
    'The time to wait after a VM starts before checking its health',
  ),
  'headers?': type(ApiMachineHTTPHeaderSchema).array(),
  'interval?': type('string').describe('The time between connectivity checks'),
  'method?': type('string').describe(
    'For http checks, the HTTP method to use to when making the request',
  ),
  'path?': type('string').describe('For http checks, the path to send the request to'),
  'port?': type('number.integer').describe(
    'The port to connect to, often the same as internal_port',
  ),
  'protocol?': type('string').describe('For http checks, whether to use http or https'),
  'timeout?': type('string').describe(
    'The maximum time a connection can take before being reported as failing its health check',
  ),
  'tls_server_name?': type('string').describe(
    'If the protocol is https, the hostname to use for TLS certificate validation',
  ),
  'tls_skip_verify?': type('boolean').describe(
    'For http checks with https protocol, whether or not to verify the TLS certificate',
  ),
  'type?': type('string').describe('tcp or http'),
}).describe(
  'An optional object that defines one or more named checks. The key for each check is the check name.',
)

export type ApiMachineCheckSchema = typeof ApiMachineCheckSchema.infer

export const ApiDNSConfigSchema = type({ 'skip_registration?': 'boolean' })

export type ApiDNSConfigSchema = typeof ApiDNSConfigSchema.infer

export const ApiFileSchema = type({
  'guest_path?': type('string').describe(
    'GuestPath is the path on the machine where the file will be written and must be an absolute path.\nFor example: /full/path/to/file.json',
  ),
  'raw_value?': type('string').describe('The base64 encoded string of the file contents.'),
  'secret_name?': type('string').describe(
    'The name of the secret that contains the base64 encoded file contents.',
  ),
}).describe(
  'A file that will be written to the Machine. One of RawValue or SecretName must be set.',
)

export type ApiFileSchema = typeof ApiFileSchema.infer

export const ApiMachineGuestSchema = type({
  'cpu_kind?': 'string',
  'cpus?': 'number.integer',
  'gpu_kind?': 'string',
  'host_dedication_id?': 'string',
  'kernel_args?': 'string[]',
  'memory_mb?': 'number.integer',
})

export type ApiMachineGuestSchema = typeof ApiMachineGuestSchema.infer

export const ApiMachineInitSchema = type({
  'cmd?': 'string[]',
  'entrypoint?': 'string[]',
  'exec?': 'string[]',
  'kernel_args?': 'string[]',
  'swap_size_mb?': 'number.integer',
  'tty?': 'boolean',
})

export type ApiMachineInitSchema = typeof ApiMachineInitSchema.infer

export const ApiMachineMetricsSchema = type({ 'path?': 'string', 'port?': 'number.integer' })

export type ApiMachineMetricsSchema = typeof ApiMachineMetricsSchema.infer

export const ApiMachineMountSchema = type({
  'add_size_gb?': 'number.integer',
  'encrypted?': 'boolean',
  'extend_threshold_percent?': 'number.integer',
  'name?': 'string',
  'path?': 'string',
  'size_gb?': 'number.integer',
  'size_gb_limit?': 'number.integer',
  'volume?': 'string',
})

export type ApiMachineMountSchema = typeof ApiMachineMountSchema.infer

export const ApiMachineProcessSchema = type({
  'cmd?': 'string[]',
  'entrypoint?': 'string[]',
  'env?': type({ '[string]': 'string' }),
  'exec?': 'string[]',
  'user?': 'string',
})

export type ApiMachineProcessSchema = typeof ApiMachineProcessSchema.infer

export const ApiMachineRestartSchema = type({
  'max_retries?': type('number.integer').describe(
    'When policy is on-failure, the maximum number of times to attempt to restart the Machine before letting it stop.',
  ),
  'policy?': type("'no' | 'always' | 'on-failure'").describe(
    '* no - Never try to restart a Machine automatically when its main process exits, whether that’s on purpose or on a crash.\n* always - Always restart a Machine automatically and never let it enter a stopped state, even when the main process exits cleanly.\n* on-failure - Try up to MaxRetries times to automatically restart the Machine if it exits with a non-zero exit code. Default when no explicit policy is set, and for Machines with schedules.',
  ),
}).describe(
  'The Machine restart policy defines whether and how flyd restarts a Machine after its main process exits. See https://fly.io/docs/machines/guides-examples/machine-restart-policy/.',
)

export type ApiMachineRestartSchema = typeof ApiMachineRestartSchema.infer

export const ApiMachineServiceConcurrencySchema = type({
  'hard_limit?': 'number.integer',
  'soft_limit?': 'number.integer',
  'type?': 'string',
})

export type ApiMachineServiceConcurrencySchema = typeof ApiMachineServiceConcurrencySchema.infer

export const ApiHTTPResponseOptionsSchema = type({ 'headers?': type({ '[string]': type({}) }) })

export type ApiHTTPResponseOptionsSchema = typeof ApiHTTPResponseOptionsSchema.infer

export const ApiHTTPOptionsSchema = type({
  'compress?': 'boolean',
  'h2_backend?': 'boolean',
  'response?': ApiHTTPResponseOptionsSchema,
})

export type ApiHTTPOptionsSchema = typeof ApiHTTPOptionsSchema.infer

export const ApiProxyProtoOptionsSchema = type({ 'version?': 'string' })

export type ApiProxyProtoOptionsSchema = typeof ApiProxyProtoOptionsSchema.infer

export const ApiTLSOptionsSchema = type({
  'alpn?': 'string[]',
  'default_self_signed?': 'boolean',
  'versions?': 'string[]',
})

export type ApiTLSOptionsSchema = typeof ApiTLSOptionsSchema.infer

export const ApiMachinePortSchema = type({
  'end_port?': 'number.integer',
  'force_https?': 'boolean',
  'handlers?': 'string[]',
  'http_options?': ApiHTTPOptionsSchema,
  'port?': 'number.integer',
  'proxy_proto_options?': ApiProxyProtoOptionsSchema,
  'start_port?': 'number.integer',
  'tls_options?': ApiTLSOptionsSchema,
})

export type ApiMachinePortSchema = typeof ApiMachinePortSchema.infer

export const ApiMachineServiceSchema = type({
  'autostart?': 'boolean',
  'autostop?': 'boolean',
  'checks?': type(ApiMachineCheckSchema).array(),
  'concurrency?': ApiMachineServiceConcurrencySchema,
  'force_instance_description?': 'string',
  'force_instance_key?': 'string',
  'internal_port?': 'number.integer',
  'min_machines_running?': 'number.integer',
  'ports?': type(ApiMachinePortSchema).array(),
  'protocol?': 'string',
})

export type ApiMachineServiceSchema = typeof ApiMachineServiceSchema.infer

export const ApiStaticSchema = type({ guest_path: 'string', url_prefix: 'string' })

export type ApiStaticSchema = typeof ApiStaticSchema.infer

export const ApiStopConfigSchema = type({ 'signal?': 'string', 'timeout?': 'string' })

export type ApiStopConfigSchema = typeof ApiStopConfigSchema.infer

export const ApiMachineConfigSchema = type({
  'auto_destroy?': type('boolean').describe(
    'Optional boolean telling the Machine to destroy itself once it’s complete (default false)',
  ),
  'checks?': type({ '[string]': ApiMachineCheckSchema }),
  'disable_machine_autostart?': type('boolean').describe(
    'Deprecated: use Service.Autostart instead',
  ),
  'dns?': ApiDNSConfigSchema,
  'env?': type({ '[string]': 'string' }).describe(
    'An object filled with key/value pairs to be set as environment variables',
  ),
  'files?': type(ApiFileSchema).array(),
  'guest?': ApiMachineGuestSchema,
  'image?': type('string').describe('The docker image to run'),
  'init?': ApiMachineInitSchema,
  'metadata?': type({ '[string]': 'string' }),
  'metrics?': ApiMachineMetricsSchema,
  'mounts?': type(ApiMachineMountSchema).array(),
  'processes?': type(ApiMachineProcessSchema).array(),
  'restart?': ApiMachineRestartSchema,
  'schedule?': 'string',
  'services?': type(ApiMachineServiceSchema).array(),
  'size?': type('string').describe('Deprecated: use Guest instead'),
  'standbys?': type('string[]').describe(
    'Standbys enable a machine to be a standby for another. In the event of a hardware failure,\nthe standby machine will be started.',
  ),
  'statics?': type(ApiStaticSchema).array(),
  'stop_config?': ApiStopConfigSchema,
})

export type ApiMachineConfigSchema = typeof ApiMachineConfigSchema.infer

export const CreateMachineRequestSchema = type({
  'config?': ApiMachineConfigSchema.describe('An object defining the Machine configuration'),
  'lease_ttl?': 'number.integer',
  'lsvd?': 'boolean',
  'name?': type('string').describe(
    'Unique name for this Machine. If omitted, one is generated for you',
  ),
  'region?': type('string').describe(
    'The target region. Omitting this param launches in the same region as your WireGuard peer connection (somewhere near you).',
  ),
  'skip_launch?': 'boolean',
  'skip_service_registration?': 'boolean',
})

export type CreateMachineRequestSchema = typeof CreateMachineRequestSchema.infer

export const CreateVolumeRequestSchema = type({
  'compute?': ApiMachineGuestSchema,
  'encrypted?': 'boolean',
  'fstype?': 'string',
  'machines_only?': 'boolean',
  'name?': 'string',
  'region?': 'string',
  'require_unique_zone?': 'boolean',
  'size_gb?': 'number.integer',
  'snapshot_id?': type('string').describe('restore from snapshot'),
  'snapshot_retention?': 'number.integer',
  'source_volume_id?': type('string').describe('fork from remote volume'),
})

export type CreateVolumeRequestSchema = typeof CreateVolumeRequestSchema.infer

export const MainStatusCodeSchema = type("'unknown' | 'insufficient_capacity'")

export type MainStatusCodeSchema = typeof MainStatusCodeSchema.infer

export const ErrorResponseSchema = type({
  'details?': type({}).describe('Deprecated'),
  'error?': 'string',
  'status?': MainStatusCodeSchema,
})

export type ErrorResponseSchema = typeof ErrorResponseSchema.infer

export const ExtendVolumeRequestSchema = type({ 'size_gb?': 'number.integer' })

export type ExtendVolumeRequestSchema = typeof ExtendVolumeRequestSchema.infer

export const VolumeSchema = type({
  'attached_alloc_id?': 'string',
  'attached_machine_id?': 'string',
  'block_size?': 'number.integer',
  'blocks?': 'number.integer',
  'blocks_avail?': 'number.integer',
  'blocks_free?': 'number.integer',
  'created_at?': 'string',
  'encrypted?': 'boolean',
  'fstype?': 'string',
  'id?': 'string',
  'name?': 'string',
  'region?': 'string',
  'size_gb?': 'number.integer',
  'snapshot_retention?': 'number.integer',
  'state?': 'string',
  'zone?': 'string',
})

export type VolumeSchema = typeof VolumeSchema.infer

export const ExtendVolumeResponseSchema = type({
  'needs_restart?': 'boolean',
  'volume?': VolumeSchema,
})

export type ExtendVolumeResponseSchema = typeof ExtendVolumeResponseSchema.infer

export const ImageRefSchema = type({
  'digest?': 'string',
  'labels?': type({ '[string]': 'string' }),
  'registry?': 'string',
  'repository?': 'string',
  'tag?': 'string',
})

export type ImageRefSchema = typeof ImageRefSchema.infer

export const LeaseSchema = type({
  'description?': type('string').describe('Description or reason for the Lease.'),
  'expires_at?': type('number.integer').describe(
    'ExpiresAt is the unix timestamp in UTC to denote when the Lease will no longer be valid.',
  ),
  'nonce?': type('string').describe(
    'Nonce is the unique ID autogenerated and associated with the Lease.',
  ),
  'owner?': type('string').describe('Owner is the user identifier which acquired the Lease.'),
  'version?': type('string').describe('Machine version'),
})

export type LeaseSchema = typeof LeaseSchema.infer

export const ListAppSchema = type({
  'id?': 'string',
  'machine_count?': 'number.integer',
  'name?': 'string',
  'network?': type({}),
})

export type ListAppSchema = typeof ListAppSchema.infer

export const ListAppsResponseSchema = type({
  'apps?': type(ListAppSchema).array(),
  'total_apps?': 'number.integer',
})

export type ListAppsResponseSchema = typeof ListAppsResponseSchema.infer

export const ListenSocketSchema = type({ 'address?': 'string', 'proto?': 'string' })

export type ListenSocketSchema = typeof ListenSocketSchema.infer

export const MachineEventSchema = type({
  'id?': 'string',
  'request?': type({}),
  'source?': 'string',
  'status?': 'string',
  'timestamp?': 'number.integer',
  'type?': 'string',
})

export type MachineEventSchema = typeof MachineEventSchema.infer

export const MachineSchema = type({
  'checks?': type(CheckStatusSchema).array(),
  'config?': ApiMachineConfigSchema,
  'created_at?': 'string',
  'events?': type(MachineEventSchema).array(),
  'id?': 'string',
  'image_ref?': ImageRefSchema,
  'instance_id?': type('string').describe('InstanceID is unique for each version of the machine'),
  'name?': 'string',
  'nonce?': type('string').describe(
    'Nonce is only every returned on machine creation if a lease_duration was provided.',
  ),
  'private_ip?': type('string').describe('PrivateIP is the internal 6PN address of the machine.'),
  'region?': 'string',
  'state?': 'string',
  'updated_at?': 'string',
})

export type MachineSchema = typeof MachineSchema.infer

export const MachineExecRequestSchema = type({
  'cmd?': type('string').describe('Deprecated: use Command instead'),
  'command?': 'string[]',
  'timeout?': 'number.integer',
})

export type MachineExecRequestSchema = typeof MachineExecRequestSchema.infer

export const MachineVersionSchema = type({
  'user_config?': ApiMachineConfigSchema,
  'version?': 'string',
})

export type MachineVersionSchema = typeof MachineVersionSchema.infer

export const ProcessStatSchema = type({
  'command?': 'string',
  'cpu?': 'number.integer',
  'directory?': 'string',
  'listen_sockets?': type(ListenSocketSchema).array(),
  'pid?': 'number.integer',
  'rss?': 'number.integer',
  'rtime?': 'number.integer',
  'stime?': 'number.integer',
})

export type ProcessStatSchema = typeof ProcessStatSchema.infer

export const SignalRequestSchema = type({
  'signal?':
    "'SIGABRT' | 'SIGALRM' | 'SIGFPE' | 'SIGHUP' | 'SIGILL' | 'SIGINT' | 'SIGKILL' | 'SIGPIPE' | 'SIGQUIT' | 'SIGSEGV' | 'SIGTERM' | 'SIGTRAP' | 'SIGUSR1'",
})

export type SignalRequestSchema = typeof SignalRequestSchema.infer

export const StopRequestSchema = type({ 'signal?': 'string', 'timeout?': 'string' })

export type StopRequestSchema = typeof StopRequestSchema.infer

export const UpdateMachineRequestSchema = type({
  'config?': ApiMachineConfigSchema.describe('An object defining the Machine configuration'),
  'current_version?': 'string',
  'lease_ttl?': 'number.integer',
  'lsvd?': 'boolean',
  'name?': type('string').describe(
    'Unique name for this Machine. If omitted, one is generated for you',
  ),
  'region?': type('string').describe(
    'The target region. Omitting this param launches in the same region as your WireGuard peer connection (somewhere near you).',
  ),
  'skip_launch?': 'boolean',
  'skip_service_registration?': 'boolean',
})

export type UpdateMachineRequestSchema = typeof UpdateMachineRequestSchema.infer

export const UpdateVolumeRequestSchema = type({ 'snapshot_retention?': 'number.integer' })

export type UpdateVolumeRequestSchema = typeof UpdateVolumeRequestSchema.infer

export const VolumeSnapshotSchema = type({
  'created_at?': 'string',
  'digest?': 'string',
  'id?': 'string',
  'size?': 'number.integer',
  'status?': 'string',
})

export type VolumeSnapshotSchema = typeof VolumeSnapshotSchema.infer
