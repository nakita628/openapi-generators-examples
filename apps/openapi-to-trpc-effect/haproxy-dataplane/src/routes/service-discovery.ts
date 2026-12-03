import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import {
  AwsFiltersSchema,
  AwsRegionSchema,
  AwsRegionsSchema,
  ConsulSchema,
  ConsulsSchema,
} from '../components'

const t = initTRPC.create()

export const serviceDiscoveryRouter = t.router({
  getServiceDiscoveryAws: t.procedure
    .output(Schema.toStandardSchemaV1(AwsRegionsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServiceDiscoveryAws: t.procedure
    .input(Schema.toStandardSchemaV1(AwsRegionSchema))
    .output(Schema.toStandardSchemaV1(AwsRegionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServiceDiscoveryAwsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(AwsRegionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServiceDiscoveryAwsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          access_key_id: Schema.optionalKey(
            Schema.String.annotate({ description: 'AWS Access Key ID.' }),
          ),
          allowlist: Schema.optionalKey(
            Schema.Array(AwsFiltersSchema).annotate({
              description: 'Specify the AWS filters used to filter the EC2 instances to add',
            }),
          ),
          denylist: Schema.optionalKey(
            Schema.Array(AwsFiltersSchema).annotate({
              description: 'Specify the AWS filters used to filter the EC2 instances to ignore',
            }),
          ),
          description: Schema.optionalKey(Schema.String),
          enabled: Schema.Boolean,
          ipv4_address: Schema.Literals(['private', 'public']).annotate({
            description:
              'Select which IPv4 address the Service Discovery has to use for the backend server entry',
          }),
          name: Schema.String,
          region: Schema.String,
          retry_timeout: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
          ).annotate({
            description: 'Duration in seconds in-between data pulling requests to the AWS region',
          }),
          secret_access_key: Schema.optionalKey(
            Schema.String.annotate({ description: 'AWS Secret Access Key.' }),
          ),
          server_slots_base: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(10)),
          ),
          server_slots_growth_increment: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          server_slots_growth_type: Schema.Literals(['linear', 'exponential']).pipe(
            Schema.withDecodingDefault(Effect.succeed('exponential')),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AwsRegionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServiceDiscoveryAwsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServiceDiscoveryConsul: t.procedure
    .output(Schema.toStandardSchemaV1(ConsulsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServiceDiscoveryConsul: t.procedure
    .input(Schema.toStandardSchemaV1(ConsulSchema))
    .output(Schema.toStandardSchemaV1(ConsulSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServiceDiscoveryConsulId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(ConsulSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServiceDiscoveryConsulId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          address: Schema.String.check(Schema.isPattern(/^[^\s]+$/)),
          defaults: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Name of the defaults section to be used in backends created by this service',
            }),
          ),
          description: Schema.optionalKey(Schema.String),
          enabled: Schema.Boolean,
          health_check_policy: Schema.Literals(['none', 'any', 'all', 'min'])
            .pipe(Schema.withDecodingDefault(Effect.succeed('none')))
            .annotate({
              description:
                "Defines the health check conditions required for each node to be considered valid for the service.\n  none: all nodes are considered valid\n  any: a node is considered valid if any one health check is 'passing'\n  all: a node is considered valid if all health checks are 'passing'\n  min: a node is considered valid if the number of 'passing' checks is greater or equal to the 'health_check_policy_min' value.\n    If the node has less health checks configured then 'health_check_policy_min' it is considered invalid.",
            }),
          health_check_policy_min: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          mode: Schema.Literals(['http', 'https']).pipe(
            Schema.withDecodingDefault(Effect.succeed('http')),
          ),
          name: Schema.optionalKey(Schema.String),
          namespace: Schema.optionalKey(Schema.String),
          port: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(65535),
          ),
          retry_timeout: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
          ).annotate({
            description:
              'Duration in seconds in-between data pulling requests to the consul server',
          }),
          server_slots_base: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(10)),
          ),
          server_slots_growth_increment: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          server_slots_growth_type: Schema.Literals(['linear', 'exponential']).pipe(
            Schema.withDecodingDefault(Effect.succeed('exponential')),
          ),
          service_allowlist: Schema.optionalKey(
            Schema.Array(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
          ),
          service_denylist: Schema.optionalKey(
            Schema.Array(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
          ),
          service_name_regexp: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Regular expression used to filter services by name.',
            }),
          ),
          token: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ConsulSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServiceDiscoveryConsulId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
