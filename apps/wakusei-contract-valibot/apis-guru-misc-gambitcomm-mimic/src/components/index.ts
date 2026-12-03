import * as v from 'valibot'

export const AccessEntrySchema = v.partial(
  v.object({ access_mask: v.string(), agent_range: v.string(), user: v.string() }),
)

export type AccessEntrySchema = v.InferOutput<typeof AccessEntrySchema>

export const AgentStateSchema = v.partial(
  v.object({
    agentNum: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    state: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
)

export type AgentStateSchema = v.InferOutput<typeof AgentStateSchema>

export const ConfigCOAPSchema = v.partial(
  v.object({
    keystore: v.string(),
    primary_port: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    rule: v.string(),
    secure_port: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
)

export type ConfigCOAPSchema = v.InferOutput<typeof ConfigCOAPSchema>

export const ConfigDHCPSchema = v.partial(
  v.object({
    add_options: v.string(),
    classid: v.string(),
    hwaddr: v.string(),
    script: v.string(),
  }),
)

export type ConfigDHCPSchema = v.InferOutput<typeof ConfigDHCPSchema>

export const ConfigIPMISchema = v.partial(
  v.object({
    primary_port: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    secure_port: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    version: v.string(),
  }),
)

export type ConfigIPMISchema = v.InferOutput<typeof ConfigIPMISchema>

export const ConfigMQTTSchema = v.partial(
  v.object({
    broker: v.string(),
    clientid: v.string(),
    filename: v.string(),
    is_tls: v.string(),
    password: v.string(),
    port: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    tls_conf_filename: v.string(),
    username: v.string(),
    version: v.string(),
  }),
)

export type ConfigMQTTSchema = v.InferOutput<typeof ConfigMQTTSchema>

export const ConfigNETFLOWSchema = v.partial(
  v.object({
    bundleflowsets: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    collector: v.string(),
    collectorport: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    filename: v.string(),
  }),
)

export type ConfigNETFLOWSchema = v.InferOutput<typeof ConfigNETFLOWSchema>

export const ConfigPROXYSchema = v.partial(
  v.object({
    TCP_NODELAY: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    client_to_server: v.string(),
    disconnect_delay: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    max_connects: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    portno: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    pre_connect: v.string(),
    server_to_client: v.string(),
    target: v.string(),
    transport: v.string(),
  }),
)

export type ConfigPROXYSchema = v.InferOutput<typeof ConfigPROXYSchema>

export const ConfigSFLOWSchema = v.partial(
  v.object({
    collector: v.string(),
    collectorport: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    encoding_type: v.string(),
    filename: v.string(),
    flows_per_min: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    include_samples: v.string(),
    records_per_sample: v.string(),
    samples_per_datagram: v.string(),
  }),
)

export type ConfigSFLOWSchema = v.InferOutput<typeof ConfigSFLOWSchema>

export const ConfigSNMPTCPSchema = v.partial(
  v.object({
    connections: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
)

export type ConfigSNMPTCPSchema = v.InferOutput<typeof ConfigSNMPTCPSchema>

export const ConfigSNMPv3Schema = v.partial(
  v.object({
    context_engine_id: v.string(),
    engine_id: v.string(),
    usm_db: v.string(),
    vacm_db: v.string(),
  }),
)

export type ConfigSNMPv3Schema = v.InferOutput<typeof ConfigSNMPv3Schema>

export const ConfigSSHSchema = v.partial(
  v.object({
    port: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    version: v.string(),
  }),
)

export type ConfigSSHSchema = v.InferOutput<typeof ConfigSSHSchema>

export const ConfigSYSLOGSchema = v.partial(
  v.object({
    client: v.string(),
    hostname: v.string(),
    localport: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    separator: v.string(),
    sequence: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    server: v.string(),
    serverport: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    timestamp: v.string(),
  }),
)

export type ConfigSYSLOGSchema = v.InferOutput<typeof ConfigSYSLOGSchema>

export const ConfigTELNETSchema = v.partial(
  v.object({
    keymap: v.string(),
    paging_prompt: v.string(),
    port: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    prompt: v.string(),
    rule: v.string(),
    userdb: v.string(),
  }),
)

export type ConfigTELNETSchema = v.InferOutput<typeof ConfigTELNETSchema>

export const ConfigTFTPSchema = v.partial(
  v.object({
    cache: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    client: v.string(),
    dstfile: v.string(),
    mode: v.string(),
    port: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    retries: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    script: v.string(),
    server: v.string(),
    srcfile: v.string(),
    timeout: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    trace: v.string(),
  }),
)

export type ConfigTFTPSchema = v.InferOutput<typeof ConfigTFTPSchema>

export const ConfigTODSchema = v.partial(
  v.object({
    port: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    retries: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    script: v.string(),
    server: v.string(),
    timeout: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
)

export type ConfigTODSchema = v.InferOutput<typeof ConfigTODSchema>

export const ConfigWEBSchema = v.partial(
  v.object({
    is_persistent_connections: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    password: v.string(),
    port: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    rule: v.string(),
    username: v.string(),
    wsdl: v.string(),
  }),
)

export type ConfigWEBSchema = v.InferOutput<typeof ConfigWEBSchema>

export const IPAliasSchema = v.partial(
  v.object({
    IP: v.string(),
    interface: v.string(),
    mask: v.string(),
    port: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
)

export type IPAliasSchema = v.InferOutput<typeof IPAliasSchema>

export const IPSourceSchema = v.partial(
  v.object({
    IP: v.string(),
    port: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
)

export type IPSourceSchema = v.InferOutput<typeof IPSourceSchema>

export const SyslogMsgSchema = v.partial(
  v.object({
    hostname: v.string(),
    message: v.string(),
    separator: v.string(),
    sequence: v.string(),
    timestamp: v.string(),
  }),
)

export type SyslogMsgSchema = v.InferOutput<typeof SyslogMsgSchema>

export const TelnetUserSchema = v.partial(
  v.object({
    groups: v.array(v.string()),
    hasPassword: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    password: v.string(),
    username: v.string(),
  }),
)

export type TelnetUserSchema = v.InferOutput<typeof TelnetUserSchema>

export const TimerScriptSchema = v.partial(
  v.object({
    arg: v.string(),
    interval: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    script: v.string(),
  }),
)

export type TimerScriptSchema = v.InferOutput<typeof TimerScriptSchema>

export const TrapDestSchema = v.partial(
  v.object({
    IP: v.string(),
    port: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
)

export type TrapDestSchema = v.InferOutput<typeof TrapDestSchema>

export const TripletSchema = v.partial(
  v.object({
    device: v.string(),
    mib: v.string(),
    scenario: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
)

export type TripletSchema = v.InferOutput<typeof TripletSchema>
