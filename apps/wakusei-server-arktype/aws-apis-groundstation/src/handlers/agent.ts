import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  AgentCpuCoresListSchema,
  AgentStatusSchema,
  CapabilityArnListSchema,
  ComponentStatusDataSchema,
  ComponentVersionListSchema,
  GetAgentConfigurationResponseSchema,
  InstanceIdSchema,
  InstanceTypeSchema,
  IpAddressListSchema,
  RegisterAgentResponseSchema,
  SignatureMapSchema,
  UpdateAgentStatusResponseSchema,
  VersionStringSchema,
} from '../components'

export const getAgentAgentIdConfiguration = os
  .route({
    method: 'GET',
    path: '/agent/{agentId}/configuration',
    description:
      "<note> <p> For use by AWS Ground Station Agent and shouldn't be called directly.</p> </note> <p>Gets the latest configuration information for a registered agent.</p>",
    successDescription: 'Success',
  })
  .input(
    type({
      agentId: type('string')
        .and(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
    }),
  )
  .output(GetAgentConfigurationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAgent = os
  .route({
    method: 'POST',
    path: '/agent',
    description:
      "<note> <p> For use by AWS Ground Station Agent and shouldn't be called directly.</p> </note> <p> Registers a new agent with AWS Ground Station. </p>",
    successDescription: 'Success',
  })
  .input(
    type({
      agentDetails: type({
        'agentCpuCores?': type(AgentCpuCoresListSchema).and(
          type('unknown').describe('List of CPU cores reserved for the agent.'),
        ),
        'agentVersion?': type(VersionStringSchema).and(
          type('unknown').describe('Current agent version.'),
        ),
        'componentVersions?': type(ComponentVersionListSchema).and(
          type('unknown').describe('List of versions being used by agent components.'),
        ),
        'instanceId?': type(InstanceIdSchema).and(
          type('unknown').describe('ID of EC2 instance agent is running on.'),
        ),
        'instanceType?': type(InstanceTypeSchema).and(
          type('unknown').describe('Type of EC2 instance agent is running on.'),
        ),
        'reservedCpuCores?': type(AgentCpuCoresListSchema).and(
          type('unknown').describe(
            '<note> <p>This field should not be used. Use agentCpuCores instead.</p> </note> <p>List of CPU cores reserved for processes other than the agent running on the EC2 instance.</p>',
          ),
        ),
      }).describe('Detailed information about the agent.'),
      discoveryData: type({
        'capabilityArns?': type(CapabilityArnListSchema).and(
          type('unknown').describe('List of capabilities to associate with agent.'),
        ),
        'privateIpAddresses?': type(IpAddressListSchema).and(
          type('unknown').describe('List of private IP addresses to associate with agent.'),
        ),
        'publicIpAddresses?': type(IpAddressListSchema).and(
          type('unknown').describe('List of public IP addresses to associate with agent.'),
        ),
      }).describe('Data for agent discovery.'),
    }),
  )
  .output(RegisterAgentResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAgentAgentId = os
  .route({
    method: 'PUT',
    path: '/agent/{agentId}',
    description:
      "<note> <p> For use by AWS Ground Station Agent and shouldn't be called directly.</p> </note> <p>Update the status of the agent.</p>",
    successDescription: 'Success',
  })
  .input(
    type({
      agentId: type('string')
        .and(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      aggregateStatus: type({
        'signatureMap?': type(SignatureMapSchema).and(
          type('unknown').describe('Sparse map of failure signatures.'),
        ),
        'status?': type(AgentStatusSchema).and(type('unknown').describe('Aggregate status.')),
      }).describe('Aggregate status of Agent components.'),
      componentStatuses: type(type(ComponentStatusDataSchema).array())
        .and(type('0 <= unknown[] <= 20'))
        .describe('List of component statuses for agent.'),
      taskId: type('string')
        .and(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
        .describe('GUID of agent task.'),
    }),
  )
  .output(UpdateAgentStatusResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
