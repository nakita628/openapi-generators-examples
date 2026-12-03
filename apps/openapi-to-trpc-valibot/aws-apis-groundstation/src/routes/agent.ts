import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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

const t = initTRPC.create()

export const agentRouter = t.router({
  getAgentAgentIdConfiguration: t.procedure
    .input(
      v.object({
        agentId: v.pipe(
          v.string(),
          v.regex(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
      }),
    )
    .output(GetAgentConfigurationResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAgent: t.procedure
    .input(
      v.object({
        agentDetails: v.pipe(
          v.partial(
            v.object({
              agentCpuCores: v.intersect([
                AgentCpuCoresListSchema,
                v.pipe(v.any(), v.description('List of CPU cores reserved for the agent.')),
              ]),
              agentVersion: v.intersect([
                VersionStringSchema,
                v.pipe(v.any(), v.description('Current agent version.')),
              ]),
              componentVersions: v.intersect([
                ComponentVersionListSchema,
                v.pipe(v.any(), v.description('List of versions being used by agent components.')),
              ]),
              instanceId: v.intersect([
                InstanceIdSchema,
                v.pipe(v.any(), v.description('ID of EC2 instance agent is running on.')),
              ]),
              instanceType: v.intersect([
                InstanceTypeSchema,
                v.pipe(v.any(), v.description('Type of EC2 instance agent is running on.')),
              ]),
              reservedCpuCores: v.intersect([
                AgentCpuCoresListSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    '<note> <p>This field should not be used. Use agentCpuCores instead.</p> </note> <p>List of CPU cores reserved for processes other than the agent running on the EC2 instance.</p>',
                  ),
                ),
              ]),
            }),
          ),
          v.description('Detailed information about the agent.'),
        ),
        discoveryData: v.pipe(
          v.partial(
            v.object({
              capabilityArns: v.intersect([
                CapabilityArnListSchema,
                v.pipe(v.any(), v.description('List of capabilities to associate with agent.')),
              ]),
              privateIpAddresses: v.intersect([
                IpAddressListSchema,
                v.pipe(
                  v.any(),
                  v.description('List of private IP addresses to associate with agent.'),
                ),
              ]),
              publicIpAddresses: v.intersect([
                IpAddressListSchema,
                v.pipe(
                  v.any(),
                  v.description('List of public IP addresses to associate with agent.'),
                ),
              ]),
            }),
          ),
          v.description('Data for agent discovery.'),
        ),
      }),
    )
    .output(RegisterAgentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAgentAgentId: t.procedure
    .input(
      v.object({
        agentId: v.pipe(
          v.string(),
          v.regex(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
        aggregateStatus: v.pipe(
          v.partial(
            v.object({
              signatureMap: v.intersect([
                SignatureMapSchema,
                v.pipe(v.any(), v.description('Sparse map of failure signatures.')),
              ]),
              status: v.intersect([
                AgentStatusSchema,
                v.pipe(v.any(), v.description('Aggregate status.')),
              ]),
            }),
          ),
          v.description('Aggregate status of Agent components.'),
        ),
        componentStatuses: v.pipe(
          v.pipe(v.array(ComponentStatusDataSchema), v.minLength(0), v.maxLength(20)),
          v.description('List of component statuses for agent.'),
        ),
        taskId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/),
            v.minCodePoints(1),
            v.maxCodePoints(128),
          ),
          v.description('GUID of agent task.'),
        ),
      }),
    )
    .output(UpdateAgentStatusResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
