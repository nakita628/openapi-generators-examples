import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  AccessEntrySchema,
  AgentStateSchema,
  ConfigCOAPSchema,
  ConfigDHCPSchema,
  ConfigIPMISchema,
  ConfigMQTTSchema,
  ConfigNETFLOWSchema,
  ConfigPROXYSchema,
  ConfigSFLOWSchema,
  ConfigSNMPTCPSchema,
  ConfigSNMPv3Schema,
  ConfigSSHSchema,
  ConfigSYSLOGSchema,
  ConfigTELNETSchema,
  ConfigTFTPSchema,
  ConfigTODSchema,
  ConfigWEBSchema,
  IPAliasSchema,
  IPSourceSchema,
  TelnetUserSchema,
  TimerScriptSchema,
  TrapDestSchema,
  TripletSchema,
} from '../components'

export const postMimicAccessAddUserAgentsMask = os
  .route({
    method: 'POST',
    path: '/mimic/access/add/{user}/{agents}/{mask}',
    tags: ['Access'],
    summary: 'Adds/Overwrites the user entry in the access control database.',
    description: 'Adds/Overwrites the user entry in the access control database.',
    successDescription: 'successful operation',
  })
  .input(v.object({ user: v.string(), agents: v.string(), mask: v.string() }))
  .output(v.string())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteMimicAccessDelUser = os
  .route({
    method: 'DELETE',
    path: '/mimic/access/del/{user}',
    tags: ['Access'],
    summary: 'Clears a users entry from access control database.',
    description: "Using '*' for user clears all the users.",
    successDescription: 'successful operation',
  })
  .input(v.object({ user: v.string() }))
  .output(v.string())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMimicAccessGetAcldb = os
  .route({
    method: 'GET',
    path: '/mimic/access/get/acldb',
    tags: ['Access'],
    summary: 'Returns the current access control database in use.',
    description: 'If nothing is specified then this returns "".',
    successDescription: 'successful operation',
  })
  .output(v.string())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMimicAccessGetAdmindir = os
  .route({
    method: 'GET',
    path: '/mimic/access/get/admindir',
    tags: ['Access'],
    summary: 'Returns the current admin directory.',
    description:
      'If nothing is specified in admin/settings.cfg then returns "". If no admin directory is specified then the shared area will be used where needed (e.g. for persistent info, access control data files etc. )',
    successDescription: 'successful operation',
  })
  .output(v.string())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMimicAccessGetAdminuser = os
  .route({
    method: 'GET',
    path: '/mimic/access/get/adminuser',
    tags: ['Access'],
    summary: 'Returns the current administrator.',
    description: 'If nothing is specified in admin/settings.cfg then returns "".',
    successDescription: 'successful operation',
  })
  .output(v.string())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMimicAccessGetEnabled = os
  .route({
    method: 'GET',
    path: '/mimic/access/get/enabled',
    tags: ['Access'],
    summary: 'Returns the state of access control checking.',
    description: '0 indicates that it is disabled, 1 indicates it is enabled.',
    successDescription: 'successful operation',
  })
  .output(v.string())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMimicAccessList = os
  .route({
    method: 'GET',
    path: '/mimic/access/list',
    tags: ['Access'],
    summary: 'Returns an array of entries.',
    description:
      'Each entry consists of user, agents (in minimal range representation) and access mask (not used currently).',
    successDescription: 'successful operation',
  })
  .output(v.array(AccessEntrySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putMimicAccessLoadFilename = os
  .route({
    method: 'PUT',
    path: '/mimic/access/load/{filename}',
    tags: ['Access'],
    summary: 'Loads the specified file for access control data.',
    description: "If filename is not specified then the currently set 'acldb' parameter is used.",
    successDescription: 'successful operation',
  })
  .input(v.object({ filename: v.string() }))
  .output(v.array(v.string()))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putMimicAccessSaveFilename = os
  .route({
    method: 'PUT',
    path: '/mimic/access/save/{filename}',
    tags: ['Access'],
    summary: 'Saves current access control data in specified file.',
    description: "If filename is not specified then the currently set 'acldb' parameter is used.",
    successDescription: 'successful operation',
  })
  .input(v.object({ filename: v.string() }))
  .output(v.array(v.string()))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putMimicAccessSetAcldbDatabaseName = os
  .route({
    method: 'PUT',
    path: '/mimic/access/set/acldb/{databaseName}',
    tags: ['Access'],
    summary: 'Allows setting the name of the current access control database.',
    description: 'This will be used for subsequent load and save operations.',
    successDescription: 'successful operation',
  })
  .input(v.object({ databaseName: v.string() }))
  .output(v.string())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putMimicAccessSetEnabledEnabledOrNot = os
  .route({
    method: 'PUT',
    path: '/mimic/access/set/enabled/{enabledOrNot}',
    tags: ['Access'],
    summary: 'Allows the user to enable/disable the access control check.',
    description: '0 indicates disabled, 1 indicates enabled.',
    successDescription: 'successful operation',
  })
  .input(v.object({ enabledOrNot: v.string() }))
  .output(v.string())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMimicAgentAgentNumAddIP = os
  .route({
    method: 'POST',
    path: '/mimic/agent/{agentNum}/add/{IP}',
    tags: ['Agent'],
    summary: 'Add an agent.',
    description: 'Add an agent.',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      agentNum: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      IP: v.string(),
    }),
  )
  .output(v.string())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMimicAgentAgentNumFromAddIPPort = os
  .route({
    method: 'POST',
    path: '/mimic/agent/{agentNum}/from/add/{IP}/{port}',
    tags: ['Agent'],
    summary: 'Add a source address that the agent will accept messages from.',
    description:
      'An empty ipaddress or 0.0.0.0 both imply any address. Similarly an empty port or 0 both imply any port. For agents with source-address-indexing enabled, messages which do not match any source address will be discarded with an ERROR message, similar to community string mismatches.',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      agentNum: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      IP: v.string(),
      port: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .output(v.string())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteMimicAgentAgentNumFromDeleteIPPort = os
  .route({
    method: 'DELETE',
    path: '/mimic/agent/{agentNum}/from/delete/{IP}/{port}',
    tags: ['Agent'],
    summary: 'delete a source address that the agent will accept messages from.',
    description:
      'An empty ipaddress or 0.0.0.0 both imply any address. Similarly an empty port or 0 both imply any port. For agents with source-address-indexing enabled, messages which do not match any source address will be discarded with an ERROR message, similar to community string mismatches.',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      agentNum: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      IP: v.string(),
      port: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .output(v.string())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMimicAgentAgentNumFromList = os
  .route({
    method: 'GET',
    path: '/mimic/agent/{agentNum}/from/list',
    tags: ['Agent'],
    summary: 'List the source addresses that the agent will accept messages from.',
    description:
      'This in effect implements source-address-indexing, where 2 agents with the same address can be configured, each accepting messages from different management stations.',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      agentNum: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .output(v.array(IPSourceSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMimicAgentAgentNumGetChanged = os
  .route({
    method: 'GET',
    path: '/mimic/agent/{agentNum}/get/changed',
    tags: ['Agent'],
    summary: 'has the agent value space changed?',
    description: 'has the agent value space changed?',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      agentNum: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .output(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMimicAgentAgentNumGetConfigChanged = os
  .route({
    method: 'GET',
    path: '/mimic/agent/{agentNum}/get/config_changed',
    tags: ['Agent'],
    summary: 'has the lab configuration changed?',
    description: 'has the lab configuration changed?',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      agentNum: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .output(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMimicAgentAgentNumGetDelay = os
  .route({
    method: 'GET',
    path: '/mimic/agent/{agentNum}/get/delay',
    tags: ['Agent'],
    summary: 'one-way transit delay in msec.',
    description: 'The minimum granularity is 10 msec.',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      agentNum: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .output(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMimicAgentAgentNumGetDrops = os
  .route({
    method: 'GET',
    path: '/mimic/agent/{agentNum}/get/drops',
    tags: ['Agent'],
    summary: 'drop rate (every N-th PDU). 0 means no drops.',
    description: 'drop rate (every N-th PDU). 0 means no drops.',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      agentNum: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .output(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMimicAgentAgentNumGetHost = os
  .route({
    method: 'GET',
    path: '/mimic/agent/{agentNum}/get/host',
    tags: ['Agent'],
    summary: 'host address of the agent.',
    description:
      'Currently, only IPv4 addresses are allowed as the main address of the agent, but both IPv4 and IPv6 addresses are allowed as IP aliases for the agent.',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      agentNum: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(v.string())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMimicAgentAgentNumGetInformTimeout = os
  .route({
    method: 'GET',
    path: '/mimic/agent/{agentNum}/get/inform_timeout',
    tags: ['Agent'],
    summary: 'timeout in seconds for retransmitting INFORM PDUs.',
    description:
      'The agent will retransmit INFORM PDUs at this interval until it has received a reply from the manager.',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      agentNum: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .output(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMimicAgentAgentNumGetInterface = os
  .route({
    method: 'GET',
    path: '/mimic/agent/{agentNum}/get/interface',
    tags: ['Agent'],
    summary: 'network interface card for the agent.',
    description: 'network interface card for the agent.',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      agentNum: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(v.string())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMimicAgentAgentNumGetMask = os
  .route({
    method: 'GET',
    path: '/mimic/agent/{agentNum}/get/mask',
    tags: ['Agent'],
    summary: 'subnet mask of the agent.',
    description: 'subnet mask of the agent.',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      agentNum: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(v.string())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMimicAgentAgentNumGetMibs = os
  .route({
    method: 'GET',
    path: '/mimic/agent/{agentNum}/get/mibs',
    tags: ['Agent'],
    summary: 'set of MIBs, simulations and scenarios',
    description: 'set of MIBs, simulations and scenarios',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      agentNum: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .output(v.array(TripletSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMimicAgentAgentNumGetNumStarts = os
  .route({
    method: 'GET',
    path: '/mimic/agent/{agentNum}/get/num_starts',
    tags: ['Agent'],
    summary: 'number of starts for the agent.',
    description:
      'This count is incremented each time an agent starts. It affects the SNMPv3 EngineBoots parameter.',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      agentNum: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .output(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMimicAgentAgentNumGetOiddir = os
  .route({
    method: 'GET',
    path: '/mimic/agent/{agentNum}/get/oiddir',
    tags: ['Agent'],
    summary: 'MIB directory of the agent.',
    description: 'MIB directory of the agent.',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      agentNum: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .output(v.string())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMimicAgentAgentNumGetOwner = os
  .route({
    method: 'GET',
    path: '/mimic/agent/{agentNum}/get/owner',
    tags: ['Agent'],
    summary: 'owner of the agent.',
    description: 'owner of the agent.',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      agentNum: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .output(v.string())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMimicAgentAgentNumGetPdusize = os
  .route({
    method: 'GET',
    path: '/mimic/agent/{agentNum}/get/pdusize',
    tags: ['Agent'],
    summary: 'maximum PDU size.',
    description: 'The limit for this configurable is 65536.',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      agentNum: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .output(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMimicAgentAgentNumGetPort = os
  .route({
    method: 'GET',
    path: '/mimic/agent/{agentNum}/get/port',
    tags: ['Agent'],
    summary: 'port number',
    description: 'port number',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      agentNum: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .output(v.string())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMimicAgentAgentNumGetPrivdir = os
  .route({
    method: 'GET',
    path: '/mimic/agent/{agentNum}/get/privdir',
    tags: ['Agent'],
    summary: 'private directory of the agent.',
    description: 'private directory of the agent.',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      agentNum: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .output(v.string())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMimicAgentAgentNumGetProtocol = os
  .route({
    method: 'GET',
    path: '/mimic/agent/{agentNum}/get/protocol',
    tags: ['Agent'],
    summary: 'protocols supported by agent',
    description: 'protocols supported by agent as an array of strings',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      agentNum: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .output(v.array(v.string()))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMimicAgentAgentNumGetRead = os
  .route({
    method: 'GET',
    path: '/mimic/agent/{agentNum}/get/read',
    tags: ['Agent'],
    summary: 'read community string',
    description: 'read community string',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      agentNum: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .output(v.string())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMimicAgentAgentNumGetScen = os
  .route({
    method: 'GET',
    path: '/mimic/agent/{agentNum}/get/scen',
    tags: ['Agent'],
    summary: 'first scenario name',
    description: 'first scenario name',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      agentNum: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .output(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMimicAgentAgentNumGetSim = os
  .route({
    method: 'GET',
    path: '/mimic/agent/{agentNum}/get/sim',
    tags: ['Agent'],
    summary: 'first simulation name',
    description: 'first simulation name',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      agentNum: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .output(v.string())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMimicAgentAgentNumGetStart = os
  .route({
    method: 'GET',
    path: '/mimic/agent/{agentNum}/get/start',
    tags: ['Agent'],
    summary: 'relative start time',
    description: 'relative start time',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      agentNum: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .output(v.string())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMimicAgentAgentNumGetState = os
  .route({
    method: 'GET',
    path: '/mimic/agent/{agentNum}/get/state',
    tags: ['Agent'],
    summary: 'current running state of the agent',
    description: '0-Unknown 1-Running 2-Stopped 3-Halted 4-Paused 5-Deleted 6-Stopping',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      agentNum: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .output(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMimicAgentAgentNumGetStateChanged = os
  .route({
    method: 'GET',
    path: '/mimic/agent/{agentNum}/get/state_changed',
    tags: ['Agent'],
    summary: 'has the agent state changed?',
    description: 'has the agent state changed?',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      agentNum: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .output(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMimicAgentAgentNumGetStatistics = os
  .route({
    method: 'GET',
    path: '/mimic/agent/{agentNum}/get/statistics',
    tags: ['Agent'],
    summary: 'current statistics of the agent instance',
    description:
      'The statistics are returned as 64-bit decimal numbers for the following statistics, total, discarded, error, GET, GETNEXT, SET, GETBULK, trap, GET variables, GETNEXT variables, SET variables, GETBULK variables, INFORM sent, INFORM re-sent, INFORM timed out, INFORM acked, INFORM REPORT',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      agentNum: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .output(v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMimicAgentAgentNumGetTrace = os
  .route({
    method: 'GET',
    path: '/mimic/agent/{agentNum}/get/trace',
    tags: ['Agent'],
    summary: 'SNMP PDU tracing',
    description: 'SNMP PDU tracing',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      agentNum: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .output(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMimicAgentAgentNumGetValidate = os
  .route({
    method: 'GET',
    path: '/mimic/agent/{agentNum}/get/validate',
    tags: ['Agent'],
    summary: 'SNMP SET validation policy.',
    description:
      'Is a bitmask in which with the following bits (from LSB) check for type, length, range, access',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      agentNum: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .output(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMimicAgentAgentNumGetWrite = os
  .route({
    method: 'GET',
    path: '/mimic/agent/{agentNum}/get/write',
    tags: ['Agent'],
    summary: 'write community string',
    description: 'write community string',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      agentNum: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .output(v.string())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putMimicAgentAgentNumHalt = os
  .route({
    method: 'PUT',
    path: '/mimic/agent/{agentNum}/halt',
    tags: ['Agent'],
    summary: 'Halt the current agent.',
    description: 'Halt the current agent.',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      agentNum: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .output(v.string())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMimicAgentAgentNumIpaliasAddIPPortMaskInterface = os
  .route({
    method: 'POST',
    path: '/mimic/agent/{agentNum}/ipalias/add/{IP}/{port}/{mask}/{interface}',
    tags: ['Agent'],
    summary: 'Adds a new ipalias for the agent.',
    description:
      'port defaults to 161 if not specified. mask defaults to the class-based network mask for the address. interface defaults to the default network interface.  If port is set to 0, the system will automatically select a port number. This is useful for client-mode protocols, such as TFTP or TOD. Upon start of an IP alias with a 0 (auto-assigned) port number, its port will change to contain the value of the selected system port.',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      agentNum: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      IP: v.string(),
      port: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      mask: v.string(),
      interface: v.string(),
    }),
  )
  .output(v.string())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteMimicAgentAgentNumIpaliasDeleteIPPort = os
  .route({
    method: 'DELETE',
    path: '/mimic/agent/{agentNum}/ipalias/delete/{IP}/{port}',
    tags: ['Agent'],
    summary: 'Deletes an existing ipalias from the agent.',
    description: 'port defaults to 161 if not specified.',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      agentNum: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      IP: v.string(),
      port: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .output(v.string())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMimicAgentAgentNumIpaliasList = os
  .route({
    method: 'GET',
    path: '/mimic/agent/{agentNum}/ipalias/list',
    tags: ['Agent'],
    summary: 'Lists all the additional ipaliases configured for the agent.',
    description:
      'The agent host address (set with mimic agent set host) is not in this list, since it is already accessible separately with mimic agent get host.',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      agentNum: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .output(v.array(IPAliasSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putMimicAgentAgentNumIpaliasStartIPPort = os
  .route({
    method: 'PUT',
    path: '/mimic/agent/{agentNum}/ipalias/start/{IP}/{port}',
    tags: ['Agent'],
    summary: 'Starts an existing ipalias for the agent.',
    description: 'port defaults to 161 if not specified.',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      agentNum: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      IP: v.string(),
      port: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .output(v.string())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMimicAgentAgentNumIpaliasStatusIPPort = os
  .route({
    method: 'GET',
    path: '/mimic/agent/{agentNum}/ipalias/status/{IP}/{port}',
    tags: ['Agent'],
    summary: 'Returns the status (0=down, 1=up) of an existing ipalias for the agent.',
    description: 'port defaults to 161 if not specified.',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      agentNum: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      IP: v.string(),
      port: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .output(v.string())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putMimicAgentAgentNumIpaliasStopIPPort = os
  .route({
    method: 'PUT',
    path: '/mimic/agent/{agentNum}/ipalias/stop/{IP}/{port}',
    tags: ['Agent'],
    summary: 'Stops an existing ipalias for the agent.',
    description: 'port defaults to 161 if not specified.',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      agentNum: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      IP: v.string(),
      port: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .output(v.string())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putMimicAgentAgentNumPause = os
  .route({
    method: 'PUT',
    path: '/mimic/agent/{agentNum}/pause',
    tags: ['Agent'],
    summary: 'Pause the current agent.',
    description: 'Pause the current agent.',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      agentNum: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .output(v.string())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMimicAgentAgentNumProtocolMsgCoapGetArgs = os
  .route({
    method: 'GET',
    path: '/mimic/agent/{agentNum}/protocol/msg/coap/get/args',
    tags: ['COAP'],
    summary: "Show the agent's COAP argument structure",
    description: "Agent's COAP configuration with port,rule,prompt,paging_prompt,userdb,keymap",
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      agentNum: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMimicAgentAgentNumProtocolMsgCoapGetConfig = os
  .route({
    method: 'GET',
    path: '/mimic/agent/{agentNum}/protocol/msg/coap/get/config',
    tags: ['COAP'],
    summary: "Show the agent's COAP configuration",
    description: "Agent's COAP configuration with port,rule,prompt,paging_prompt,userdb,keymap",
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      agentNum: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .output(ConfigCOAPSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMimicAgentAgentNumProtocolMsgCoapGetStatistics = os
  .route({
    method: 'GET',
    path: '/mimic/agent/{agentNum}/protocol/msg/coap/get/statistics',
    tags: ['COAP'],
    summary: "Show the agent's COAP statistics",
    description: 'Statistics of fields indicated in the headers',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      agentNum: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .output(v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMimicAgentAgentNumProtocolMsgCoapGetTrace = os
  .route({
    method: 'GET',
    path: '/mimic/agent/{agentNum}/protocol/msg/coap/get/trace',
    tags: ['COAP'],
    summary: "Show the agent's COAP traffic tracing",
    description: 'Trace 1 means enabled, 0 means not',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      agentNum: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .output(ConfigCOAPSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putMimicAgentAgentNumProtocolMsgCoapSetConfigArgumentValue = os
  .route({
    method: 'PUT',
    path: '/mimic/agent/{agentNum}/protocol/msg/coap/set/config/{argument}/{value}',
    tags: ['COAP'],
    summary: "Set the agent's COAP configuration",
    description: "Agent's COAP configuration with port,rule,prompt,paging_prompt,userdb,keymap",
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      agentNum: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      argument: v.string(),
      value: v.string(),
    }),
  )
  .output(v.string())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putMimicAgentAgentNumProtocolMsgCoapSetTraceEnableOrNot = os
  .route({
    method: 'PUT',
    path: '/mimic/agent/{agentNum}/protocol/msg/coap/set/trace/{enableOrNot}',
    tags: ['COAP'],
    summary: "Set the agent's COAP traffic tracing",
    description: '1 to enable, 0 to disable',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      agentNum: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      enableOrNot: v.string(),
    }),
  )
  .output(v.string())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMimicAgentAgentNumProtocolMsgDhcpGetArgs = os
  .route({
    method: 'GET',
    path: '/mimic/agent/{agentNum}/protocol/msg/dhcp/get/args',
    tags: ['DHCP'],
    summary: "Show the agent's DHCP argument structure",
    description: "Agent's DHCP configuration particulars",
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      agentNum: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMimicAgentAgentNumProtocolMsgDhcpGetConfig = os
  .route({
    method: 'GET',
    path: '/mimic/agent/{agentNum}/protocol/msg/dhcp/get/config',
    tags: ['DHCP'],
    summary: "Show the agent's DHCP configuration",
    description: "Agent's DHCP configuration hwaddr,classid,add_options,script",
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      agentNum: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .output(ConfigDHCPSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMimicAgentAgentNumProtocolMsgDhcpGetStatistics = os
  .route({
    method: 'GET',
    path: '/mimic/agent/{agentNum}/protocol/msg/dhcp/get/statistics',
    tags: ['DHCP'],
    summary: "Show the agent's DHCP statistics",
    description: 'Statistics of fields indicated in the headers',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      agentNum: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .output(v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMimicAgentAgentNumProtocolMsgDhcpGetTrace = os
  .route({
    method: 'GET',
    path: '/mimic/agent/{agentNum}/protocol/msg/dhcp/get/trace',
    tags: ['DHCP'],
    summary: "Show the agent's DHCP traffic tracing",
    description: 'Trace 1 means enabled, 0 means not',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      agentNum: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .output(ConfigDHCPSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMimicAgentAgentNumProtocolMsgDhcpParams = os
  .route({
    method: 'GET',
    path: '/mimic/agent/{agentNum}/protocol/msg/dhcp/params',
    tags: ['DHCP'],
    summary: 'Show the parameters configured by the server in its DHCP-OFFER message',
    description: 'DHCP-OFFER message parameters',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      agentNum: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .output(v.array(v.object({})))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putMimicAgentAgentNumProtocolMsgDhcpSetConfigArgumentValue = os
  .route({
    method: 'PUT',
    path: '/mimic/agent/{agentNum}/protocol/msg/dhcp/set/config/{argument}/{value}',
    tags: ['DHCP'],
    summary: "Set the agent's DHCP configuration",
    description: "Agent's DHCP configuration with port,rule,prompt,paging_prompt,userdb,keymap",
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      agentNum: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      argument: v.string(),
      value: v.string(),
    }),
  )
  .output(v.string())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putMimicAgentAgentNumProtocolMsgDhcpSetTraceEnableOrNot = os
  .route({
    method: 'PUT',
    path: '/mimic/agent/{agentNum}/protocol/msg/dhcp/set/trace/{enableOrNot}',
    tags: ['DHCP'],
    summary: "Set the agent's DHCP traffic tracing",
    description: '1 to enable, 0 to disable',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      agentNum: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      enableOrNot: v.string(),
    }),
  )
  .output(v.string())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMimicAgentAgentNumProtocolMsgIpmiGetArgs = os
  .route({
    method: 'GET',
    path: '/mimic/agent/{agentNum}/protocol/msg/ipmi/get/args',
    tags: ['IPMI'],
    summary: "Show the agent's IPMI argument structure",
    description: "Agent's IPMI configuration with port,rule,prompt,paging_prompt,userdb,keymap",
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      agentNum: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMimicAgentAgentNumProtocolMsgIpmiGetConfig = os
  .route({
    method: 'GET',
    path: '/mimic/agent/{agentNum}/protocol/msg/ipmi/get/config',
    tags: ['IPMI'],
    summary: "Show the agent's IPMI configuration",
    description: "Agent's IPMI configuration with port,rule,prompt,paging_prompt,userdb,keymap",
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      agentNum: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .output(ConfigIPMISchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMimicAgentAgentNumProtocolMsgIpmiGetStatistics = os
  .route({
    method: 'GET',
    path: '/mimic/agent/{agentNum}/protocol/msg/ipmi/get/statistics',
    tags: ['IPMI'],
    summary: "Show the agent's IPMI statistics",
    description: 'Statistics of fields indicated in the headers',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      agentNum: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .output(v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMimicAgentAgentNumProtocolMsgIpmiGetTrace = os
  .route({
    method: 'GET',
    path: '/mimic/agent/{agentNum}/protocol/msg/ipmi/get/trace',
    tags: ['IPMI'],
    summary: "Show the agent's IPMI traffic tracing",
    description: 'Trace 1 means enabled, 0 means not',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      agentNum: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .output(ConfigIPMISchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMimicAgentAgentNumProtocolMsgIpmiGetAttr = os
  .route({
    method: 'GET',
    path: '/mimic/agent/{agentNum}/protocol/msg/ipmi/get/{attr}',
    tags: ['IPMI'],
    summary: "Show the outgoing message's attributes",
    description:
      'Attribute can be working_authtype ,session_id, outbound_seq, inbound_seq , field_N',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      agentNum: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      attr: v.string(),
    }),
  )
  .output(v.string())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putMimicAgentAgentNumProtocolMsgIpmiSetConfigArgumentValue = os
  .route({
    method: 'PUT',
    path: '/mimic/agent/{agentNum}/protocol/msg/ipmi/set/config/{argument}/{value}',
    tags: ['IPMI'],
    summary: "Set the agent's IPMI configuration",
    description: "Agent's IPMI configuration with port,rule,prompt,paging_prompt,userdb,keymap",
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      agentNum: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      argument: v.string(),
      value: v.string(),
    }),
  )
  .output(v.string())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putMimicAgentAgentNumProtocolMsgIpmiSetTraceEnableOrNot = os
  .route({
    method: 'PUT',
    path: '/mimic/agent/{agentNum}/protocol/msg/ipmi/set/trace/{enableOrNot}',
    tags: ['IPMI'],
    summary: "Set the agent's IPMI traffic tracing",
    description: '1 to enable, 0 to disable',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      agentNum: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      enableOrNot: v.string(),
    }),
  )
  .output(v.string())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putMimicAgentAgentNumProtocolMsgIpmiSetAttrValue = os
  .route({
    method: 'PUT',
    path: '/mimic/agent/{agentNum}/protocol/msg/ipmi/set/{attr}/{value}',
    tags: ['IPMI'],
    summary: "Set the outgoing message's attributes",
    description:
      'Attribute can be working_authtype ,session_id, outbound_seq, inbound_seq , field_N',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      agentNum: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      attr: v.string(),
      value: v.string(),
    }),
  )
  .output(v.string())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMimicAgentAgentNumProtocolMsgMqttClientGetProtstate = os
  .route({
    method: 'GET',
    path: '/mimic/agent/{agentNum}/protocol/msg/mqtt/client/get/protstate',
    tags: ['MQTT'],
    summary: "Show the agent's MQTT TCP connection state",
    description:
      '0 - stopped, 2 - disconnected, 3 - connecting, 4 - connected, 5 - waiting for CONNACK, 6 - waiting for SUBACK, 7 - CONNACK received, in steady state',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      agentNum: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .output(v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMimicAgentAgentNumProtocolMsgMqttClientGetState = os
  .route({
    method: 'GET',
    path: '/mimic/agent/{agentNum}/protocol/msg/mqtt/client/get/state',
    tags: ['MQTT'],
    summary: "Show the agent's MQTT state",
    description: '0 means stopped, 1 means running',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      agentNum: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .output(v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMimicAgentAgentNumProtocolMsgMqttClientMessageCard = os
  .route({
    method: 'GET',
    path: '/mimic/agent/{agentNum}/protocol/msg/mqtt/client/message/card',
    tags: ['MQTT'],
    summary: "Show the agent's current messages' cardinality",
    description: '0 or more',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      agentNum: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .output(v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMimicAgentAgentNumProtocolMsgMqttClientMessageGetMsgNumAttr = os
  .route({
    method: 'GET',
    path: '/mimic/agent/{agentNum}/protocol/msg/mqtt/client/message/get/{msgNum}/{attr}',
    tags: ['MQTT'],
    summary: "Show the agent's message attributes",
    description:
      'Attribute can be topic, interval, count, sent , pre, post, properties(list of PUBLISH properties), properties.i (i-th PUBLISH property), properties.PROP-NAME (PUBLISH property with name PROP-NAME)',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      agentNum: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      msgNum: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      attr: v.string(),
    }),
  )
  .output(v.array(v.string()))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putMimicAgentAgentNumProtocolMsgMqttClientMessageSetMsgNumAttrValue = os
  .route({
    method: 'PUT',
    path: '/mimic/agent/{agentNum}/protocol/msg/mqtt/client/message/set/{msgNum}/{attr}/{value}',
    tags: ['MQTT'],
    summary: "Set the agent's message attributes",
    description:
      'Attribute can not be sent or properties . Use set/{msgNum}/count/{value} together with get/{msgNum}/count to throttle the outgoing MQTT message to the broker.',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      agentNum: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      msgNum: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      attr: v.string(),
      value: v.string(),
    }),
  )
  .output(v.array(v.string()))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putMimicAgentAgentNumProtocolMsgMqttClientResubscribeSubNum = os
  .route({
    method: 'PUT',
    path: '/mimic/agent/{agentNum}/protocol/msg/mqtt/client/resubscribe/{subNum}',
    tags: ['MQTT'],
    summary: 'Restart receiving messages from a subcription of the agent',
    description: 'Restarts a subscription',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      agentNum: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      subNum: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .output(v.string())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putMimicAgentAgentNumProtocolMsgMqttClientRuntimeAbort = os
  .route({
    method: 'PUT',
    path: '/mimic/agent/{agentNum}/protocol/msg/mqtt/client/runtime/abort',
    tags: ['MQTT'],
    summary: "Abort agent's MQTT TCP session without sending DISCONNECT command",
    description: 'Abort a connection',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      agentNum: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .output(v.array(v.string()))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putMimicAgentAgentNumProtocolMsgMqttClientRuntimeConnect = os
  .route({
    method: 'PUT',
    path: '/mimic/agent/{agentNum}/protocol/msg/mqtt/client/runtime/connect',
    tags: ['MQTT'],
    summary: "Start agent's MQTT TCP session",
    description: 'Start a connection',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      agentNum: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .output(v.array(v.string()))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putMimicAgentAgentNumProtocolMsgMqttClientRuntimeDisconnect = os
  .route({
    method: 'PUT',
    path: '/mimic/agent/{agentNum}/protocol/msg/mqtt/client/runtime/disconnect',
    tags: ['MQTT'],
    summary: "Disconnect agent's MQTT TCP session by sending DISCONNECT command",
    description: 'Graceful disconnect',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      agentNum: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .output(v.array(v.string()))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putMimicAgentAgentNumProtocolMsgMqttClientSetBrokerBrokerAddr = os
  .route({
    method: 'PUT',
    path: '/mimic/agent/{agentNum}/protocol/msg/mqtt/client/set/broker/{brokerAddr}',
    tags: ['MQTT'],
    summary: "Set the agent's MQTT TCP connection target broker",
    description: 'Broker IP address',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      agentNum: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      brokerAddr: v.string(),
    }),
  )
  .output(v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putMimicAgentAgentNumProtocolMsgMqttClientSetCleansessionCleanOrNot = os
  .route({
    method: 'PUT',
    path: '/mimic/agent/{agentNum}/protocol/msg/mqtt/client/set/cleansession/{cleanOrNot}',
    tags: ['MQTT'],
    summary: "Set the agent's MQTT session",
    description: '1 for clean session , 0 not',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      agentNum: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      cleanOrNot: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .output(v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putMimicAgentAgentNumProtocolMsgMqttClientSetClientidClientID = os
  .route({
    method: 'PUT',
    path: '/mimic/agent/{agentNum}/protocol/msg/mqtt/client/set/clientid/{clientID}',
    tags: ['MQTT'],
    summary: "Set the agent's MQTT client ID",
    description: 'MQTT client ID',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      agentNum: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      clientID: v.string(),
    }),
  )
  .output(v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putMimicAgentAgentNumProtocolMsgMqttClientSetKeepaliveAliveTime = os
  .route({
    method: 'PUT',
    path: '/mimic/agent/{agentNum}/protocol/msg/mqtt/client/set/keepalive/{aliveTime}',
    tags: ['MQTT'],
    summary: "Set the agent's MQTT TCP keepalive",
    description: 'Keep alive the TCP connection',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      agentNum: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      aliveTime: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .output(v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putMimicAgentAgentNumProtocolMsgMqttClientSetOnDisconnectAction = os
  .route({
    method: 'PUT',
    path: '/mimic/agent/{agentNum}/protocol/msg/mqtt/client/set/on_disconnect/{action}',
    tags: ['MQTT'],
    summary: "Set the agent's MQTT disconnection action",
    description: 'Action to take when MQTT session is disconnected',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      agentNum: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      action: v.string(),
    }),
  )
  .output(v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putMimicAgentAgentNumProtocolMsgMqttClientSetPasswordPassword = os
  .route({
    method: 'PUT',
    path: '/mimic/agent/{agentNum}/protocol/msg/mqtt/client/set/password/{password}',
    tags: ['MQTT'],
    summary: "Set the agent's MQTT client password",
    description: 'Client password',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      agentNum: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      password: v.string(),
    }),
  )
  .output(v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putMimicAgentAgentNumProtocolMsgMqttClientSetPortPort = os
  .route({
    method: 'PUT',
    path: '/mimic/agent/{agentNum}/protocol/msg/mqtt/client/set/port/{port}',
    tags: ['MQTT'],
    summary: "Set the agent's MQTT TCP connection target port",
    description: 'target TCP port',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      agentNum: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      port: v.string(),
    }),
  )
  .output(v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putMimicAgentAgentNumProtocolMsgMqttClientSetUsernameUsername = os
  .route({
    method: 'PUT',
    path: '/mimic/agent/{agentNum}/protocol/msg/mqtt/client/set/username/{username}',
    tags: ['MQTT'],
    summary: "Set the agent's MQTT client username",
    description: 'Client username',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      agentNum: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      username: v.string(),
    }),
  )
  .output(v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putMimicAgentAgentNumProtocolMsgMqttClientSetWillmsgMsg = os
  .route({
    method: 'PUT',
    path: '/mimic/agent/{agentNum}/protocol/msg/mqtt/client/set/willmsg/{msg}',
    tags: ['MQTT'],
    summary: "Set the agent's MQTT client's will",
    description: 'Will message',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      agentNum: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      msg: v.string(),
    }),
  )
  .output(v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putMimicAgentAgentNumProtocolMsgMqttClientSetWillqosQos = os
  .route({
    method: 'PUT',
    path: '/mimic/agent/{agentNum}/protocol/msg/mqtt/client/set/willqos/{qos}',
    tags: ['MQTT'],
    summary: "Set the agent's MQTT will message's QOS field",
    description: 'QOS field',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      agentNum: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      qos: v.string(),
    }),
  )
  .output(v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putMimicAgentAgentNumProtocolMsgMqttClientSetWillretainRetain = os
  .route({
    method: 'PUT',
    path: '/mimic/agent/{agentNum}/protocol/msg/mqtt/client/set/willretain/{retain}',
    tags: ['MQTT'],
    summary: "Set the agent's MQTT retained will",
    description: 'Retaining will',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      agentNum: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      retain: v.string(),
    }),
  )
  .output(v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putMimicAgentAgentNumProtocolMsgMqttClientSetWilltopicTopic = os
  .route({
    method: 'PUT',
    path: '/mimic/agent/{agentNum}/protocol/msg/mqtt/client/set/willtopic/{topic}',
    tags: ['MQTT'],
    summary: "Set the agent's MQTT client will's topic",
    description: 'Will topic for the will message',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      agentNum: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      topic: v.string(),
    }),
  )
  .output(v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMimicAgentAgentNumProtocolMsgMqttClientSubscribeCard = os
  .route({
    method: 'GET',
    path: '/mimic/agent/{agentNum}/protocol/msg/mqtt/client/subscribe/card',
    tags: ['MQTT'],
    summary: "Show the agent's current subscriptions' cardinality",
    description: '0 or more',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      agentNum: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .output(v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMimicAgentAgentNumProtocolMsgMqttClientSubscribeGetSubNumAttr = os
  .route({
    method: 'GET',
    path: '/mimic/agent/{agentNum}/protocol/msg/mqtt/client/subscribe/get/{subNum}/{attr}',
    tags: ['MQTT'],
    summary: "Show the agent's subscription attributes",
    description:
      'Attribute can be topic, properties(list of SUBSCRIBE properties), properties.i (i-th SUBSCRIBE property), properties.PROP-NAME (SUBSCRIBE property with name PROP-NAME)',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      agentNum: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      subNum: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      attr: v.string(),
    }),
  )
  .output(v.array(v.string()))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putMimicAgentAgentNumProtocolMsgMqttClientSubscribeSetSubNumAttrValue = os
  .route({
    method: 'PUT',
    path: '/mimic/agent/{agentNum}/protocol/msg/mqtt/client/subscribe/set/{subNum}/{attr}/{value}',
    tags: ['MQTT'],
    summary: "Set the agent's subscribe attributes",
    description: 'Attribute can not be properties .',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      agentNum: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      subNum: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      attr: v.string(),
      value: v.string(),
    }),
  )
  .output(v.array(v.string()))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putMimicAgentAgentNumProtocolMsgMqttClientUnsubscribeSubNum = os
  .route({
    method: 'PUT',
    path: '/mimic/agent/{agentNum}/protocol/msg/mqtt/client/unsubscribe/{subNum}',
    tags: ['MQTT'],
    summary: 'Stops receiving messages from a subcription of the agent',
    description: 'Stops a subscription',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      agentNum: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      subNum: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .output(v.string())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMimicAgentAgentNumProtocolMsgMqttGetArgs = os
  .route({
    method: 'GET',
    path: '/mimic/agent/{agentNum}/protocol/msg/mqtt/get/args',
    tags: ['MQTT'],
    summary: "Show the agent's MQTT argument structure",
    description: "Agent's MQTT configuration with port,rule,prompt,paging_prompt,userdb,keymap",
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      agentNum: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMimicAgentAgentNumProtocolMsgMqttGetConfig = os
  .route({
    method: 'GET',
    path: '/mimic/agent/{agentNum}/protocol/msg/mqtt/get/config',
    tags: ['MQTT'],
    summary: "Show the agent's MQTT configuration",
    description: "Agent's MQTT configuration with port,rule,prompt,paging_prompt,userdb,keymap",
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      agentNum: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .output(ConfigMQTTSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMimicAgentAgentNumProtocolMsgMqttGetStatistics = os
  .route({
    method: 'GET',
    path: '/mimic/agent/{agentNum}/protocol/msg/mqtt/get/statistics',
    tags: ['MQTT'],
    summary: "Show the agent's MQTT statistics",
    description: 'Statistics of fields indicated in the headers',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      agentNum: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .output(v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMimicAgentAgentNumProtocolMsgMqttGetTrace = os
  .route({
    method: 'GET',
    path: '/mimic/agent/{agentNum}/protocol/msg/mqtt/get/trace',
    tags: ['MQTT'],
    summary: "Show the agent's MQTT traffic tracing",
    description: 'Trace 1 means enabled, 0 means not',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      agentNum: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .output(ConfigMQTTSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putMimicAgentAgentNumProtocolMsgMqttSetConfigArgumentValue = os
  .route({
    method: 'PUT',
    path: '/mimic/agent/{agentNum}/protocol/msg/mqtt/set/config/{argument}/{value}',
    tags: ['MQTT'],
    summary: "Set the agent's MQTT configuration",
    description: "Agent's MQTT configuration with port,rule,prompt,paging_prompt,userdb,keymap",
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      agentNum: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      argument: v.string(),
      value: v.string(),
    }),
  )
  .output(v.string())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putMimicAgentAgentNumProtocolMsgMqttSetTraceEnableOrNot = os
  .route({
    method: 'PUT',
    path: '/mimic/agent/{agentNum}/protocol/msg/mqtt/set/trace/{enableOrNot}',
    tags: ['MQTT'],
    summary: "Set the agent's MQTT traffic tracing",
    description: '1 to enable, 0 to disable',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      agentNum: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      enableOrNot: v.string(),
    }),
  )
  .output(v.string())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putMimicAgentAgentNumProtocolMsgNetflowFlowChangeDfsIntervalInterval = os
  .route({
    method: 'PUT',
    path: '/mimic/agent/{agentNum}/protocol/msg/netflow/flow/change/dfs_interval/{interval}',
    tags: ['NETFLOW'],
    summary: 'Change NETFLOW data export interval',
    description: 'Interval in msec .',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      agentNum: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      interval: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .output(v.string())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putMimicAgentAgentNumProtocolMsgNetflowFlowChangeTfsIntervalInterval = os
  .route({
    method: 'PUT',
    path: '/mimic/agent/{agentNum}/protocol/msg/netflow/flow/change/tfs_interval/{interval}',
    tags: ['NETFLOW'],
    summary: 'Change NETFLOW template export interval',
    description: 'Interval in msec .',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      agentNum: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      interval: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .output(v.string())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putMimicAgentAgentNumProtocolMsgNetflowFlowChangeFlowsetUidFieldNumAttrValue = os
  .route({
    method: 'PUT',
    path: '/mimic/agent/{agentNum}/protocol/msg/netflow/flow/change/{flowset-uid}/{field-num}/{attr}/{value}',
    tags: ['NETFLOW'],
    summary: 'Change NETFLOW export attributes',
    description: 'Change attributes',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      agentNum: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      'flowset-uid': v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      'field-num': v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      attr: v.string(),
      value: v.string(),
    }),
  )
  .output(v.string())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMimicAgentAgentNumProtocolMsgNetflowFlowList = os
  .route({
    method: 'GET',
    path: '/mimic/agent/{agentNum}/protocol/msg/netflow/flow/list',
    tags: ['NETFLOW'],
    summary: 'Show list of NETFLOW exports',
    description: 'Show list of NETFLOW exports',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      agentNum: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .output(v.array(v.object({})))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMimicAgentAgentNumProtocolMsgNetflowGetArgs = os
  .route({
    method: 'GET',
    path: '/mimic/agent/{agentNum}/protocol/msg/netflow/get/args',
    tags: ['NETFLOW'],
    summary: "Show the agent's NETFLOW argument structure",
    description: "Agent's NETFLOW configuration with port,rule,prompt,paging_prompt,userdb,keymap",
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      agentNum: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMimicAgentAgentNumProtocolMsgNetflowGetConfig = os
  .route({
    method: 'GET',
    path: '/mimic/agent/{agentNum}/protocol/msg/netflow/get/config',
    tags: ['NETFLOW'],
    summary: "Show the agent's NETFLOW configuration",
    description: "Agent's NETFLOW configuration with port,rule,prompt,paging_prompt,userdb,keymap",
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      agentNum: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .output(ConfigNETFLOWSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMimicAgentAgentNumProtocolMsgNetflowGetStatistics = os
  .route({
    method: 'GET',
    path: '/mimic/agent/{agentNum}/protocol/msg/netflow/get/statistics',
    tags: ['NETFLOW'],
    summary: "Show the agent's NETFLOW statistics",
    description: 'Statistics of fields indicated in the headers',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      agentNum: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .output(v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMimicAgentAgentNumProtocolMsgNetflowGetTrace = os
  .route({
    method: 'GET',
    path: '/mimic/agent/{agentNum}/protocol/msg/netflow/get/trace',
    tags: ['NETFLOW'],
    summary: "Show the agent's NETFLOW traffic tracing",
    description: 'Trace 1 means enabled, 0 means not',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      agentNum: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .output(ConfigNETFLOWSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putMimicAgentAgentNumProtocolMsgNetflowHalt = os
  .route({
    method: 'PUT',
    path: '/mimic/agent/{agentNum}/protocol/msg/netflow/halt',
    tags: ['NETFLOW'],
    summary: 'Halt NETFLOW traffic',
    description: 'Halt NETFLOW traffic',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      agentNum: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .output(v.string())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putMimicAgentAgentNumProtocolMsgNetflowReload = os
  .route({
    method: 'PUT',
    path: '/mimic/agent/{agentNum}/protocol/msg/netflow/reload',
    tags: ['NETFLOW'],
    summary: 'Reload NETFLOW configuration before resuming traffic',
    description: 'Reload NETFLOW configuration before resuming traffic',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      agentNum: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .output(v.string())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putMimicAgentAgentNumProtocolMsgNetflowResume = os
  .route({
    method: 'PUT',
    path: '/mimic/agent/{agentNum}/protocol/msg/netflow/resume',
    tags: ['NETFLOW'],
    summary: 'Resuming traffic',
    description: 'Resuming traffic',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      agentNum: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .output(v.string())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putMimicAgentAgentNumProtocolMsgNetflowSetCollectorCollectorIP = os
  .route({
    method: 'PUT',
    path: '/mimic/agent/{agentNum}/protocol/msg/netflow/set/collector/{collectorIP}',
    tags: ['NETFLOW'],
    summary: 'Swap NETFLOW collector',
    description: 'Allow changing collector without stopping agent',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      agentNum: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      collectorIP: v.string(),
    }),
  )
  .output(v.string())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putMimicAgentAgentNumProtocolMsgNetflowSetConfigArgumentValue = os
  .route({
    method: 'PUT',
    path: '/mimic/agent/{agentNum}/protocol/msg/netflow/set/config/{argument}/{value}',
    tags: ['NETFLOW'],
    summary: "Set the agent's NETFLOW configuration",
    description: "Agent's NETFLOW configuration with port,rule,prompt,paging_prompt,userdb,keymap",
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      agentNum: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      argument: v.string(),
      value: v.string(),
    }),
  )
  .output(v.string())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putMimicAgentAgentNumProtocolMsgNetflowSetFilenameFileName = os
  .route({
    method: 'PUT',
    path: '/mimic/agent/{agentNum}/protocol/msg/netflow/set/filename/{fileName}',
    tags: ['NETFLOW'],
    summary: 'Swap NETFLOW configuration file',
    description: 'Allow reloading the configuration file for an agent without stopping agent',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      agentNum: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      fileName: v.string(),
    }),
  )
  .output(v.string())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putMimicAgentAgentNumProtocolMsgNetflowSetTraceEnableOrNot = os
  .route({
    method: 'PUT',
    path: '/mimic/agent/{agentNum}/protocol/msg/netflow/set/trace/{enableOrNot}',
    tags: ['NETFLOW'],
    summary: "Set the agent's NETFLOW traffic tracing",
    description: '1 to enable, 0 to disable',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      agentNum: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      enableOrNot: v.string(),
    }),
  )
  .output(v.string())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMimicAgentAgentNumProtocolMsgProxyGetArgs = os
  .route({
    method: 'GET',
    path: '/mimic/agent/{agentNum}/protocol/msg/proxy/get/args',
    tags: ['PROXY'],
    summary: "Show the agent's PROXY argument structure",
    description: "Agent's PROXY configuration with port,rule,prompt,paging_prompt,userdb,keymap",
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      agentNum: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMimicAgentAgentNumProtocolMsgProxyGetConfig = os
  .route({
    method: 'GET',
    path: '/mimic/agent/{agentNum}/protocol/msg/proxy/get/config',
    tags: ['PROXY'],
    summary: "Show the agent's PROXY configuration",
    description: "Agent's PROXY configuration with port,rule,prompt,paging_prompt,userdb,keymap",
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      agentNum: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .output(ConfigPROXYSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMimicAgentAgentNumProtocolMsgProxyGetStatistics = os
  .route({
    method: 'GET',
    path: '/mimic/agent/{agentNum}/protocol/msg/proxy/get/statistics',
    tags: ['PROXY'],
    summary: "Show the agent's PROXY statistics",
    description: 'Statistics of fields indicated in the headers',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      agentNum: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .output(v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMimicAgentAgentNumProtocolMsgProxyGetTrace = os
  .route({
    method: 'GET',
    path: '/mimic/agent/{agentNum}/protocol/msg/proxy/get/trace',
    tags: ['PROXY'],
    summary: "Show the agent's PROXY traffic tracing",
    description: 'Trace 1 means enabled, 0 means not',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      agentNum: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .output(ConfigPROXYSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMimicAgentAgentNumProtocolMsgProxyPortAddPortTargetTargetPort = os
  .route({
    method: 'POST',
    path: '/mimic/agent/{agentNum}/protocol/msg/proxy/port/add/{port}/{target}/{targetPort}',
    tags: ['PROXY'],
    summary: 'Add individual proxy target on the agent and the simulator host',
    description: 'Additional proxy target',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      agentNum: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      port: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      target: v.string(),
      targetPort: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .output(v.string())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMimicAgentAgentNumProtocolMsgProxyPortIsStartedPort = os
  .route({
    method: 'GET',
    path: '/mimic/agent/{agentNum}/protocol/msg/proxy/port/isStarted/{port}',
    tags: ['PROXY'],
    summary: 'Check individual target',
    description: 'Check individual target',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      agentNum: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      port: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .output(v.string())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMimicAgentAgentNumProtocolMsgProxyPortList = os
  .route({
    method: 'GET',
    path: '/mimic/agent/{agentNum}/protocol/msg/proxy/port/list',
    tags: ['PROXY'],
    summary: 'List all proxy targets',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      agentNum: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .output(v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteMimicAgentAgentNumProtocolMsgProxyPortRemovePort = os
  .route({
    method: 'DELETE',
    path: '/mimic/agent/{agentNum}/protocol/msg/proxy/port/remove/{port}',
    tags: ['PROXY'],
    summary: 'Remove individual proxy target on the agent and the simulator host',
    description: 'Remove proxy target',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      agentNum: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      port: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .output(v.string())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putMimicAgentAgentNumProtocolMsgProxyPortStartPort = os
  .route({
    method: 'PUT',
    path: '/mimic/agent/{agentNum}/protocol/msg/proxy/port/start/{port}',
    tags: ['PROXY'],
    summary: 'Start additional target',
    description: 'Start additional target',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      agentNum: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      port: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .output(v.string())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putMimicAgentAgentNumProtocolMsgProxyPortStopPort = os
  .route({
    method: 'PUT',
    path: '/mimic/agent/{agentNum}/protocol/msg/proxy/port/stop/{port}',
    tags: ['PROXY'],
    summary: 'Stop additional target',
    description: 'Stop additional target',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      agentNum: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      port: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .output(v.string())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putMimicAgentAgentNumProtocolMsgProxySetConfigArgumentValue = os
  .route({
    method: 'PUT',
    path: '/mimic/agent/{agentNum}/protocol/msg/proxy/set/config/{argument}/{value}',
    tags: ['PROXY'],
    summary: "Set the agent's PROXY configuration",
    description: "Agent's PROXY configuration with port,rule,prompt,paging_prompt,userdb,keymap",
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      agentNum: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      argument: v.string(),
      value: v.string(),
    }),
  )
  .output(v.string())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putMimicAgentAgentNumProtocolMsgProxySetTraceEnableOrNot = os
  .route({
    method: 'PUT',
    path: '/mimic/agent/{agentNum}/protocol/msg/proxy/set/trace/{enableOrNot}',
    tags: ['PROXY'],
    summary: "Set the agent's PROXY traffic tracing",
    description: '1 to enable, 0 to disable',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      agentNum: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      enableOrNot: v.string(),
    }),
  )
  .output(v.string())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMimicAgentAgentNumProtocolMsgSflowGetArgs = os
  .route({
    method: 'GET',
    path: '/mimic/agent/{agentNum}/protocol/msg/sflow/get/args',
    tags: ['SFLOW'],
    summary: "Show the agent's SFLOW argument structure",
    description: "Agent's SFLOW configuration with port,rule,prompt,paging_prompt,userdb,keymap",
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      agentNum: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMimicAgentAgentNumProtocolMsgSflowGetConfig = os
  .route({
    method: 'GET',
    path: '/mimic/agent/{agentNum}/protocol/msg/sflow/get/config',
    tags: ['SFLOW'],
    summary: "Show the agent's SFLOW configuration",
    description: "Agent's SFLOW configuration with port,rule,prompt,paging_prompt,userdb,keymap",
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      agentNum: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .output(ConfigSFLOWSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMimicAgentAgentNumProtocolMsgSflowGetStatistics = os
  .route({
    method: 'GET',
    path: '/mimic/agent/{agentNum}/protocol/msg/sflow/get/statistics',
    tags: ['SFLOW'],
    summary: "Show the agent's SFLOW statistics",
    description: 'Statistics of fields indicated in the headers',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      agentNum: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .output(v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMimicAgentAgentNumProtocolMsgSflowGetTrace = os
  .route({
    method: 'GET',
    path: '/mimic/agent/{agentNum}/protocol/msg/sflow/get/trace',
    tags: ['SFLOW'],
    summary: "Show the agent's SFLOW traffic tracing",
    description: 'Trace 1 means enabled, 0 means not',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      agentNum: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .output(ConfigSFLOWSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putMimicAgentAgentNumProtocolMsgSflowHalt = os
  .route({
    method: 'PUT',
    path: '/mimic/agent/{agentNum}/protocol/msg/sflow/halt',
    tags: ['SFLOW'],
    summary: 'Halt SFLOW traffic',
    description: 'Halt SFLOW traffic',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      agentNum: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .output(v.string())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putMimicAgentAgentNumProtocolMsgSflowReload = os
  .route({
    method: 'PUT',
    path: '/mimic/agent/{agentNum}/protocol/msg/sflow/reload',
    tags: ['SFLOW'],
    summary: 'Reload SFLOW configuration before resuming traffic',
    description: 'Reload SFLOW configuration before resuming traffic',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      agentNum: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .output(v.string())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putMimicAgentAgentNumProtocolMsgSflowResume = os
  .route({
    method: 'PUT',
    path: '/mimic/agent/{agentNum}/protocol/msg/sflow/resume',
    tags: ['SFLOW'],
    summary: 'Resuming traffic',
    description: 'Resuming traffic',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      agentNum: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .output(v.string())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putMimicAgentAgentNumProtocolMsgSflowSetConfigArgumentValue = os
  .route({
    method: 'PUT',
    path: '/mimic/agent/{agentNum}/protocol/msg/sflow/set/config/{argument}/{value}',
    tags: ['SFLOW'],
    summary: "Set the agent's SFLOW configuration",
    description: "Agent's SFLOW configuration with port,rule,prompt,paging_prompt,userdb,keymap",
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      agentNum: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      argument: v.string(),
      value: v.string(),
    }),
  )
  .output(v.string())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putMimicAgentAgentNumProtocolMsgSflowSetTraceEnableOrNot = os
  .route({
    method: 'PUT',
    path: '/mimic/agent/{agentNum}/protocol/msg/sflow/set/trace/{enableOrNot}',
    tags: ['SFLOW'],
    summary: "Set the agent's SFLOW traffic tracing",
    description: '1 to enable, 0 to disable',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      agentNum: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      enableOrNot: v.string(),
    }),
  )
  .output(v.string())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMimicAgentAgentNumProtocolMsgSnmptcpGetArgs = os
  .route({
    method: 'GET',
    path: '/mimic/agent/{agentNum}/protocol/msg/snmptcp/get/args',
    tags: ['SNMPTCP'],
    summary: "Show the agent's SNMPTCP argument structure",
    description: "Agent's SNMPTCP configuration with port,rule,prompt,paging_prompt,userdb,keymap",
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      agentNum: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMimicAgentAgentNumProtocolMsgSnmptcpGetConfig = os
  .route({
    method: 'GET',
    path: '/mimic/agent/{agentNum}/protocol/msg/snmptcp/get/config',
    tags: ['SNMPTCP'],
    summary: "Show the agent's SNMPTCP configuration",
    description: "Agent's SNMPTCP configuration with port,rule,prompt,paging_prompt,userdb,keymap",
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      agentNum: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .output(ConfigSNMPTCPSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMimicAgentAgentNumProtocolMsgSnmptcpGetStatistics = os
  .route({
    method: 'GET',
    path: '/mimic/agent/{agentNum}/protocol/msg/snmptcp/get/statistics',
    tags: ['SNMPTCP'],
    summary: "Show the agent's SNMPTCP statistics",
    description: 'Statistics of fields indicated in the headers',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      agentNum: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .output(v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMimicAgentAgentNumProtocolMsgSnmptcpGetTrace = os
  .route({
    method: 'GET',
    path: '/mimic/agent/{agentNum}/protocol/msg/snmptcp/get/trace',
    tags: ['SNMPTCP'],
    summary: "Show the agent's SNMPTCP traffic tracing",
    description: 'Trace 1 means enabled, 0 means not',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      agentNum: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .output(ConfigSNMPTCPSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putMimicAgentAgentNumProtocolMsgSnmptcpIpaliasDisableIpaddressPort = os
  .route({
    method: 'PUT',
    path: '/mimic/agent/{agentNum}/protocol/msg/snmptcp/ipalias/disable/{ipaddress}/{port}',
    tags: ['SNMPTCP'],
    summary: 'Disable individual IP aliases on the agent and the simulator host',
    description:
      'By default, the MIMIC SNMPTCP server listens on all the IP addresses (aliases) that are configured for an agent',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      agentNum: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      ipaddress: v.string(),
      port: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .output(v.string())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putMimicAgentAgentNumProtocolMsgSnmptcpIpaliasEnableIpaddressPort = os
  .route({
    method: 'PUT',
    path: '/mimic/agent/{agentNum}/protocol/msg/snmptcp/ipalias/enable/{ipaddress}/{port}',
    tags: ['SNMPTCP'],
    summary: 'Enable individual IP aliases on the agent and the simulator host',
    description:
      'By default, the MIMIC SNMPTCP server listens on all the IP addresses (aliases) that are configured for an agent',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      agentNum: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      ipaddress: v.string(),
      port: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .output(v.string())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMimicAgentAgentNumProtocolMsgSnmptcpIpaliasIsenabledIpaddressPort = os
  .route({
    method: 'GET',
    path: '/mimic/agent/{agentNum}/protocol/msg/snmptcp/ipalias/isenabled/{ipaddress}/{port}',
    tags: ['SNMPTCP'],
    summary: 'Check individual IP aliases on the agent and the simulator host',
    description:
      'By default, the MIMIC SNMPTCP server listens on all the IP addresses (aliases) that are configured for an agent',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      agentNum: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      ipaddress: v.string(),
      port: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .output(v.string())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMimicAgentAgentNumProtocolMsgSnmptcpIpaliasList = os
  .route({
    method: 'GET',
    path: '/mimic/agent/{agentNum}/protocol/msg/snmptcp/ipalias/list',
    tags: ['SNMPTCP'],
    summary: 'List all IP aliases on the agent and the simulator host',
    description:
      'By default, the MIMIC SNMPTCP server listens on all the IP addresses (aliases) that are configured for an agent',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      agentNum: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .output(v.array(IPAliasSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putMimicAgentAgentNumProtocolMsgSnmptcpSetConfigArgumentValue = os
  .route({
    method: 'PUT',
    path: '/mimic/agent/{agentNum}/protocol/msg/snmptcp/set/config/{argument}/{value}',
    tags: ['SNMPTCP'],
    summary: "Set the agent's SNMPTCP configuration",
    description: "Agent's SNMPTCP configuration with port,rule,prompt,paging_prompt,userdb,keymap",
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      agentNum: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      argument: v.string(),
      value: v.string(),
    }),
  )
  .output(v.string())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putMimicAgentAgentNumProtocolMsgSnmptcpSetTraceEnableOrNot = os
  .route({
    method: 'PUT',
    path: '/mimic/agent/{agentNum}/protocol/msg/snmptcp/set/trace/{enableOrNot}',
    tags: ['SNMPTCP'],
    summary: "Set the agent's SNMPTCP traffic tracing",
    description: '1 to enable, 0 to disable',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      agentNum: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      enableOrNot: v.string(),
    }),
  )
  .output(v.string())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMimicAgentAgentNumProtocolMsgSnmpv3AccessAddGroupNamePrefixSecurityModelSecurityLevelContextMatchReadViewWriteViewNotifyView =
  os
    .route({
      method: 'POST',
      path: '/mimic/agent/{agentNum}/protocol/msg/snmpv3/access/add/{groupName}/{prefix}/{securityModel}/{securityLevel}/{contextMatch}/{readView}/{writeView}/{notifyView}',
      tags: ['SNMPv3'],
      summary: 'Adds a new access entry with the specified parameters.',
      description: 'Adds a new access entry with the specified parameters.',
      successDescription: 'successful operation',
    })
    .input(
      v.object({
        agentNum: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        groupName: v.string(),
        prefix: v.string(),
        securityModel: v.string(),
        securityLevel: v.string(),
        contextMatch: v.string(),
        readView: v.string(),
        writeView: v.string(),
        notifyView: v.string(),
      }),
    )
    .output(v.string())
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteMimicAgentAgentNumProtocolMsgSnmpv3AccessClear = os
  .route({
    method: 'DELETE',
    path: '/mimic/agent/{agentNum}/protocol/msg/snmpv3/access/clear',
    tags: ['SNMPv3'],
    summary: 'Clears all access entries.',
    description: 'Clears all access entries.',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      agentNum: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .output(v.string())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteMimicAgentAgentNumProtocolMsgSnmpv3AccessDelAccessName = os
  .route({
    method: 'DELETE',
    path: '/mimic/agent/{agentNum}/protocol/msg/snmpv3/access/del/{accessName}',
    tags: ['SNMPv3'],
    summary: 'Deletes the specified access entry.',
    description: 'Deletes the specified access entry.',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      agentNum: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      accessName: v.string(),
    }),
  )
  .output(v.string())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMimicAgentAgentNumProtocolMsgSnmpv3AccessList = os
  .route({
    method: 'GET',
    path: '/mimic/agent/{agentNum}/protocol/msg/snmpv3/access/list',
    tags: ['SNMPv3'],
    summary: 'Returns the current acccess entries as an array of strings.',
    description: 'Returns the current acccess entries as an array of strings.',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      agentNum: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .output(v.array(v.string()))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMimicAgentAgentNumProtocolMsgSnmpv3GetConfig = os
  .route({
    method: 'GET',
    path: '/mimic/agent/{agentNum}/protocol/msg/snmpv3/get/config',
    tags: ['SNMPv3'],
    summary: 'Returns the SNMPv3 configuration.',
    description: 'Returns the SNMPv3 configuration.',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      agentNum: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .output(ConfigSNMPv3Schema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMimicAgentAgentNumProtocolMsgSnmpv3GetContextEngineid = os
  .route({
    method: 'GET',
    path: '/mimic/agent/{agentNum}/protocol/msg/snmpv3/get/context_engineid',
    tags: ['SNMPv3'],
    summary: 'Retrieves the contextEngineID for the agent instance.',
    description: 'Retrieves the contextEngineID for the agent instance.',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      agentNum: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .output(v.string())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMimicAgentAgentNumProtocolMsgSnmpv3GetEngineboots = os
  .route({
    method: 'GET',
    path: '/mimic/agent/{agentNum}/protocol/msg/snmpv3/get/engineboots',
    tags: ['SNMPv3'],
    summary: 'Retrieves the number of times the agent has been restarted.',
    description: 'Retrieves the number of times the agent has been restarted.',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      agentNum: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .output(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMimicAgentAgentNumProtocolMsgSnmpv3GetEngineid = os
  .route({
    method: 'GET',
    path: '/mimic/agent/{agentNum}/protocol/msg/snmpv3/get/engineid',
    tags: ['SNMPv3'],
    summary: 'For started agents, retrieves the current engineID in use by the snmpv3 module.',
    description:
      'For stopped agents, this operation is meaningless. If not explicitly set by the user then the autogenerated engineID is returned. The format of the engineID is in the familiar hex format, eg. \\x01 23 45 67 89...',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      agentNum: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .output(v.string())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMimicAgentAgentNumProtocolMsgSnmpv3GetEnginetime = os
  .route({
    method: 'GET',
    path: '/mimic/agent/{agentNum}/protocol/msg/snmpv3/get/enginetime',
    tags: ['SNMPv3'],
    summary: 'Retrieves the time in seconds for which the agent has been running.',
    description: 'Retrieves the time in seconds for which the agent has been running.',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      agentNum: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .output(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMimicAgentAgentNumProtocolMsgSnmpv3GroupAddGroupNameSecurityModelSecurityName = os
  .route({
    method: 'POST',
    path: '/mimic/agent/{agentNum}/protocol/msg/snmpv3/group/add/{groupName}/{securityModel}/{securityName}',
    tags: ['SNMPv3'],
    summary: 'Adds a new group entry with the specified parameters.',
    description: 'Adds a new group entry with the specified parameters.',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      agentNum: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      groupName: v.string(),
      securityModel: v.string(),
      securityName: v.string(),
    }),
  )
  .output(v.string())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteMimicAgentAgentNumProtocolMsgSnmpv3GroupClear = os
  .route({
    method: 'DELETE',
    path: '/mimic/agent/{agentNum}/protocol/msg/snmpv3/group/clear',
    tags: ['SNMPv3'],
    summary: 'Clears all group entries.',
    description: 'Clears all group entries.',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      agentNum: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .output(v.string())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteMimicAgentAgentNumProtocolMsgSnmpv3GroupDelGroupName = os
  .route({
    method: 'DELETE',
    path: '/mimic/agent/{agentNum}/protocol/msg/snmpv3/group/del/{groupName}',
    tags: ['SNMPv3'],
    summary: 'Deletes the specified group entry.',
    description: 'Deletes the specified group entry.',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      agentNum: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      groupName: v.string(),
    }),
  )
  .output(v.string())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMimicAgentAgentNumProtocolMsgSnmpv3GroupList = os
  .route({
    method: 'GET',
    path: '/mimic/agent/{agentNum}/protocol/msg/snmpv3/group/list',
    tags: ['SNMPv3'],
    summary: 'Returns the current group entries as an array of strings.',
    description: 'Returns the current group entries as an array of strings.',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      agentNum: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .output(v.array(v.string()))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putMimicAgentAgentNumProtocolMsgSnmpv3SetConfigParameterValue = os
  .route({
    method: 'PUT',
    path: '/mimic/agent/{agentNum}/protocol/msg/snmpv3/set/config/{parameter}/{value}',
    tags: ['SNMPv3'],
    summary: 'Changes the SNMPv3 configuration.',
    description: 'Changes the SNMPv3 configuration.',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      agentNum: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      parameter: v.string(),
      value: v.string(),
    }),
  )
  .output(v.string())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMimicAgentAgentNumProtocolMsgSnmpv3UserAddUserNameSecurityNameAuthProtocolAuthKeyPrivProtocolPrivKey =
  os
    .route({
      method: 'POST',
      path: '/mimic/agent/{agentNum}/protocol/msg/snmpv3/user/add/{userName}/{securityName}/{authProtocol}/{authKey}/{privProtocol}/{privKey}',
      tags: ['SNMPv3'],
      summary: 'Adds a new user entry with the specified parameters.',
      description: 'Adds a new user entry with the specified parameters.',
      successDescription: 'successful operation',
    })
    .input(
      v.object({
        agentNum: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        userName: v.string(),
        securityName: v.string(),
        authProtocol: v.string(),
        authKey: v.string(),
        privProtocol: v.string(),
        privKey: v.string(),
      }),
    )
    .output(v.string())
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteMimicAgentAgentNumProtocolMsgSnmpv3UserClear = os
  .route({
    method: 'DELETE',
    path: '/mimic/agent/{agentNum}/protocol/msg/snmpv3/user/clear',
    tags: ['SNMPv3'],
    summary: 'Clears all user entries.',
    description: 'Clears all user entries.',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      agentNum: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .output(v.string())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteMimicAgentAgentNumProtocolMsgSnmpv3UserDelUserName = os
  .route({
    method: 'DELETE',
    path: '/mimic/agent/{agentNum}/protocol/msg/snmpv3/user/del/{userName}',
    tags: ['SNMPv3'],
    summary: 'Deletes the specified user entry.',
    description: 'Deletes the specified user entry.',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      agentNum: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      userName: v.string(),
    }),
  )
  .output(v.string())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMimicAgentAgentNumProtocolMsgSnmpv3UserList = os
  .route({
    method: 'GET',
    path: '/mimic/agent/{agentNum}/protocol/msg/snmpv3/user/list',
    tags: ['SNMPv3'],
    summary: 'Returns the current user entries as a Tcl list.',
    description: 'Returns the current user entries as a Tcl list.',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      agentNum: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .output(v.array(v.string()))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putMimicAgentAgentNumProtocolMsgSnmpv3UsmSave = os
  .route({
    method: 'PUT',
    path: '/mimic/agent/{agentNum}/protocol/msg/snmpv3/usm/save',
    tags: ['SNMPv3'],
    summary: 'Saves current user settings in the currently loaded USM config file.',
    description: 'Saves current user settings in the currently loaded USM config file.',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      agentNum: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .output(v.array(v.string()))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putMimicAgentAgentNumProtocolMsgSnmpv3UsmSaveasFilename = os
  .route({
    method: 'PUT',
    path: '/mimic/agent/{agentNum}/protocol/msg/snmpv3/usm/saveas/{filename}',
    tags: ['SNMPv3'],
    summary: 'Saves current user settings in the specified USM config file.',
    description: 'Saves current user settings in the specified USM config file.',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      agentNum: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      filename: v.string(),
    }),
  )
  .output(v.array(v.string()))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putMimicAgentAgentNumProtocolMsgSnmpv3VacmSave = os
  .route({
    method: 'PUT',
    path: '/mimic/agent/{agentNum}/protocol/msg/snmpv3/vacm/save',
    tags: ['SNMPv3'],
    summary: 'Saves current group, access, view settings in the currently loaded VACM config file.',
    description:
      'Saves current group, access, view settings in the currently loaded VACM config file.',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      agentNum: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .output(v.array(v.string()))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putMimicAgentAgentNumProtocolMsgSnmpv3VacmSaveasFilename = os
  .route({
    method: 'PUT',
    path: '/mimic/agent/{agentNum}/protocol/msg/snmpv3/vacm/saveas/{filename}',
    tags: ['SNMPv3'],
    summary: 'Saves current group, access, view settings in the specified VACM config file.',
    description: 'Saves current group, access, view settings in the specified VACM config file.',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      agentNum: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      filename: v.string(),
    }),
  )
  .output(v.array(v.string()))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMimicAgentAgentNumProtocolMsgSnmpv3ViewAddViewNameViewTypeSubtreeMask = os
  .route({
    method: 'POST',
    path: '/mimic/agent/{agentNum}/protocol/msg/snmpv3/view/add/{viewName}/{viewType}/{subtree}/{mask}',
    tags: ['SNMPv3'],
    summary: 'Adds a new view entry with the specified parameters.',
    description: 'Adds a new view entry with the specified parameters.',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      agentNum: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      viewName: v.string(),
      viewType: v.string(),
      subtree: v.string(),
      mask: v.string(),
    }),
  )
  .output(v.string())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteMimicAgentAgentNumProtocolMsgSnmpv3ViewClear = os
  .route({
    method: 'DELETE',
    path: '/mimic/agent/{agentNum}/protocol/msg/snmpv3/view/clear',
    tags: ['SNMPv3'],
    summary: 'Clears all view entries.',
    description: 'Clears all view entries.',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      agentNum: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .output(v.string())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteMimicAgentAgentNumProtocolMsgSnmpv3ViewDelViewName = os
  .route({
    method: 'DELETE',
    path: '/mimic/agent/{agentNum}/protocol/msg/snmpv3/view/del/{viewName}',
    tags: ['SNMPv3'],
    summary: 'Deletes the specified view entry.',
    description: 'Deletes the specified view entry.',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      agentNum: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      viewName: v.string(),
    }),
  )
  .output(v.string())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMimicAgentAgentNumProtocolMsgSnmpv3ViewList = os
  .route({
    method: 'GET',
    path: '/mimic/agent/{agentNum}/protocol/msg/snmpv3/view/list',
    tags: ['SNMPv3'],
    summary: 'Returns the current view entries as an array of strings.',
    description: 'Returns the current view entries as an array of strings.',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      agentNum: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .output(v.array(v.string()))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMimicAgentAgentNumProtocolMsgSshGetArgs = os
  .route({
    method: 'GET',
    path: '/mimic/agent/{agentNum}/protocol/msg/ssh/get/args',
    tags: ['SSH'],
    summary: "Show the agent's SSH argument structure",
    description: "Agent's SSH configuration with port,rule,prompt,paging_prompt,userdb,keymap",
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      agentNum: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMimicAgentAgentNumProtocolMsgSshGetConfig = os
  .route({
    method: 'GET',
    path: '/mimic/agent/{agentNum}/protocol/msg/ssh/get/config',
    tags: ['SSH'],
    summary: "Show the agent's SSH configuration",
    description: "Agent's SSH configuration with port,rule,prompt,paging_prompt,userdb,keymap",
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      agentNum: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .output(ConfigSSHSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMimicAgentAgentNumProtocolMsgSshGetStatistics = os
  .route({
    method: 'GET',
    path: '/mimic/agent/{agentNum}/protocol/msg/ssh/get/statistics',
    tags: ['SSH'],
    summary: "Show the agent's SSH statistics",
    description: 'Statistics of fields indicated in the headers',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      agentNum: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .output(v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMimicAgentAgentNumProtocolMsgSshGetTrace = os
  .route({
    method: 'GET',
    path: '/mimic/agent/{agentNum}/protocol/msg/ssh/get/trace',
    tags: ['SSH'],
    summary: "Show the agent's SSH traffic tracing",
    description: 'Trace 1 means enabled, 0 means not',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      agentNum: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .output(ConfigSSHSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putMimicAgentAgentNumProtocolMsgSshIpaliasDisableIpaddressPort = os
  .route({
    method: 'PUT',
    path: '/mimic/agent/{agentNum}/protocol/msg/ssh/ipalias/disable/{ipaddress}/{port}',
    tags: ['SSH'],
    summary: 'Disable individual IP aliases on the agent and the simulator host',
    description:
      'By default, the MIMIC SSH server listens on all the IP addresses (aliases) that are configured for an agent',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      agentNum: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      ipaddress: v.string(),
      port: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .output(v.string())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putMimicAgentAgentNumProtocolMsgSshIpaliasEnableIpaddressPort = os
  .route({
    method: 'PUT',
    path: '/mimic/agent/{agentNum}/protocol/msg/ssh/ipalias/enable/{ipaddress}/{port}',
    tags: ['SSH'],
    summary: 'Enable individual IP aliases on the agent and the simulator host',
    description:
      'By default, the MIMIC SSH server listens on all the IP addresses (aliases) that are configured for an agent',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      agentNum: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      ipaddress: v.string(),
      port: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .output(v.string())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMimicAgentAgentNumProtocolMsgSshIpaliasIsenabledIpaddressPort = os
  .route({
    method: 'GET',
    path: '/mimic/agent/{agentNum}/protocol/msg/ssh/ipalias/isenabled/{ipaddress}/{port}',
    tags: ['SSH'],
    summary: 'Check individual IP aliases on the agent and the simulator host',
    description:
      'By default, the MIMIC SSH server listens on all the IP addresses (aliases) that are configured for an agent',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      agentNum: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      ipaddress: v.string(),
      port: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .output(v.string())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMimicAgentAgentNumProtocolMsgSshIpaliasList = os
  .route({
    method: 'GET',
    path: '/mimic/agent/{agentNum}/protocol/msg/ssh/ipalias/list',
    tags: ['SSH'],
    summary: 'List all IP aliases on the agent and the simulator host',
    description:
      'By default, the MIMIC SSH server listens on all the IP addresses (aliases) that are configured for an agent',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      agentNum: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .output(v.array(IPAliasSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putMimicAgentAgentNumProtocolMsgSshSetConfigArgumentValue = os
  .route({
    method: 'PUT',
    path: '/mimic/agent/{agentNum}/protocol/msg/ssh/set/config/{argument}/{value}',
    tags: ['SSH'],
    summary: "Set the agent's SSH configuration",
    description: "Agent's SSH configuration with port,rule,prompt,paging_prompt,userdb,keymap",
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      agentNum: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      argument: v.string(),
      value: v.string(),
    }),
  )
  .output(v.string())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putMimicAgentAgentNumProtocolMsgSshSetTraceEnableOrNot = os
  .route({
    method: 'PUT',
    path: '/mimic/agent/{agentNum}/protocol/msg/ssh/set/trace/{enableOrNot}',
    tags: ['SSH'],
    summary: "Set the agent's SSH traffic tracing",
    description: '1 to enable, 0 to disable',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      agentNum: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      enableOrNot: v.string(),
    }),
  )
  .output(v.string())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMimicAgentAgentNumProtocolMsgSyslogGetArgs = os
  .route({
    method: 'GET',
    path: '/mimic/agent/{agentNum}/protocol/msg/syslog/get/args',
    tags: ['SYSLOG'],
    summary: "Show the agent's SYSLOG argument structure",
    description: "Agent's SYSLOG configuration with port,rule,prompt,paging_prompt,userdb,keymap",
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      agentNum: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMimicAgentAgentNumProtocolMsgSyslogGetConfig = os
  .route({
    method: 'GET',
    path: '/mimic/agent/{agentNum}/protocol/msg/syslog/get/config',
    tags: ['SYSLOG'],
    summary: "Show the agent's SYSLOG configuration",
    description: "Agent's SYSLOG configuration with port,rule,prompt,paging_prompt,userdb,keymap",
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      agentNum: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .output(ConfigSYSLOGSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMimicAgentAgentNumProtocolMsgSyslogGetStatistics = os
  .route({
    method: 'GET',
    path: '/mimic/agent/{agentNum}/protocol/msg/syslog/get/statistics',
    tags: ['SYSLOG'],
    summary: "Show the agent's SYSLOG statistics",
    description: 'Statistics of fields indicated in the headers',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      agentNum: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .output(v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMimicAgentAgentNumProtocolMsgSyslogGetTrace = os
  .route({
    method: 'GET',
    path: '/mimic/agent/{agentNum}/protocol/msg/syslog/get/trace',
    tags: ['SYSLOG'],
    summary: "Show the agent's SYSLOG traffic tracing",
    description: 'Trace 1 means enabled, 0 means not',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      agentNum: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .output(ConfigSYSLOGSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMimicAgentAgentNumProtocolMsgSyslogGetAttr = os
  .route({
    method: 'GET',
    path: '/mimic/agent/{agentNum}/protocol/msg/syslog/get/{attr}',
    tags: ['SYSLOG'],
    summary: "Show the outgoing message's attributes",
    description: 'Attribute can be server , sequence , separator , hostname , timestamp',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      agentNum: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      attr: v.string(),
    }),
  )
  .output(v.string())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMimicAgentAgentNumProtocolMsgSyslogSendPri = os
  .route({
    method: 'POST',
    path: '/mimic/agent/{agentNum}/protocol/msg/syslog/send/{pri}',
    tags: ['SYSLOG'],
    summary: "Set the agent's SYSLOG traffic tracing",
    description: '1 to enable, 0 to disable',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      agentNum: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      pri: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      hostname: v.optional(v.string()),
      message: v.optional(v.string()),
      separator: v.optional(v.string()),
      sequence: v.optional(v.string()),
      timestamp: v.optional(v.string()),
    }),
  )
  .output(v.string())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putMimicAgentAgentNumProtocolMsgSyslogSetConfigArgumentValue = os
  .route({
    method: 'PUT',
    path: '/mimic/agent/{agentNum}/protocol/msg/syslog/set/config/{argument}/{value}',
    tags: ['SYSLOG'],
    summary: "Set the agent's SYSLOG configuration",
    description: "Agent's SYSLOG configuration with port,rule,prompt,paging_prompt,userdb,keymap",
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      agentNum: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      argument: v.string(),
      value: v.string(),
    }),
  )
  .output(v.string())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putMimicAgentAgentNumProtocolMsgSyslogSetTraceEnableOrNot = os
  .route({
    method: 'PUT',
    path: '/mimic/agent/{agentNum}/protocol/msg/syslog/set/trace/{enableOrNot}',
    tags: ['SYSLOG'],
    summary: "Set the agent's SYSLOG traffic tracing",
    description: '1 to enable, 0 to disable',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      agentNum: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      enableOrNot: v.string(),
    }),
  )
  .output(v.string())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putMimicAgentAgentNumProtocolMsgSyslogSetAttrValue = os
  .route({
    method: 'PUT',
    path: '/mimic/agent/{agentNum}/protocol/msg/syslog/set/{attr}/{value}',
    tags: ['SYSLOG'],
    summary: "Set the outgoing message's attributes",
    description: 'Attribute can be server , sequence , separator , hostname , timestamp',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      agentNum: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      attr: v.string(),
      value: v.string(),
    }),
  )
  .output(v.string())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putMimicAgentAgentNumProtocolMsgTelnetConnectionLogonConnectionIDUserPassword = os
  .route({
    method: 'PUT',
    path: '/mimic/agent/{agentNum}/protocol/msg/telnet/connection/logon/{connectionID}/{user}/{password}',
    tags: ['TELNET'],
    summary: "Changes the connection's current logon.",
    description: 'Logon change allows (hidden) commands for a different access mode to run.',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      agentNum: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      connectionID: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      user: v.string(),
      password: v.string(),
    }),
  )
  .output(v.array(v.string()))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putMimicAgentAgentNumProtocolMsgTelnetConnectionRequestConnectionIDCommand = os
  .route({
    method: 'PUT',
    path: '/mimic/agent/{agentNum}/protocol/msg/telnet/connection/request/{connectionID}/{command}',
    tags: ['TELNET'],
    summary: 'Executes the command asynchronously .',
    description: 'Equivalent of the command typed in by the user.',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      agentNum: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      connectionID: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      command: v.string(),
    }),
  )
  .output(v.array(v.string()))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putMimicAgentAgentNumProtocolMsgTelnetConnectionSignalConnectionIDSignalName = os
  .route({
    method: 'PUT',
    path: '/mimic/agent/{agentNum}/protocol/msg/telnet/connection/signal/{connectionID}/{signalName}',
    tags: ['TELNET'],
    summary: 'Triggers the asynchronous signal event with the specified signal name',
    description: 'Signal name is either connect or idle',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      agentNum: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      connectionID: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      signalName: v.string(),
    }),
  )
  .output(v.array(v.string()))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMimicAgentAgentNumProtocolMsgTelnetGetArgs = os
  .route({
    method: 'GET',
    path: '/mimic/agent/{agentNum}/protocol/msg/telnet/get/args',
    tags: ['TELNET'],
    summary: "Show the agent's TELNET argument structure",
    description: "Agent's TELNET configuration with port,rule,prompt,paging_prompt,userdb,keymap",
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      agentNum: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMimicAgentAgentNumProtocolMsgTelnetGetConfig = os
  .route({
    method: 'GET',
    path: '/mimic/agent/{agentNum}/protocol/msg/telnet/get/config',
    tags: ['TELNET'],
    summary: "Show the agent's TELNET configuration",
    description: "Agent's TELNET configuration with port,rule,prompt,paging_prompt,userdb,keymap",
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      agentNum: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .output(ConfigTELNETSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMimicAgentAgentNumProtocolMsgTelnetGetStatistics = os
  .route({
    method: 'GET',
    path: '/mimic/agent/{agentNum}/protocol/msg/telnet/get/statistics',
    tags: ['TELNET'],
    summary: "Show the agent's TELNET statistics",
    description: 'Statistics of fields indicated in the headers',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      agentNum: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .output(v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMimicAgentAgentNumProtocolMsgTelnetGetTrace = os
  .route({
    method: 'GET',
    path: '/mimic/agent/{agentNum}/protocol/msg/telnet/get/trace',
    tags: ['TELNET'],
    summary: "Show the agent's TELNET traffic tracing",
    description: 'Trace 1 means enabled, 0 means not',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      agentNum: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .output(ConfigTELNETSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putMimicAgentAgentNumProtocolMsgTelnetIpaliasDisableIpaddressPort = os
  .route({
    method: 'PUT',
    path: '/mimic/agent/{agentNum}/protocol/msg/telnet/ipalias/disable/{ipaddress}/{port}',
    tags: ['TELNET'],
    summary: 'Disable individual IP aliases on the agent and the simulator host',
    description:
      'By default, the MIMIC TELNET server listens on all the IP addresses (aliases) that are configured for an agent',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      agentNum: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      ipaddress: v.string(),
      port: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .output(v.string())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putMimicAgentAgentNumProtocolMsgTelnetIpaliasEnableIpaddressPort = os
  .route({
    method: 'PUT',
    path: '/mimic/agent/{agentNum}/protocol/msg/telnet/ipalias/enable/{ipaddress}/{port}',
    tags: ['TELNET'],
    summary: 'Enable individual IP aliases on the agent and the simulator host',
    description:
      'By default, the MIMIC TELNET server listens on all the IP addresses (aliases) that are configured for an agent',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      agentNum: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      ipaddress: v.string(),
      port: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .output(v.string())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMimicAgentAgentNumProtocolMsgTelnetIpaliasIsenabledIpaddressPort = os
  .route({
    method: 'GET',
    path: '/mimic/agent/{agentNum}/protocol/msg/telnet/ipalias/isenabled/{ipaddress}/{port}',
    tags: ['TELNET'],
    summary: 'Check individual IP aliases on the agent and the simulator host',
    description:
      'By default, the MIMIC TELNET server listens on all the IP addresses (aliases) that are configured for an agent',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      agentNum: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      ipaddress: v.string(),
      port: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .output(v.string())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMimicAgentAgentNumProtocolMsgTelnetIpaliasList = os
  .route({
    method: 'GET',
    path: '/mimic/agent/{agentNum}/protocol/msg/telnet/ipalias/list',
    tags: ['TELNET'],
    summary: 'List all IP aliases on the agent and the simulator host',
    description:
      'By default, the MIMIC TELNET server listens on all the IP addresses (aliases) that are configured for an agent',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      agentNum: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .output(v.array(IPAliasSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMimicAgentAgentNumProtocolMsgTelnetServerGetConnections = os
  .route({
    method: 'GET',
    path: '/mimic/agent/{agentNum}/protocol/msg/telnet/server/get/connections',
    tags: ['TELNET'],
    summary: "Show the agent's TELNET connections",
    description: 'IDs of all connected connections',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      agentNum: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .output(v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMimicAgentAgentNumProtocolMsgTelnetServerGetKeymap = os
  .route({
    method: 'GET',
    path: '/mimic/agent/{agentNum}/protocol/msg/telnet/server/get/keymap',
    tags: ['TELNET'],
    summary: "Show the agent's TELNET keymap file name",
    description: 'Keymap file name',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      agentNum: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .output(v.array(v.string()))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMimicAgentAgentNumProtocolMsgTelnetServerGetRulesdb = os
  .route({
    method: 'GET',
    path: '/mimic/agent/{agentNum}/protocol/msg/telnet/server/get/rulesdb',
    tags: ['TELNET'],
    summary: "Show the agent's TELNET rules db file name",
    description: 'Rules db file name',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      agentNum: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .output(v.array(v.string()))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMimicAgentAgentNumProtocolMsgTelnetServerGetState = os
  .route({
    method: 'GET',
    path: '/mimic/agent/{agentNum}/protocol/msg/telnet/server/get/state',
    tags: ['TELNET'],
    summary: "Show the agent's TELNET server state",
    description: 'Return 1 means accepting connections, 0 not',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      agentNum: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .output(v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMimicAgentAgentNumProtocolMsgTelnetServerGetUserdb = os
  .route({
    method: 'GET',
    path: '/mimic/agent/{agentNum}/protocol/msg/telnet/server/get/userdb',
    tags: ['TELNET'],
    summary: "Show the agent's TELNET user db file name",
    description: 'User db file name',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      agentNum: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .output(v.array(v.string()))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMimicAgentAgentNumProtocolMsgTelnetServerGetUsers = os
  .route({
    method: 'GET',
    path: '/mimic/agent/{agentNum}/protocol/msg/telnet/server/get/users',
    tags: ['TELNET'],
    summary: "Show the agent's TELNET users",
    description: 'List of users',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      agentNum: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .output(v.array(TelnetUserSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putMimicAgentAgentNumProtocolMsgTelnetSetConfigArgumentValue = os
  .route({
    method: 'PUT',
    path: '/mimic/agent/{agentNum}/protocol/msg/telnet/set/config/{argument}/{value}',
    tags: ['TELNET'],
    summary: "Set the agent's TELNET configuration",
    description: "Agent's TELNET configuration with port,rule,prompt,paging_prompt,userdb,keymap",
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      agentNum: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      argument: v.string(),
      value: v.string(),
    }),
  )
  .output(v.string())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putMimicAgentAgentNumProtocolMsgTelnetSetTraceEnableOrNot = os
  .route({
    method: 'PUT',
    path: '/mimic/agent/{agentNum}/protocol/msg/telnet/set/trace/{enableOrNot}',
    tags: ['TELNET'],
    summary: "Set the agent's TELNET traffic tracing",
    description: '1 to enable, 0 to disable',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      agentNum: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      enableOrNot: v.string(),
    }),
  )
  .output(v.string())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMimicAgentAgentNumProtocolMsgTftpGetArgs = os
  .route({
    method: 'GET',
    path: '/mimic/agent/{agentNum}/protocol/msg/tftp/get/args',
    tags: ['TFTP'],
    summary: "Show the agent's TFTP argument structure",
    description: "Agent's TFTP configuration with port,rule,prompt,paging_prompt,userdb,keymap",
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      agentNum: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMimicAgentAgentNumProtocolMsgTftpGetConfig = os
  .route({
    method: 'GET',
    path: '/mimic/agent/{agentNum}/protocol/msg/tftp/get/config',
    tags: ['TFTP'],
    summary: "Show the agent's TFTP configuration",
    description: "Agent's TFTP configuration",
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      agentNum: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .output(ConfigTFTPSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMimicAgentAgentNumProtocolMsgTftpGetStatistics = os
  .route({
    method: 'GET',
    path: '/mimic/agent/{agentNum}/protocol/msg/tftp/get/statistics',
    tags: ['TFTP'],
    summary: "Show the agent's TFTP statistics",
    description: 'Statistics of fields indicated in the headers',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      agentNum: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .output(v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMimicAgentAgentNumProtocolMsgTftpGetTrace = os
  .route({
    method: 'GET',
    path: '/mimic/agent/{agentNum}/protocol/msg/tftp/get/trace',
    tags: ['TFTP'],
    summary: "Show the agent's TFTP traffic tracing",
    description: 'Trace 1 means enabled, 0 means not',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      agentNum: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .output(ConfigTFTPSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMimicAgentAgentNumProtocolMsgTftpSessionReadServerSrcfile = os
  .route({
    method: 'POST',
    path: '/mimic/agent/{agentNum}/protocol/msg/tftp/session/read/server/{srcfile}',
    tags: ['TFTP'],
    summary: 'Create a read session to download srcfile from server',
    description: 'Session ID is returned',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      agentNum: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      srcfile: v.string(),
    }),
  )
  .output(v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMimicAgentAgentNumProtocolMsgTftpSessionWriteServerSrcfile = os
  .route({
    method: 'POST',
    path: '/mimic/agent/{agentNum}/protocol/msg/tftp/session/write/server/{srcfile}',
    tags: ['TFTP'],
    summary: 'Create a read session to upload srcfile to server',
    description: 'Session ID is returned',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      agentNum: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      srcfile: v.string(),
    }),
  )
  .output(v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putMimicAgentAgentNumProtocolMsgTftpSetConfigArgumentValue = os
  .route({
    method: 'PUT',
    path: '/mimic/agent/{agentNum}/protocol/msg/tftp/set/config/{argument}/{value}',
    tags: ['TFTP'],
    summary: "Set the agent's TFTP configuration",
    description: "Agent's TFTP configuration",
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      agentNum: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      argument: v.string(),
      value: v.string(),
    }),
  )
  .output(v.string())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putMimicAgentAgentNumProtocolMsgTftpSetTraceEnableOrNot = os
  .route({
    method: 'PUT',
    path: '/mimic/agent/{agentNum}/protocol/msg/tftp/set/trace/{enableOrNot}',
    tags: ['TFTP'],
    summary: "Set the agent's TFTP traffic tracing",
    description: '1 to enable, 0 to disable',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      agentNum: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      enableOrNot: v.string(),
    }),
  )
  .output(v.string())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMimicAgentAgentNumProtocolMsgTftpSessionIDGetParameter = os
  .route({
    method: 'GET',
    path: '/mimic/agent/{agentNum}/protocol/msg/tftp/{sessionID}/get/{parameter}',
    tags: ['TFTP'],
    summary: 'Show a parameter of a TFTP sesssion',
    description: 'Parameter is server , port , or dstfile',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      agentNum: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      sessionID: v.string(),
      parameter: v.string(),
    }),
  )
  .output(v.string())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putMimicAgentAgentNumProtocolMsgTftpSessionIDSetParameterValue = os
  .route({
    method: 'PUT',
    path: '/mimic/agent/{agentNum}/protocol/msg/tftp/{sessionID}/set/{parameter}/{value}',
    tags: ['TFTP'],
    summary: 'Set a parameter of a TFTP sesssion',
    description: 'Parameter is server , port , or dstfile',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      agentNum: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      sessionID: v.string(),
      parameter: v.string(),
      value: v.string(),
    }),
  )
  .output(v.string())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putMimicAgentAgentNumProtocolMsgTftpSessionIDStart = os
  .route({
    method: 'PUT',
    path: '/mimic/agent/{agentNum}/protocol/msg/tftp/{sessionID}/start',
    tags: ['TFTP'],
    summary: 'Start a TFTP sesssion',
    description: 'Start uploading or downloading the file',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      agentNum: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      sessionID: v.string(),
    }),
  )
  .output(v.string())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMimicAgentAgentNumProtocolMsgTftpSessionIDStatus = os
  .route({
    method: 'GET',
    path: '/mimic/agent/{agentNum}/protocol/msg/tftp/{sessionID}/status',
    tags: ['TFTP'],
    summary: "Check a TFTP sesssion's status",
    description: 'Status includes running state, bytes transfered, and time elapsed',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      agentNum: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      sessionID: v.string(),
    }),
  )
  .output(v.string())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putMimicAgentAgentNumProtocolMsgTftpSessionIDStop = os
  .route({
    method: 'PUT',
    path: '/mimic/agent/{agentNum}/protocol/msg/tftp/{sessionID}/stop',
    tags: ['TFTP'],
    summary: 'Stop a TFTP sesssion',
    description: 'Stop uploading or downloading the file',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      agentNum: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      sessionID: v.string(),
    }),
  )
  .output(v.string())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMimicAgentAgentNumProtocolMsgTodGetArgs = os
  .route({
    method: 'GET',
    path: '/mimic/agent/{agentNum}/protocol/msg/tod/get/args',
    tags: ['TOD'],
    summary: "Show the agent's TOD argument structure",
    description: "Agent's TOD configuration",
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      agentNum: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMimicAgentAgentNumProtocolMsgTodGetConfig = os
  .route({
    method: 'GET',
    path: '/mimic/agent/{agentNum}/protocol/msg/tod/get/config',
    tags: ['TOD'],
    summary: "Show the agent's TOD configuration",
    description: "Agent's TOD configuration",
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      agentNum: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .output(ConfigTODSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMimicAgentAgentNumProtocolMsgTodGetStatistics = os
  .route({
    method: 'GET',
    path: '/mimic/agent/{agentNum}/protocol/msg/tod/get/statistics',
    tags: ['TOD'],
    summary: "Show the agent's TOD statistics",
    description: 'Statistics of fields indicated in the headers',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      agentNum: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .output(v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMimicAgentAgentNumProtocolMsgTodGetTrace = os
  .route({
    method: 'GET',
    path: '/mimic/agent/{agentNum}/protocol/msg/tod/get/trace',
    tags: ['TOD'],
    summary: "Show the agent's TOD traffic tracing",
    description: 'Trace 1 means enabled, 0 means not',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      agentNum: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .output(ConfigTODSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMimicAgentAgentNumProtocolMsgTodGettimeServerServerAddrPortPortNumScriptScriptNameTimeoutTimeSecRetriesNumRetries =
  os
    .route({
      method: 'GET',
      path: '/mimic/agent/{agentNum}/protocol/msg/tod/gettime/server/{serverAddr}/port/{portNum}/script/{scriptName}/timeout/{timeSec}/retries/{numRetries}',
      tags: ['TOD'],
      summary: 'Retrieve TOD time',
      description: 'Retrive time from server',
      successDescription: 'successful operation',
    })
    .input(
      v.object({
        agentNum: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        serverAddr: v.string(),
        portNum: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        scriptName: v.string(),
        timeSec: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        numRetries: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    )
    .output(v.array(v.string()))
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putMimicAgentAgentNumProtocolMsgTodSetConfigArgumentValue = os
  .route({
    method: 'PUT',
    path: '/mimic/agent/{agentNum}/protocol/msg/tod/set/config/{argument}/{value}',
    tags: ['TOD'],
    summary: "Set the agent's TOD configuration",
    description: "Agent's TOD configuration with port,rule,prompt,paging_prompt,userdb,keymap",
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      agentNum: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      argument: v.string(),
      value: v.string(),
    }),
  )
  .output(v.string())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putMimicAgentAgentNumProtocolMsgTodSetTraceEnableOrNot = os
  .route({
    method: 'PUT',
    path: '/mimic/agent/{agentNum}/protocol/msg/tod/set/trace/{enableOrNot}',
    tags: ['TOD'],
    summary: "Set the agent's TOD traffic tracing",
    description: '1 to enable, 0 to disable',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      agentNum: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      enableOrNot: v.string(),
    }),
  )
  .output(v.string())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMimicAgentAgentNumProtocolMsgWebGetArgs = os
  .route({
    method: 'GET',
    path: '/mimic/agent/{agentNum}/protocol/msg/web/get/args',
    tags: ['WEB'],
    summary: "Show the agent's WEB argument structure",
    description: "Agent's WEB configuration with port,rule,prompt,paging_prompt,userdb,keymap",
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      agentNum: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMimicAgentAgentNumProtocolMsgWebGetConfig = os
  .route({
    method: 'GET',
    path: '/mimic/agent/{agentNum}/protocol/msg/web/get/config',
    tags: ['WEB'],
    summary: "Show the agent's WEB configuration",
    description: "Agent's WEB configuration with port,rule,prompt,paging_prompt,userdb,keymap",
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      agentNum: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .output(ConfigWEBSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMimicAgentAgentNumProtocolMsgWebGetStatistics = os
  .route({
    method: 'GET',
    path: '/mimic/agent/{agentNum}/protocol/msg/web/get/statistics',
    tags: ['WEB'],
    summary: "Show the agent's WEB statistics",
    description: 'Statistics of fields indicated in the headers',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      agentNum: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .output(v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMimicAgentAgentNumProtocolMsgWebGetTrace = os
  .route({
    method: 'GET',
    path: '/mimic/agent/{agentNum}/protocol/msg/web/get/trace',
    tags: ['WEB'],
    summary: "Show the agent's WEB traffic tracing",
    description: 'Trace 1 means enabled, 0 means not',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      agentNum: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .output(ConfigWEBSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMimicAgentAgentNumProtocolMsgWebPortAddPort = os
  .route({
    method: 'POST',
    path: '/mimic/agent/{agentNum}/protocol/msg/web/port/add/{port}',
    tags: ['WEB'],
    summary: "Add the agent's WEB port",
    description: 'Add port',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      agentNum: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      port: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .output(v.string())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMimicAgentAgentNumProtocolMsgWebPortExistsPort = os
  .route({
    method: 'GET',
    path: '/mimic/agent/{agentNum}/protocol/msg/web/port/exists/{port}',
    tags: ['WEB'],
    summary: "Show the agent's WEB port",
    description: 'Check the port. 1 means existing, 0 means not',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      agentNum: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      port: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .output(v.array(v.string()))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteMimicAgentAgentNumProtocolMsgWebPortRemovePort = os
  .route({
    method: 'DELETE',
    path: '/mimic/agent/{agentNum}/protocol/msg/web/port/remove/{port}',
    tags: ['WEB'],
    summary: "Remove the agent's WEB port",
    description: 'Remove port',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      agentNum: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      port: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .output(v.string())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putMimicAgentAgentNumProtocolMsgWebPortSetPortProtocolVersion = os
  .route({
    method: 'PUT',
    path: '/mimic/agent/{agentNum}/protocol/msg/web/port/set/{port}/{protocol}/{version}',
    tags: ['WEB'],
    summary: "Set the agent's WEB port attribute",
    description: 'Set port',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      agentNum: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      port: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      protocol: v.string(),
      version: v.string(),
    }),
  )
  .output(v.string())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putMimicAgentAgentNumProtocolMsgWebPortStartPort = os
  .route({
    method: 'PUT',
    path: '/mimic/agent/{agentNum}/protocol/msg/web/port/start/{port}',
    tags: ['WEB'],
    summary: "Start the agent's WEB port",
    description: 'Start port',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      agentNum: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      port: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .output(v.string())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putMimicAgentAgentNumProtocolMsgWebPortStopPort = os
  .route({
    method: 'PUT',
    path: '/mimic/agent/{agentNum}/protocol/msg/web/port/stop/{port}',
    tags: ['WEB'],
    summary: "Stop the agent's WEB port",
    description: 'Stop port',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      agentNum: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      port: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .output(v.string())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putMimicAgentAgentNumProtocolMsgWebSetConfigArgumentValue = os
  .route({
    method: 'PUT',
    path: '/mimic/agent/{agentNum}/protocol/msg/web/set/config/{argument}/{value}',
    tags: ['WEB'],
    summary: "Set the agent's WEB configuration",
    description: "Agent's WEB configuration with port,rule,prompt,paging_prompt,userdb,keymap",
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      agentNum: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      argument: v.string(),
      value: v.string(),
    }),
  )
  .output(v.string())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putMimicAgentAgentNumProtocolMsgWebSetTraceEnableOrNot = os
  .route({
    method: 'PUT',
    path: '/mimic/agent/{agentNum}/protocol/msg/web/set/trace/{enableOrNot}',
    tags: ['WEB'],
    summary: "Set the agent's WEB traffic tracing",
    description: '1 to enable, 0 to disable',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      agentNum: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      enableOrNot: v.string(),
    }),
  )
  .output(v.string())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMimicAgentAgentNumProtocolProtGetConfig = os
  .route({
    method: 'GET',
    path: '/mimic/agent/{agentNum}/protocol/{prot}/get/config',
    tags: ['Agent'],
    summary: "Returns the protocol's configuration.",
    description: "Returns the protocol's configuration.",
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      agentNum: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      prot: v.string(),
    }),
  )
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putMimicAgentAgentNumReload = os
  .route({
    method: 'PUT',
    path: '/mimic/agent/{agentNum}/reload',
    tags: ['Agent'],
    summary: 'Reload the current agent.',
    description:
      'This only works for halted agents. The net effect is the same as restarting an agent (ie. stop, start, halt), but without disconnecting the network (and thus existing connections).',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      agentNum: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .output(v.string())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteMimicAgentAgentNumRemove = os
  .route({
    method: 'DELETE',
    path: '/mimic/agent/{agentNum}/remove',
    tags: ['Agent'],
    summary: 'Remove the current agent.',
    description:
      'For speed, this operation will complete asynchronously. The same synchronization considerations apply as in /mimic/agent/start.',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      agentNum: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .output(v.string())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putMimicAgentAgentNumResume = os
  .route({
    method: 'PUT',
    path: '/mimic/agent/{agentNum}/resume',
    tags: ['Agent'],
    summary: 'Resume the current agent.',
    description: 'Resume the current agent.',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      agentNum: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .output(v.string())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putMimicAgentAgentNumSave = os
  .route({
    method: 'PUT',
    path: '/mimic/agent/{agentNum}/save',
    tags: ['Agent'],
    summary: 'Save agent MIB values.',
    description: 'Save agent MIB values.',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      agentNum: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .output(v.string())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putMimicAgentAgentNumSetDelayDelay = os
  .route({
    method: 'PUT',
    path: '/mimic/agent/{agentNum}/set/delay/{delay}',
    tags: ['Agent'],
    summary: 'one-way transit delay in msec',
    description: 'The minimum granularity is 10 msec.',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      agentNum: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      delay: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .output(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putMimicAgentAgentNumSetDropsDrops = os
  .route({
    method: 'PUT',
    path: '/mimic/agent/{agentNum}/set/drops/{drops}',
    tags: ['Agent'],
    summary: 'drop rate (every N-th PDU)',
    description: '0 means no drops',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      agentNum: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      drops: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .output(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putMimicAgentAgentNumSetHostHost = os
  .route({
    method: 'PUT',
    path: '/mimic/agent/{agentNum}/set/host/{host}',
    tags: ['Agent'],
    summary: 'host address of the agent.',
    description:
      'Currently, only IPv4 addresses are allowed as the main address of the agent, but both IPv4 and IPv6 addresses are allowed as IP aliases for the agent.',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      agentNum: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      host: v.string(),
    }),
  )
  .output(v.string())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putMimicAgentAgentNumSetInformTimeoutInformTimeout = os
  .route({
    method: 'PUT',
    path: '/mimic/agent/{agentNum}/set/inform_timeout/{inform_timeout}',
    tags: ['Agent'],
    summary: 'timeout in seconds for retransmitting INFORM PDUs',
    description:
      'The agent will retransmit INFORM PDUs at this interval until it has received a reply from the manager.',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      agentNum: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      inform_timeout: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .output(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putMimicAgentAgentNumSetInterfaceInterface = os
  .route({
    method: 'PUT',
    path: '/mimic/agent/{agentNum}/set/interface/{interface}',
    tags: ['Agent'],
    summary: 'network interface card for the agent',
    description: 'network interface card for the agent',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      agentNum: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      interface: v.string(),
    }),
  )
  .output(v.string())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putMimicAgentAgentNumSetMaskMask = os
  .route({
    method: 'PUT',
    path: '/mimic/agent/{agentNum}/set/mask/{mask}',
    tags: ['Agent'],
    summary: 'subnet mask of the agent.',
    description: 'subnet mask of the agent.',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      agentNum: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      mask: v.string(),
    }),
  )
  .output(v.string())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putMimicAgentAgentNumSetMibs = os
  .route({
    method: 'PUT',
    path: '/mimic/agent/{agentNum}/set/mibs',
    tags: ['Agent'],
    summary: 'set of MIBs, simulations and scenarios',
    description: 'set of MIBs, simulations and scenarios',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      agentNum: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .output(v.string())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putMimicAgentAgentNumSetOiddirOiddir = os
  .route({
    method: 'PUT',
    path: '/mimic/agent/{agentNum}/set/oiddir/{oiddir}',
    tags: ['Agent'],
    summary: 'MIB directory of the agent.',
    description: 'MIB directory of the agent.',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      agentNum: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      oiddir: v.string(),
    }),
  )
  .output(v.string())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putMimicAgentAgentNumSetOwnerOwner = os
  .route({
    method: 'PUT',
    path: '/mimic/agent/{agentNum}/set/owner/{owner}',
    tags: ['Agent'],
    summary: 'owner of the agent',
    description: 'owner of the agent',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      agentNum: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      owner: v.string(),
    }),
  )
  .output(v.string())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putMimicAgentAgentNumSetPdusizePdusize = os
  .route({
    method: 'PUT',
    path: '/mimic/agent/{agentNum}/set/pdusize/{pdusize}',
    tags: ['Agent'],
    summary: 'maximum PDU size',
    description: 'The limit for this configurable is 65536',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      agentNum: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      pdusize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .output(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putMimicAgentAgentNumSetPortPort = os
  .route({
    method: 'PUT',
    path: '/mimic/agent/{agentNum}/set/port/{port}',
    tags: ['Agent'],
    summary: 'port number',
    description: 'port number',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      agentNum: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      port: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .output(v.string())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putMimicAgentAgentNumSetPrivdirPrivdir = os
  .route({
    method: 'PUT',
    path: '/mimic/agent/{agentNum}/set/privdir/{privdir}',
    tags: ['Agent'],
    summary: 'private directory of the agent.',
    description: 'private directory of the agent.',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      agentNum: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      privdir: v.string(),
    }),
  )
  .output(v.string())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putMimicAgentAgentNumSetProtocol = os
  .route({
    method: 'PUT',
    path: '/mimic/agent/{agentNum}/set/protocol',
    tags: ['Agent'],
    summary: 'protocols supported by agent as a comma-separated list',
    description: 'protocols supported by agent as a comma-separated list',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      agentNum: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .output(v.array(v.pipe(v.number(), v.integer())))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putMimicAgentAgentNumSetReadRead = os
  .route({
    method: 'PUT',
    path: '/mimic/agent/{agentNum}/set/read/{read}',
    tags: ['Agent'],
    summary: 'read community string',
    description: 'read community string',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      agentNum: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      read: v.string(),
    }),
  )
  .output(v.string())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putMimicAgentAgentNumSetStartStart = os
  .route({
    method: 'PUT',
    path: '/mimic/agent/{agentNum}/set/start/{start}',
    tags: ['Agent'],
    summary: 'relative start time',
    description: 'relative start time',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      agentNum: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      start: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .output(v.string())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putMimicAgentAgentNumSetTraceTrace = os
  .route({
    method: 'PUT',
    path: '/mimic/agent/{agentNum}/set/trace/{trace}',
    tags: ['Agent'],
    summary: 'SNMP PDU tracing',
    description: 'SNMP PDU tracing',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      agentNum: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      trace: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .output(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putMimicAgentAgentNumSetValidateValidate = os
  .route({
    method: 'PUT',
    path: '/mimic/agent/{agentNum}/set/validate/{validate}',
    tags: ['Agent'],
    summary: 'SNMP SET validation policy',
    description:
      'Is a bitmask in which with the following bits (from LSB) check for type, length, range, access. A default value of 65535 does all validation checking.',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      agentNum: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      validate: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .output(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putMimicAgentAgentNumSetWriteWrite = os
  .route({
    method: 'PUT',
    path: '/mimic/agent/{agentNum}/set/write/{write}',
    tags: ['Agent'],
    summary: 'write community string',
    description: 'write community string',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      agentNum: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      write: v.string(),
    }),
  )
  .output(v.string())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putMimicAgentAgentNumStart = os
  .route({
    method: 'PUT',
    path: '/mimic/agent/{agentNum}/start',
    tags: ['Agent'],
    summary: 'Start the current agent.',
    description:
      "For speed, this operation will complete asynchronously. A successful return from this command means the starting of the agent is in progress. If you need to rely on the agent to have completed startup, you should wait for it's state to become RUNNING.",
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      agentNum: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .output(v.string())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putMimicAgentAgentNumStop = os
  .route({
    method: 'PUT',
    path: '/mimic/agent/{agentNum}/stop',
    tags: ['Agent'],
    summary: "Show the agent's primary IP address",
    description: 'Agent primary IP address',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      agentNum: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .output(v.string())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putMimicAgentAgentNumStoreCopyOtherAgent = os
  .route({
    method: 'PUT',
    path: '/mimic/agent/{agentNum}/store/copy/{otherAgent}',
    tags: ['Agent'],
    summary: 'This command copies the variable store from the other agent to this agent.',
    description: 'This command copies the variable store from the other agent to this agent.',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      agentNum: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      otherAgent: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .output(v.string())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMimicAgentAgentNumStoreExistsVar = os
  .route({
    method: 'GET',
    path: '/mimic/agent/{agentNum}/store/exists/{var}',
    tags: ['Agent'],
    summary:
      'This command can be used as a predicate to ascertain the existence of a given variable.',
    description: 'It returns "1" if the variable exists, else "0".',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      agentNum: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      var: v.string(),
    }),
  )
  .output(v.string())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMimicAgentAgentNumStoreGetVar = os
  .route({
    method: 'GET',
    path: '/mimic/agent/{agentNum}/store/get/{var}',
    tags: ['Agent'],
    summary: 'Fetches the value associated with a variable.',
    description: 'The value will be returned as a string (like all Tcl values).',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      agentNum: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      var: v.string(),
    }),
  )
  .output(v.string())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMimicAgentAgentNumStoreList = os
  .route({
    method: 'GET',
    path: '/mimic/agent/{agentNum}/store/list',
    tags: ['Agent'],
    summary: 'This command will return the list of variables in the said scope.',
    description:
      'The list will be a Tcl format list with curly braces "{}" around each list element. These elements in turn are space separated.',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      agentNum: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .output(v.array(v.string()))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putMimicAgentAgentNumStoreLreplaceVarIndex = os
  .route({
    method: 'PUT',
    path: '/mimic/agent/{agentNum}/store/lreplace/{var}/{index}',
    tags: ['Agent'],
    summary:
      'These commands treat the variable as a list, and allow to replace an entry in the list at the specified index with the specified value. The variable has to already exist.',
    description:
      'These commands treat the variable as a list, and allow to replace an entry in the list at the specified index with the specified value. The variable has to already exist.',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      agentNum: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      var: v.string(),
      index: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .output(v.string())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMimicAgentAgentNumStorePersistsVar = os
  .route({
    method: 'GET',
    path: '/mimic/agent/{agentNum}/store/persists/{var}',
    tags: ['Agent'],
    summary:
      'This command can be used as a predicate to ascertain the persistence of a given variable.',
    description: 'It returns "1" if the variable is persistent, else "0".',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      agentNum: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      var: v.string(),
    }),
  )
  .output(v.string())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putMimicAgentAgentNumStoreSetVarPersist = os
  .route({
    method: 'PUT',
    path: '/mimic/agent/{agentNum}/store/set/{var}/{persist}',
    tags: ['Agent'],
    summary: 'These commands allow the creation of a new variable, or changing an existing value.',
    description:
      "The append sub-command will append the value to an existing variable, or create a new one. The set sub-command will overwrite an existing variable, or create a new one. The optional persist flag can be used to indicate if the variable is to be persistent as described above. By default a value of '0' will be implied for the persist flag. To avoid mistakes, for existing variables the persist flag can only be set. If you want to reset it, you first need to unset the variable.",
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      agentNum: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      var: v.string(),
      persist: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .output(v.string())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putMimicAgentAgentNumStoreUnsetVar = os
  .route({
    method: 'PUT',
    path: '/mimic/agent/{agentNum}/store/unset/{var}',
    tags: ['Agent'],
    summary: 'Deletes a variable which is currently defined.',
    description: 'This will cleanup persistent variables if needed',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      agentNum: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      var: v.string(),
    }),
  )
  .output(v.string())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMimicAgentAgentNumTimerScriptAddScriptIntervalArg = os
  .route({
    method: 'POST',
    path: '/mimic/agent/{agentNum}/timer/script/add/{script}/{interval}/{arg}',
    tags: ['Agent'],
    summary:
      'Add a new timer script to be executed at specified interval (in msec) with the specified argument.',
    description:
      'Add a new timer script to be executed at specified interval (in msec) with the specified argument.',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      agentNum: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      script: v.string(),
      interval: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      arg: v.string(),
    }),
  )
  .output(v.string())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteMimicAgentAgentNumTimerScriptDeleteScriptIntervalArg = os
  .route({
    method: 'DELETE',
    path: '/mimic/agent/{agentNum}/timer/script/delete/{script}/{interval}/{arg}',
    tags: ['Agent'],
    summary: 'Remove a timer script from the execution list.',
    description:
      'The first scheduled script that matches the script name, and optionally the interval and argument will be deleted.',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      agentNum: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      script: v.string(),
      interval: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      arg: v.string(),
    }),
  )
  .output(v.string())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMimicAgentAgentNumTimerScriptList = os
  .route({
    method: 'GET',
    path: '/mimic/agent/{agentNum}/timer/script/list',
    tags: ['Agent'],
    summary: 'List the timer scripts currently running along with the their intervals.',
    description:
      'The command mimic timer script list lists global timer scripts, the command /mimic/timer/script/{agentNum}/list is the per-agent equivalent NOTE Global timer scripts run globally but within them you can address individual agents using {agentNum}. To schedule timerscripts for an individual agent, use /mimic/timer/script/{agentNum}.',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      agentNum: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .output(v.array(TimerScriptSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMimicAgentAgentNumTrapConfigAddIPPort = os
  .route({
    method: 'POST',
    path: '/mimic/agent/{agentNum}/trap/config/add/{IP}/{port}',
    tags: ['Agent'],
    summary: 'Add a trap destination to the set of destinations.',
    description: 'Add a trap destination to the set of destinations.',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      agentNum: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      IP: v.string(),
      port: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .output(v.string())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteMimicAgentAgentNumTrapConfigDeleteIPPort = os
  .route({
    method: 'DELETE',
    path: '/mimic/agent/{agentNum}/trap/config/delete/{IP}/{port}',
    tags: ['Agent'],
    summary: 'Remove a trap destination from the set of destinations.',
    description: 'Remove a trap destination from the set of destinations.',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      agentNum: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      IP: v.string(),
      port: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .output(v.string())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMimicAgentAgentNumTrapConfigList = os
  .route({
    method: 'GET',
    path: '/mimic/agent/{agentNum}/trap/config/list',
    tags: ['Agent'],
    summary: 'List the set of trap destinations for this agent instance.',
    description:
      'Each trap destination is identified with an IP address and a port number. The default port number is the standard SNMP trap port 162.',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      agentNum: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .output(v.array(TrapDestSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMimicAgentAgentNumTrapList = os
  .route({
    method: 'GET',
    path: '/mimic/agent/{agentNum}/trap/list',
    tags: ['Agent'],
    summary: 'List the outstanding asynchronous traps for this agent instance.',
    description: 'List the outstanding asynchronous traps for this agent instance.',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      agentNum: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .output(v.pipe(v.array(v.string()), v.description('array of OID or Object strings')))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMimicAgentAgentNumValueAddObjectInstance = os
  .route({
    method: 'POST',
    path: '/mimic/agent/{agentNum}/value/add/{object}/{instance}',
    tags: ['Valuespace'],
    summary: 'Add an entry to a table.',
    description:
      'The object needs to specify the MIB object with the INDEX clause, usually an object whose name ends with Entry.',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      agentNum: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      object: v.string(),
      instance: v.string(),
    }),
  )
  .output(v.string())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMimicAgentAgentNumValueEvalObjectInstance = os
  .route({
    method: 'GET',
    path: '/mimic/agent/{agentNum}/value/eval/{object}/{instance}',
    tags: ['Valuespace'],
    summary:
      'Evaluate the values of the specified instance instance for each specified MIB object object and return it as it would through SNMP requests.',
    description:
      'Evaluate the values of the specified instance instance for each specified MIB object object and return it as it would through SNMP requests.',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      agentNum: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      object: v.string(),
      instance: v.string(),
    }),
  )
  .output(v.string())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMimicAgentAgentNumValueGetObjectInstanceVariable = os
  .route({
    method: 'GET',
    path: '/mimic/agent/{agentNum}/value/get/{object}/{instance}/{variable}',
    tags: ['Valuespace'],
    summary: 'Get a variable in the Value Space.',
    description: 'Get a variable in the Value Space.',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      agentNum: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      object: v.string(),
      instance: v.string(),
      variable: v.string(),
    }),
  )
  .output(v.string())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMimicAgentAgentNumValueInfoObject = os
  .route({
    method: 'GET',
    path: '/mimic/agent/{agentNum}/value/info/{object}',
    tags: ['Valuespace'],
    summary:
      'Return the syntactical information for the specified object, such as type, size, range, enumerations, and ACCESS.',
    description:
      'Return the syntactical information for the specified object, such as type, size, range, enumerations, and ACCESS.',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      agentNum: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      object: v.string(),
    }),
  )
  .output(v.string())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMimicAgentAgentNumValueInstancesObject = os
  .route({
    method: 'GET',
    path: '/mimic/agent/{agentNum}/value/instances/{object}',
    tags: ['Valuespace'],
    summary: 'Display the MIB object instances for the specified object.',
    description: 'This enables MIB browsing of the MIB on the current agent.',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      agentNum: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      object: v.string(),
    }),
  )
  .output(v.array(v.string()))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMimicAgentAgentNumValueListOID = os
  .route({
    method: 'GET',
    path: '/mimic/agent/{agentNum}/value/list/{OID}',
    tags: ['Valuespace'],
    summary: 'Display the MIB objects below the current position',
    description:
      'This command is similar to the ls or dir operating system commands to list filesystem directories.',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      agentNum: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      OID: v.string(),
    }),
  )
  .output(v.array(v.string()))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMimicAgentAgentNumValueMevalObjInsArray = os
  .route({
    method: 'GET',
    path: '/mimic/agent/{agentNum}/value/meval/{objInsArray}',
    tags: ['Valuespace'],
    summary:
      'Evaluate the values of the specified instance instance for each specified MIB object object and return it as it would through SNMP requests.',
    description:
      'Evaluate the values of the specified instance instance for each specified MIB object object and return it as it would through SNMP requests.',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      agentNum: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      objInsArray: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
      ),
    }),
  )
  .output(v.array(v.string()))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMimicAgentAgentNumValueMgetObjInsVarArray = os
  .route({
    method: 'GET',
    path: '/mimic/agent/{agentNum}/value/mget/{objInsVarArray}',
    tags: ['Valuespace'],
    summary: 'Get multiple variables in the Value Space.',
    description:
      'This is a performance optimization of the mimic value get command, to be used when many variables are requested.',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      agentNum: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      objInsVarArray: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
      ),
    }),
  )
  .output(v.array(v.string()))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMimicAgentAgentNumValueMibObject = os
  .route({
    method: 'GET',
    path: '/mimic/agent/{agentNum}/value/mib/{object}',
    tags: ['Valuespace'],
    summary: 'Return the MIB that defines the specified object.',
    description:
      'This will only return a MIB name if the object is unmistakeably defined in a MIB.',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      agentNum: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      object: v.string(),
    }),
  )
  .output(v.string())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putMimicAgentAgentNumValueMset = os
  .route({
    method: 'PUT',
    path: '/mimic/agent/{agentNum}/value/mset',
    tags: ['Valuespace'],
    summary: 'Set multiple variables in the Value Space.',
    description:
      'This is a performance optimization of the mimic value set command, to be used when many variables are to be set.',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      agentNum: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .output(v.string())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putMimicAgentAgentNumValueMunset = os
  .route({
    method: 'PUT',
    path: '/mimic/agent/{agentNum}/value/munset',
    tags: ['Valuespace'],
    summary: 'Unset multiple variables in the Value Space',
    description:
      'This is a performance optimization of the mimic value unset command, to be used when many variables are to be unset.',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      agentNum: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .output(v.string())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMimicAgentAgentNumValueNameOID = os
  .route({
    method: 'GET',
    path: '/mimic/agent/{agentNum}/value/name/{OID}',
    tags: ['Valuespace'],
    summary: 'Return the symbolic name of the specified object identifier.',
    description: 'Return the symbolic name of the specified object identifier.',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      agentNum: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      OID: v.string(),
    }),
  )
  .output(v.string())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMimicAgentAgentNumValueOidObject = os
  .route({
    method: 'GET',
    path: '/mimic/agent/{agentNum}/value/oid/{object}',
    tags: ['Valuespace'],
    summary: 'Return the numeric OID of the specified object.',
    description: 'Return the numeric OID of the specified object.',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      agentNum: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      object: v.string(),
    }),
  )
  .output(v.string())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteMimicAgentAgentNumValueRemoveObjectInstance = os
  .route({
    method: 'DELETE',
    path: '/mimic/agent/{agentNum}/value/remove/{object}/{instance}',
    tags: ['Valuespace'],
    summary: 'Remove an entry from a table.',
    description:
      'The object needs to specify the MIB object with the INDEX clause, usually an object whose name ends with Entry.',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      agentNum: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      object: v.string(),
      instance: v.string(),
    }),
  )
  .output(v.string())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putMimicAgentAgentNumValueSetObjectInstanceVariable = os
  .route({
    method: 'PUT',
    path: '/mimic/agent/{agentNum}/value/set/{object}/{instance}/{variable}',
    tags: ['Valuespace'],
    summary: 'Set a variable in the Value Space.',
    description:
      'NOTE to set a binary string value, specify a string starting with \\\\x followed by pairs of hexadecimal digits, eg. "\\\\x 01 23 45". This command also assigns SNMP PDU action scripts for GET* and SET requests on a MIB object. The instance parameter must be 0. The following variables enable actions, g - The specified TCL script will be run on GET or GETNEXT requests. It has to exist under the simulation directory. s - The specified script will be run on SET requests. It has to exist under the simulation directory. This command also controls advanced trap generation functionality. The following variables control trap generation r, tu, c - These variables together represent the rate settings for the trap. r and tu is the actual per second rate and c represents the total duration in seconds for which the trap is sent. As soon as the c variable is set, the trap generation begins, for this reason it should be the last variable set for a particular trap. The following variables have to be set before setting the c variable to modify the behavior of the generated trap(s). OBJECT - An object name when used as a variable is looked up during the trap send and the value of that variable is included in the PDU. OBJECT.i - This type of variable will be used to assign an optional instance for the specified object in the traps varbind. The value of this variable identifies the index. e.g. The commands below will send ifIndex.2 with a value of 5 in the linkUp trap PDU. i - This variable is used to specify any extra version specific information to the trap generation code. Here is what it can be used to represent for various SNMP versions SNMPv1 - [community_string][,[enterprise][,agent_addr]] SNMPv2c - community_string SNMPv2 - source_party,destination_party,context SNMPv3 - user_name,context v - This variable lets the user override the version of the PDU being generated. The possible values are - "1", "2c", "2" and "3". o - This variable is used for traps that need extra variables to be added to the PDU along with the ones defined in the MIB as its variables. This lets the user force extra objects (along with instances if needed). All variables to be sent need to be assigned to the o variable. O - To omit any variables which are defined in the MIB you can use the O (capital o) variable. This needs to be set to the list of OIDs of the variable bindings in the order defined in the MIB. ip - The variable ip is used for generating the trap from the N-th IP alias address. a - This variable associates an action script to the trap or INFORM request. The action script specified in the value of this variable has to exist in the simulation directory. It will be executed before each instance of the trap is sent out. I - This optional variable controls the generation of INFORM PDUs. An INFORM is sent only if the variable is non-zero, else a TRAP is generated. R, T, E - This variable associates an action script to the INFORM request. The action script specified in the value of this variable has to exist in the simulation directory. The action script associated with the R variable will be executed on receiving a INFORM RESPONSE, the one associated with the T variable on a timeout (ie. no response), the one associated with the E variable on a report PDU. eid.IP-ADDRESS.PORT - control variable allows to configure message authoritative engine id for the destination specified by IP-ADDRESS and optionally by PORT. eb.IP-ADDRESS.PORT - control variable allows to configure message authoritative engine boots. et.IP-ADDRESS.PORT - control variable allows to configure message authoritative engine time.',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      agentNum: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      object: v.string(),
      instance: v.string(),
      variable: v.string(),
    }),
  )
  .output(v.string())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMimicAgentAgentNumValueSplitOID = os
  .route({
    method: 'GET',
    path: '/mimic/agent/{agentNum}/value/split/{OID}',
    tags: ['Valuespace'],
    summary: 'Split the numerical OID into the object OID and instance OID.',
    description: 'This is useful if you have an OID which is a combination of object and instance.',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      agentNum: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      OID: v.string(),
    }),
  )
  .output(v.array(v.string()))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMimicAgentAgentNumValueStateGetObject = os
  .route({
    method: 'GET',
    path: '/mimic/agent/{agentNum}/value/state/get/{object}',
    tags: ['Valuespace'],
    summary: 'Get the state of a MIB object object.',
    description:
      'To disable traversal into a MIB object and any subtree underneath, set the state to 0, else set the state to 1.',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      agentNum: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      object: v.string(),
    }),
  )
  .output(v.string())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putMimicAgentAgentNumValueStateSetObjectState = os
  .route({
    method: 'PUT',
    path: '/mimic/agent/{agentNum}/value/state/set/{object}/{state}',
    tags: ['Valuespace'],
    summary: 'Set the state of a MIB object object',
    description:
      'To disable traversal into a MIB object and any subtree underneath, set the state to 0, else set the state to 1.',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      agentNum: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      object: v.string(),
      state: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .output(v.string())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putMimicAgentAgentNumValueUnsetObjectInstanceVariable = os
  .route({
    method: 'PUT',
    path: '/mimic/agent/{agentNum}/value/unset/{object}/{instance}/{variable}',
    tags: ['Valuespace'],
    summary: 'Unset a variable in the Value Space in order to free its memory.',
    description: 'Only variables that have previously been set can be unset.',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      agentNum: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      object: v.string(),
      instance: v.string(),
      variable: v.string(),
    }),
  )
  .output(v.string())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMimicAgentAgentNumValueVariablesObjectInstance = os
  .route({
    method: 'GET',
    path: '/mimic/agent/{agentNum}/value/variables/{object}/{instance}',
    tags: ['Valuespace'],
    summary:
      'Display the variables for the specified instance instance for the specified MIB object object',
    description: 'This enables variable browsing of the MIB on the current agent.',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      agentNum: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      object: v.string(),
      instance: v.string(),
    }),
  )
  .output(v.array(v.string()))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putMimicClearFirstAgentNumLastAgentNum = os
  .route({
    method: 'PUT',
    path: '/mimic/clear/{firstAgentNum}/{lastAgentNum}',
    tags: ['Daemon'],
    summary: 'Clear the lab configuration.',
    description: 'Clear the lab configuration.',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      firstAgentNum: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      lastAgentNum: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .output(
    v.record(
      v.string(),
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMimicGetActiveDataList = os
  .route({
    method: 'GET',
    path: '/mimic/get/active_data_list',
    tags: ['Daemon'],
    summary:
      'The list of {agentnum {statistics}} for agents that are currently active and whose statistics have changed since the last invocation of this command.',
    description: 'This list is guaranteed to be sorted into increasing order.',
    successDescription: 'successful operation',
  })
  .output(v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMimicGetActiveList = os
  .route({
    method: 'GET',
    path: '/mimic/get/active_list',
    tags: ['Daemon'],
    summary: 'The list of {agentnum} that are currently active (running or paused).',
    description: 'This list is guaranteed to be sorted into increasing order.',
    successDescription: 'successful operation',
  })
  .output(v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMimicGetCfgfile = os
  .route({
    method: 'GET',
    path: '/mimic/get/cfgfile',
    tags: ['Daemon'],
    summary: 'The currently loaded lab configuration file for the particular user.',
    description:
      'In the case of multi-user access this command returns a different configuration file loaded for each user.',
    successDescription: 'successful operation',
  })
  .output(
    v.record(
      v.string(),
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMimicGetCfgfileChanged = os
  .route({
    method: 'GET',
    path: '/mimic/get/cfgfile_changed',
    tags: ['Daemon'],
    summary:
      'This predicate indicates if the currently loaded agent configuration file has changed.',
    description:
      'Whether the loaded agent configuration file has changed since the last time this predicate was queried. This allows for a client to detect agent configuration changes and to synchronize those changes from the MIMIC daemon.',
    successDescription: 'successful operation',
  })
  .output(
    v.record(
      v.string(),
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMimicGetChangedConfigList = os
  .route({
    method: 'GET',
    path: '/mimic/get/changed_config_list',
    tags: ['Daemon'],
    summary: 'The list of {agentnum} for which a configurable parameter changed.',
    description:
      'This list contains at most 5000 agent(s), and is guaranteed to be sorted into increasing order.',
    successDescription: 'successful operation',
  })
  .output(v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMimicGetChangedStateList = os
  .route({
    method: 'GET',
    path: '/mimic/get/changed_state_list',
    tags: ['Daemon'],
    summary: 'The list of {agentnum state} for which the state changed.',
    description:
      'This list contains at most 5000 agent(s), and is guaranteed to be sorted into increasing order.',
    successDescription: 'successful operation',
  })
  .output(v.array(AgentStateSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMimicGetClients = os
  .route({
    method: 'GET',
    path: '/mimic/get/clients',
    tags: ['Daemon'],
    summary: 'The number of clients currently connected to the daemon.',
    description: 'The number of clients currently connected to the daemon.',
    successDescription: 'successful operation',
  })
  .output(
    v.record(
      v.string(),
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMimicGetConfiguredList = os
  .route({
    method: 'GET',
    path: '/mimic/get/configured_list',
    tags: ['Daemon'],
    summary: 'The list of {agentnum} that are currently configured.',
    description: 'This list is guaranteed to be sorted into increasing order.',
    successDescription: 'successful operation',
  })
  .output(v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMimicGetInterfaces = os
  .route({
    method: 'GET',
    path: '/mimic/get/interfaces',
    tags: ['Daemon'],
    summary: 'The set of network interfaces that can be used for simulations.',
    description: 'The set of network interfaces that can be used for simulations.',
    successDescription: 'successful operation',
  })
  .output(
    v.record(
      v.string(),
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMimicGetLast = os
  .route({
    method: 'GET',
    path: '/mimic/get/last',
    tags: ['Daemon'],
    summary: 'The last configured agent instance.',
    description: 'The last configured agent instance.',
    successDescription: 'successful operation',
  })
  .output(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMimicGetLog = os
  .route({
    method: 'GET',
    path: '/mimic/get/log',
    tags: ['Daemon'],
    summary: 'The current log file for the Simulator.',
    description: 'The current log file for the Simulator.',
    successDescription: 'successful operation',
  })
  .output(
    v.record(
      v.string(),
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMimicGetMax = os
  .route({
    method: 'GET',
    path: '/mimic/get/max',
    tags: ['Daemon'],
    summary: 'The maximum number of agent instances.',
    description: 'The maximum number of agent instances.',
    successDescription: 'successful operation',
  })
  .output(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMimicGetNetaddr = os
  .route({
    method: 'GET',
    path: '/mimic/get/netaddr',
    tags: ['Daemon'],
    summary: 'The network address of the host where the MIMIC simulator is running.',
    description: 'The network address of the host where the MIMIC simulator is running.',
    successDescription: 'successful operation',
  })
  .output(
    v.record(
      v.string(),
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMimicGetNetdev = os
  .route({
    method: 'GET',
    path: '/mimic/get/netdev',
    tags: ['Daemon'],
    summary: 'The default network device to be used for agent addresses.',
    description:
      'The default network device to be used for agent addresses if the interface is not explicitly specified for an agent.',
    successDescription: 'successful operation',
  })
  .output(
    v.record(
      v.string(),
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMimicGetProduct = os
  .route({
    method: 'GET',
    path: '/mimic/get/product',
    tags: ['Daemon'],
    summary: 'The product number that is licensed.',
    description: 'The product number that is licensed.',
    successDescription: 'successful operation',
  })
  .output(
    v.record(
      v.string(),
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMimicGetProtocols = os
  .route({
    method: 'GET',
    path: '/mimic/get/protocols',
    tags: ['Daemon'],
    summary: 'The set of protocols supported by the Simulator.',
    description: 'The set of protocols supported by the Simulator.',
    successDescription: 'successful operation',
  })
  .output(
    v.record(
      v.string(),
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMimicGetReturn = os
  .route({
    method: 'GET',
    path: '/mimic/get/return',
    tags: ['Daemon'],
    summary: 'The return mode.',
    description:
      'The OpenAPI daemon operates in two modes, nocatch, where error returns from MIMIC operations return error; or catch, where the TCL catch semantics are used (these are similar to C++ exceptions)',
    successDescription: 'successful operation',
  })
  .output(
    v.record(
      v.string(),
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMimicGetVersion = os
  .route({
    method: 'GET',
    path: '/mimic/get/version',
    tags: ['Daemon'],
    summary: 'The version of the MIMIC command interface.',
    description: 'The version of the MIMIC command interface.',
    successDescription: 'successful operation',
  })
  .output(v.string())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putMimicLoadCfgFileFirstAgentNumLastAgentNumStartAgentNum = os
  .route({
    method: 'PUT',
    path: '/mimic/load/{cfgFile}/{firstAgentNum}/{lastAgentNum}/{startAgentNum}',
    tags: ['Daemon'],
    summary: 'Load the lab configuration file file.',
    description:
      'Load agents in cfgFile from firstAgentNum to lastAgentNum on startAgentNum of current configuration',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      cfgFile: v.string(),
      firstAgentNum: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      lastAgentNum: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      startAgentNum: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .output(
    v.record(
      v.string(),
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMimicMgetInfoArray = os
  .route({
    method: 'GET',
    path: '/mimic/mget/{infoArray}',
    tags: ['Daemon'],
    summary:
      'Get multiple sets of information about MIMIC, where infoArray is one of the parameters defined in the mimic get command.',
    description:
      'Get multiple sets of information about MIMIC, where infoArray is one of the parameters defined in the mimic get command.',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      infoArray: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  )
  .output(v.array(v.object({})))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMimicProtocolMsgCoapGetStatsHdr = os
  .route({
    method: 'GET',
    path: '/mimic/protocol/msg/coap/get/stats_hdr',
    tags: ['COAP'],
    summary: 'Show the COAP statistics headers',
    description: 'The headers of statistics fields',
    successDescription: 'successful operation',
  })
  .output(v.array(v.string()))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMimicProtocolMsgDhcpGetStatsHdr = os
  .route({
    method: 'GET',
    path: '/mimic/protocol/msg/dhcp/get/stats_hdr',
    tags: ['DHCP'],
    summary: 'Show the DHCP statistics headers',
    description: 'The headers of statistics fields',
    successDescription: 'successful operation',
  })
  .output(v.array(v.string()))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMimicProtocolMsgIpmiGetStatsHdr = os
  .route({
    method: 'GET',
    path: '/mimic/protocol/msg/ipmi/get/stats_hdr',
    tags: ['IPMI'],
    summary: 'Show the IPMI statistics headers',
    description: 'The headers of statistics fields',
    successDescription: 'successful operation',
  })
  .output(v.array(v.string()))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMimicProtocolMsgMqttGetStatsHdr = os
  .route({
    method: 'GET',
    path: '/mimic/protocol/msg/mqtt/get/stats_hdr',
    tags: ['MQTT'],
    summary: 'Show the MQTT statistics headers',
    description: 'The headers of statistics fields',
    successDescription: 'successful operation',
  })
  .output(v.array(v.string()))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMimicProtocolMsgNetflowGetStatsHdr = os
  .route({
    method: 'GET',
    path: '/mimic/protocol/msg/netflow/get/stats_hdr',
    tags: ['NETFLOW'],
    summary: 'Show the NETFLOW statistics headers',
    description: 'The headers of statistics fields',
    successDescription: 'successful operation',
  })
  .output(v.array(v.string()))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMimicProtocolMsgProxyGetStatsHdr = os
  .route({
    method: 'GET',
    path: '/mimic/protocol/msg/proxy/get/stats_hdr',
    tags: ['PROXY'],
    summary: 'Show the PROXY statistics headers',
    description: 'The headers of statistics fields',
    successDescription: 'successful operation',
  })
  .output(v.array(v.string()))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMimicProtocolMsgSflowGetStatsHdr = os
  .route({
    method: 'GET',
    path: '/mimic/protocol/msg/sflow/get/stats_hdr',
    tags: ['SFLOW'],
    summary: 'Show the SFLOW statistics headers',
    description: 'The headers of statistics fields',
    successDescription: 'successful operation',
  })
  .output(v.array(v.string()))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMimicProtocolMsgSnmptcpGetStatsHdr = os
  .route({
    method: 'GET',
    path: '/mimic/protocol/msg/snmptcp/get/stats_hdr',
    tags: ['SNMPTCP'],
    summary: 'Show the SNMPTCP statistics headers',
    description: 'The headers of statistics fields',
    successDescription: 'successful operation',
  })
  .output(v.array(v.string()))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMimicProtocolMsgSshGetStatsHdr = os
  .route({
    method: 'GET',
    path: '/mimic/protocol/msg/ssh/get/stats_hdr',
    tags: ['SSH'],
    summary: 'Show the SSH statistics headers',
    description: 'The headers of statistics fields',
    successDescription: 'successful operation',
  })
  .output(v.array(v.string()))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMimicProtocolMsgSyslogGetStatsHdr = os
  .route({
    method: 'GET',
    path: '/mimic/protocol/msg/syslog/get/stats_hdr',
    tags: ['SYSLOG'],
    summary: 'Show the SYSLOG statistics headers',
    description: 'The headers of statistics fields',
    successDescription: 'successful operation',
  })
  .output(v.array(v.string()))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMimicProtocolMsgTelnetGetStatsHdr = os
  .route({
    method: 'GET',
    path: '/mimic/protocol/msg/telnet/get/stats_hdr',
    tags: ['TELNET'],
    summary: 'Show the TELNET statistics headers',
    description: 'The headers of statistics fields',
    successDescription: 'successful operation',
  })
  .output(v.array(v.string()))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMimicProtocolMsgTftpGetStatsHdr = os
  .route({
    method: 'GET',
    path: '/mimic/protocol/msg/tftp/get/stats_hdr',
    tags: ['TFTP'],
    summary: 'Show the TFTP statistics headers',
    description: 'The headers of statistics fields',
    successDescription: 'successful operation',
  })
  .output(v.array(v.string()))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMimicProtocolMsgTodGetStatsHdr = os
  .route({
    method: 'GET',
    path: '/mimic/protocol/msg/tod/get/stats_hdr',
    tags: ['TOD'],
    summary: 'Show the TOD statistics headers',
    description: 'The headers of statistics fields',
    successDescription: 'successful operation',
  })
  .output(v.array(v.string()))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMimicProtocolMsgWebGetStatsHdr = os
  .route({
    method: 'GET',
    path: '/mimic/protocol/msg/web/get/stats_hdr',
    tags: ['WEB'],
    summary: 'Show the WEB statistics headers',
    description: 'The headers of statistics fields',
    successDescription: 'successful operation',
  })
  .output(v.array(v.string()))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putMimicSave = os
  .route({
    method: 'PUT',
    path: '/mimic/save',
    tags: ['Daemon'],
    summary: 'Save the lab configuration.',
    description: 'Save the lab configuration.',
    successDescription: 'successful operation',
  })
  .output(
    v.record(
      v.string(),
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putMimicSaveasCfgFileFirstAgentNumLastAgentNum = os
  .route({
    method: 'PUT',
    path: '/mimic/saveas/{cfgFile}/{firstAgentNum}/{lastAgentNum}',
    tags: ['Daemon'],
    summary: 'Save the lab configuration in file.',
    description: 'Save the lab configuration in file.',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      cfgFile: v.string(),
      firstAgentNum: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      lastAgentNum: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .output(
    v.record(
      v.string(),
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putMimicSetLog = os
  .route({
    method: 'PUT',
    path: '/mimic/set/log',
    tags: ['Daemon'],
    summary: 'The current log file for the Simulator.',
    description: 'The current log file for the Simulator.',
    successDescription: 'successful operation',
  })
  .input(v.string())
  .output(v.string())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putMimicSetNetdev = os
  .route({
    method: 'PUT',
    path: '/mimic/set/netdev',
    tags: ['Daemon'],
    summary: 'The network address of the host where the MIMIC simulator is running.',
    description: 'The network address of the host where the MIMIC simulator is running.',
    successDescription: 'successful operation',
  })
  .output(
    v.record(
      v.string(),
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putMimicSetPersistent = os
  .route({
    method: 'PUT',
    path: '/mimic/set/persistent',
    tags: ['Daemon'],
    summary: 'This operation flushes all global objects which need to be made persistent to disk.',
    description:
      'The MIMIC daemon caches persistent objects and their changes, and writes them to disk at program termination. If it were to crash, these changes would be lost. This operation allows to checkpoint the cache, ie. write changes to persistent objects to disk. To save the lab configuration with per-agent persistent information the mimic save operation needs to be used.',
    successDescription: 'successful operation',
  })
  .output(
    v.record(
      v.string(),
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putMimicStart = os
  .route({
    method: 'PUT',
    path: '/mimic/start',
    tags: ['Daemon'],
    summary: 'Start MIMIC.',
    description: 'Start MIMIC.',
    successDescription: 'successful operation',
  })
  .output(
    v.record(
      v.string(),
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putMimicStop = os
  .route({
    method: 'PUT',
    path: '/mimic/stop',
    tags: ['Daemon'],
    summary: 'Stop MIMIC.',
    description: 'Stop MIMIC.',
    successDescription: 'successful operation',
  })
  .output(
    v.record(
      v.string(),
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMimicStoreExistsVar = os
  .route({
    method: 'GET',
    path: '/mimic/store/exists/{var}',
    tags: ['Daemon'],
    summary:
      'This command can be used as a predicate to ascertain the existence of a given variable.',
    description: 'It returns "1" if the variable exists, else "0".',
    successDescription: 'successful operation',
  })
  .input(v.object({ var: v.string() }))
  .output(v.string())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMimicStoreGetVar = os
  .route({
    method: 'GET',
    path: '/mimic/store/get/{var}',
    tags: ['Daemon'],
    summary: 'Fetches the value associated with a variable.',
    description: 'The value will be returned as a string (like all Tcl values).',
    successDescription: 'successful operation',
  })
  .input(v.object({ var: v.string() }))
  .output(v.string())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMimicStoreList = os
  .route({
    method: 'GET',
    path: '/mimic/store/list',
    tags: ['Daemon'],
    summary: 'This command will return the list of variables in the said scope.',
    description:
      'The list will be a Tcl format list with curly braces "{}" around each list element. These elements in turn are space separated.',
    successDescription: 'successful operation',
  })
  .output(v.array(v.string()))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putMimicStoreLreplaceVarIndex = os
  .route({
    method: 'PUT',
    path: '/mimic/store/lreplace/{var}/{index}',
    tags: ['Daemon'],
    summary:
      'These commands treat the variable as a list, and allow to replace an entry in the list at the specified index with the specified value. The variable has to already exist.',
    description:
      'These commands treat the variable as a list, and allow to replace an entry in the list at the specified index with the specified value. The variable has to already exist.',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      var: v.string(),
      index: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .output(v.string())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMimicStorePersistsVar = os
  .route({
    method: 'GET',
    path: '/mimic/store/persists/{var}',
    tags: ['Daemon'],
    summary:
      'This command can be used as a predicate to ascertain the persistence of a given variable.',
    description: 'It returns "1" if the variable is persistent, else "0".',
    successDescription: 'successful operation',
  })
  .input(v.object({ var: v.string() }))
  .output(v.string())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putMimicStoreSetVarPersist = os
  .route({
    method: 'PUT',
    path: '/mimic/store/set/{var}/{persist}',
    tags: ['Daemon'],
    summary: 'Set the variable store for the global storage',
    description: 'Persist 1 means persistent , 0 means non-persistent',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      var: v.string(),
      persist: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .output(v.string())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putMimicStoreUnsetVar = os
  .route({
    method: 'PUT',
    path: '/mimic/store/unset/{var}',
    tags: ['Daemon'],
    summary: 'Deletes a variable which is currently defined.',
    description: 'This will cleanup persistent variables if needed',
    successDescription: 'successful operation',
  })
  .input(v.object({ var: v.string() }))
  .output(v.string())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putMimicTerminate = os
  .route({
    method: 'PUT',
    path: '/mimic/terminate',
    tags: ['Daemon'],
    summary: 'Terminate the MIMIC daemon.',
    description: 'Terminate the MIMIC daemon.',
    successDescription: 'successful operation',
  })
  .output(
    v.record(
      v.string(),
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMimicTimerScriptAddScriptIntervalArg = os
  .route({
    method: 'POST',
    path: '/mimic/timer/script/add/{script}/{interval}/{arg}',
    tags: ['Daemon'],
    summary:
      'Add a new timer script to be executed at specified interval (in msec) with the specified argument.',
    description:
      'Add a new timer script to be executed at specified interval (in msec) with the specified argument.',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      script: v.string(),
      interval: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      arg: v.string(),
    }),
  )
  .output(v.string())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteMimicTimerScriptDeleteScriptIntervalArg = os
  .route({
    method: 'DELETE',
    path: '/mimic/timer/script/delete/{script}/{interval}/{arg}',
    tags: ['Daemon'],
    summary: 'Remove a timer script from the execution list.',
    description:
      'The first scheduled script that matches the script name, and optionally the interval and argument will be deleted.',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      script: v.string(),
      interval: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      arg: v.string(),
    }),
  )
  .output(v.string())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMimicTimerScriptList = os
  .route({
    method: 'GET',
    path: '/mimic/timer/script/list',
    tags: ['Daemon'],
    summary: 'List the timer scripts currently running along with the their intervals.',
    description:
      'The command mimic timer script list lists global timer scripts, the command /mimic/timer/script/{agentNum}/list is the per-agent equivalent NOTE Global timer scripts run globally but within them you can address individual agents using {agentNum}. To schedule timerscripts for an individual agent, use /mimic/timer/script/{agentNum}.',
    successDescription: 'successful operation',
  })
  .output(v.array(TimerScriptSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
