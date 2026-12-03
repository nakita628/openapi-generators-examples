import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
    .input(v.object({ id: v.string() }))
    .output(AwsRegionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServiceDiscoveryAwsId: t.procedure
    .input(
      v.object({
        id: v.string(),
        access_key_id: v.optional(v.pipe(v.string(), v.description('AWS Access Key ID.'))),
        allowlist: v.optional(
          v.pipe(
            v.array(AwsFiltersSchema),
            v.description('Specify the AWS filters used to filter the EC2 instances to add'),
          ),
        ),
        denylist: v.optional(
          v.pipe(
            v.array(AwsFiltersSchema),
            v.description('Specify the AWS filters used to filter the EC2 instances to ignore'),
          ),
        ),
        description: v.optional(v.string()),
        enabled: v.boolean(),
        ipv4_address: v.pipe(
          v.picklist(['private', 'public']),
          v.description(
            'Select which IPv4 address the Service Discovery has to use for the backend server entry',
          ),
        ),
        name: v.string(),
        region: v.string(),
        retry_timeout: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(1)),
          v.description('Duration in seconds in-between data pulling requests to the AWS region'),
        ),
        secret_access_key: v.optional(v.pipe(v.string(), v.description('AWS Secret Access Key.'))),
        server_slots_base: v.optional(v.pipe(v.number(), v.integer()), 10),
        server_slots_growth_increment: v.optional(v.pipe(v.number(), v.integer())),
        server_slots_growth_type: v.optional(v.picklist(['linear', 'exponential']), 'exponential'),
      }),
    )
    .output(AwsRegionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServiceDiscoveryAwsId: t.procedure.input(v.object({ id: v.string() })).mutation(() => {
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
    .input(v.object({ id: v.string() }))
    .output(ConsulSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServiceDiscoveryConsulId: t.procedure
    .input(
      v.object({
        id: v.string(),
        address: v.pipe(v.string(), v.regex(/^[^\s]+$/)),
        defaults: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Name of the defaults section to be used in backends created by this service',
            ),
          ),
        ),
        description: v.optional(v.string()),
        enabled: v.boolean(),
        health_check_policy: v.pipe(
          v.optional(v.picklist(['none', 'any', 'all', 'min']), 'none'),
          v.description(
            "Defines the health check conditions required for each node to be considered valid for the service.\n  none: all nodes are considered valid\n  any: a node is considered valid if any one health check is 'passing'\n  all: a node is considered valid if all health checks are 'passing'\n  min: a node is considered valid if the number of 'passing' checks is greater or equal to the 'health_check_policy_min' value.\n    If the node has less health checks configured then 'health_check_policy_min' it is considered invalid.",
          ),
        ),
        health_check_policy_min: v.optional(v.pipe(v.number(), v.integer())),
        mode: v.optional(v.picklist(['http', 'https']), 'http'),
        name: v.optional(v.string()),
        namespace: v.optional(v.string()),
        port: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(65535)),
        retry_timeout: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(1)),
          v.description(
            'Duration in seconds in-between data pulling requests to the consul server',
          ),
        ),
        server_slots_base: v.optional(v.pipe(v.number(), v.integer()), 10),
        server_slots_growth_increment: v.optional(v.pipe(v.number(), v.integer())),
        server_slots_growth_type: v.optional(v.picklist(['linear', 'exponential']), 'exponential'),
        service_allowlist: v.optional(v.array(v.pipe(v.string(), v.regex(/^[^\s]+$/)))),
        service_denylist: v.optional(v.array(v.pipe(v.string(), v.regex(/^[^\s]+$/)))),
        service_name_regexp: v.optional(
          v.pipe(v.string(), v.description('Regular expression used to filter services by name.')),
        ),
        token: v.optional(v.pipe(v.string(), v.regex(/^[^\s]+$/))),
      }),
    )
    .output(ConsulSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServiceDiscoveryConsulId: t.procedure.input(v.object({ id: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
