import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  AwsFiltersSchema,
  AwsRegionSchema,
  AwsRegionsSchema,
  ConsulSchema,
  ConsulsSchema,
} from '../components'

const t = initTRPC.create()

export const serviceDiscoveryRouter = t.router({
  getServiceDiscoveryAws: t.procedure.output(AwsRegionsSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postServiceDiscoveryAws: t.procedure
    .input(AwsRegionSchema)
    .output(AwsRegionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServiceDiscoveryAwsId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(AwsRegionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServiceDiscoveryAwsId: t.procedure
    .input(
      z.object({
        id: z.string(),
        access_key_id: z.string().meta({ description: 'AWS Access Key ID.' }).exactOptional(),
        allowlist: z
          .array(AwsFiltersSchema)
          .meta({ description: 'Specify the AWS filters used to filter the EC2 instances to add' })
          .exactOptional(),
        denylist: z
          .array(AwsFiltersSchema)
          .meta({
            description: 'Specify the AWS filters used to filter the EC2 instances to ignore',
          })
          .exactOptional(),
        description: z.string().exactOptional(),
        enabled: z.boolean(),
        ipv4_address: z
          .enum(['private', 'public'])
          .meta({
            description:
              'Select which IPv4 address the Service Discovery has to use for the backend server entry',
          }),
        name: z.string(),
        region: z.string(),
        retry_timeout: z
          .int()
          .min(1)
          .meta({
            description: 'Duration in seconds in-between data pulling requests to the AWS region',
          }),
        secret_access_key: z
          .string()
          .meta({ description: 'AWS Secret Access Key.' })
          .exactOptional(),
        server_slots_base: z.int().default(10).exactOptional(),
        server_slots_growth_increment: z.int().exactOptional(),
        server_slots_growth_type: z
          .enum(['linear', 'exponential'])
          .default('exponential')
          .exactOptional(),
      }),
    )
    .output(AwsRegionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServiceDiscoveryAwsId: t.procedure.input(z.object({ id: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getServiceDiscoveryConsul: t.procedure.output(ConsulsSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postServiceDiscoveryConsul: t.procedure
    .input(ConsulSchema)
    .output(ConsulSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServiceDiscoveryConsulId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(ConsulSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServiceDiscoveryConsulId: t.procedure
    .input(
      z.object({
        id: z.string(),
        address: z.string().regex(/^[^\s]+$/),
        defaults: z
          .string()
          .meta({
            description:
              'Name of the defaults section to be used in backends created by this service',
          })
          .exactOptional(),
        description: z.string().exactOptional(),
        enabled: z.boolean(),
        health_check_policy: z
          .enum(['none', 'any', 'all', 'min'])
          .default('none')
          .meta({
            description:
              "Defines the health check conditions required for each node to be considered valid for the service.\n  none: all nodes are considered valid\n  any: a node is considered valid if any one health check is 'passing'\n  all: a node is considered valid if all health checks are 'passing'\n  min: a node is considered valid if the number of 'passing' checks is greater or equal to the 'health_check_policy_min' value.\n    If the node has less health checks configured then 'health_check_policy_min' it is considered invalid.",
          })
          .exactOptional(),
        health_check_policy_min: z.int().exactOptional(),
        mode: z.enum(['http', 'https']).default('http').exactOptional(),
        name: z.string().exactOptional(),
        namespace: z.string().exactOptional(),
        port: z.int().min(1).max(65535),
        retry_timeout: z
          .int()
          .min(1)
          .meta({
            description:
              'Duration in seconds in-between data pulling requests to the consul server',
          }),
        server_slots_base: z.int().default(10).exactOptional(),
        server_slots_growth_increment: z.int().exactOptional(),
        server_slots_growth_type: z
          .enum(['linear', 'exponential'])
          .default('exponential')
          .exactOptional(),
        service_allowlist: z.array(z.string().regex(/^[^\s]+$/)).exactOptional(),
        service_denylist: z.array(z.string().regex(/^[^\s]+$/)).exactOptional(),
        service_name_regexp: z
          .string()
          .meta({ description: 'Regular expression used to filter services by name.' })
          .exactOptional(),
        token: z
          .string()
          .regex(/^[^\s]+$/)
          .exactOptional(),
      }),
    )
    .output(ConsulSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServiceDiscoveryConsulId: t.procedure.input(z.object({ id: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
