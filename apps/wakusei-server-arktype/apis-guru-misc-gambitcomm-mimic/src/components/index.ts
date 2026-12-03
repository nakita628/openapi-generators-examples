import { type } from 'arktype'

export const AccessEntrySchema = type({
  'access_mask?': 'string',
  'agent_range?': 'string',
  'user?': 'string',
})

export type AccessEntrySchema = typeof AccessEntrySchema.infer

export const AgentStateSchema = type({
  'agentNum?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'state?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
})

export type AgentStateSchema = typeof AgentStateSchema.infer

export const ConfigCOAPSchema = type({
  'keystore?': 'string',
  'primary_port?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'rule?': 'string',
  'secure_port?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
})

export type ConfigCOAPSchema = typeof ConfigCOAPSchema.infer

export const ConfigDHCPSchema = type({
  'add_options?': 'string',
  'classid?': 'string',
  'hwaddr?': 'string',
  'script?': 'string',
})

export type ConfigDHCPSchema = typeof ConfigDHCPSchema.infer

export const ConfigIPMISchema = type({
  'primary_port?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'secure_port?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'version?': 'string',
})

export type ConfigIPMISchema = typeof ConfigIPMISchema.infer

export const ConfigMQTTSchema = type({
  'broker?': 'string',
  'clientid?': 'string',
  'filename?': 'string',
  'is_tls?': 'string',
  'password?': 'string',
  'port?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'tls_conf_filename?': 'string',
  'username?': 'string',
  'version?': 'string',
})

export type ConfigMQTTSchema = typeof ConfigMQTTSchema.infer

export const ConfigNETFLOWSchema = type({
  'bundleflowsets?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'collector?': 'string',
  'collectorport?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'filename?': 'string',
})

export type ConfigNETFLOWSchema = typeof ConfigNETFLOWSchema.infer

export const ConfigPROXYSchema = type({
  'TCP_NODELAY?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'client_to_server?': 'string',
  'disconnect_delay?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'max_connects?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'portno?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'pre_connect?': 'string',
  'server_to_client?': 'string',
  'target?': 'string',
  'transport?': 'string',
})

export type ConfigPROXYSchema = typeof ConfigPROXYSchema.infer

export const ConfigSFLOWSchema = type({
  'collector?': 'string',
  'collectorport?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'encoding_type?': 'string',
  'filename?': 'string',
  'flows_per_min?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'include_samples?': 'string',
  'records_per_sample?': 'string',
  'samples_per_datagram?': 'string',
})

export type ConfigSFLOWSchema = typeof ConfigSFLOWSchema.infer

export const ConfigSNMPTCPSchema = type({
  'connections?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
})

export type ConfigSNMPTCPSchema = typeof ConfigSNMPTCPSchema.infer

export const ConfigSNMPv3Schema = type({
  'context_engine_id?': 'string',
  'engine_id?': 'string',
  'usm_db?': 'string',
  'vacm_db?': 'string',
})

export type ConfigSNMPv3Schema = typeof ConfigSNMPv3Schema.infer

export const ConfigSSHSchema = type({
  'port?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'version?': 'string',
})

export type ConfigSSHSchema = typeof ConfigSSHSchema.infer

export const ConfigSYSLOGSchema = type({
  'client?': 'string',
  'hostname?': 'string',
  'localport?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'separator?': 'string',
  'sequence?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'server?': 'string',
  'serverport?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'timestamp?': 'string',
})

export type ConfigSYSLOGSchema = typeof ConfigSYSLOGSchema.infer

export const ConfigTELNETSchema = type({
  'keymap?': 'string',
  'paging_prompt?': 'string',
  'port?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'prompt?': 'string',
  'rule?': 'string',
  'userdb?': 'string',
})

export type ConfigTELNETSchema = typeof ConfigTELNETSchema.infer

export const ConfigTFTPSchema = type({
  'cache?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'client?': 'string',
  'dstfile?': 'string',
  'mode?': 'string',
  'port?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'retries?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'script?': 'string',
  'server?': 'string',
  'srcfile?': 'string',
  'timeout?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'trace?': 'string',
})

export type ConfigTFTPSchema = typeof ConfigTFTPSchema.infer

export const ConfigTODSchema = type({
  'port?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'retries?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'script?': 'string',
  'server?': 'string',
  'timeout?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
})

export type ConfigTODSchema = typeof ConfigTODSchema.infer

export const ConfigWEBSchema = type({
  'is_persistent_connections?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'password?': 'string',
  'port?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'rule?': 'string',
  'username?': 'string',
  'wsdl?': 'string',
})

export type ConfigWEBSchema = typeof ConfigWEBSchema.infer

export const IPAliasSchema = type({
  'IP?': 'string',
  'interface?': 'string',
  'mask?': 'string',
  'port?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
})

export type IPAliasSchema = typeof IPAliasSchema.infer

export const IPSourceSchema = type({
  'IP?': 'string',
  'port?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
})

export type IPSourceSchema = typeof IPSourceSchema.infer

export const SyslogMsgSchema = type({
  'hostname?': 'string',
  'message?': 'string',
  'separator?': 'string',
  'sequence?': 'string',
  'timestamp?': 'string',
})

export type SyslogMsgSchema = typeof SyslogMsgSchema.infer

export const TelnetUserSchema = type({
  'groups?': 'string[]',
  'hasPassword?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'password?': 'string',
  'username?': 'string',
})

export type TelnetUserSchema = typeof TelnetUserSchema.infer

export const TimerScriptSchema = type({
  'arg?': 'string',
  'interval?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'script?': 'string',
})

export type TimerScriptSchema = typeof TimerScriptSchema.infer

export const TrapDestSchema = type({
  'IP?': 'string',
  'port?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
})

export type TrapDestSchema = typeof TrapDestSchema.infer

export const TripletSchema = type({
  'device?': 'string',
  'mib?': 'string',
  'scenario?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
})

export type TripletSchema = typeof TripletSchema.infer
