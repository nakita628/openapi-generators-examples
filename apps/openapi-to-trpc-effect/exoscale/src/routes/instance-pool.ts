import { initTRPC, TRPCError } from '@trpc/server'
import { Schema, SchemaTransformation } from 'effect'
import {
  AntiAffinityGroupRefSchema,
  DeployTargetRefSchema,
  ElasticIpRefSchema,
  InstancePoolSchema,
  InstanceTypeRefSchema,
  LabelsSchema,
  OperationSchema,
  PrivateNetworkRefSchema,
  SecurityGroupRefSchema,
  SshKeyRefSchema,
  TemplateRefSchema,
} from '../components'

const t = initTRPC.create()

export const instancePoolRouter = t.router({
  putInstancePoolIdScale: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isUUID()),
          size: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
              Schema.isGreaterThanOrEqualToBigInt(0n),
            )
            .annotate({ description: 'Number of managed Instances' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OperationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInstancePool: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'instance-pools': Schema.optionalKey(Schema.Array(InstancePoolSchema)) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInstancePool: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'application-consistent-snapshot-enabled': Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Enable application consistent snapshots' }),
          ),
          'anti-affinity-groups': Schema.optionalKey(
            Schema.Array(AntiAffinityGroupRefSchema)
              .check(Schema.isUnique())
              .annotate({ description: 'Instance Pool Anti-affinity Groups' }),
          ),
          description: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ).annotate({ description: 'Instance Pool description' }),
          ),
          'public-ip-assignment': Schema.optionalKey(
            Schema.Literals(['inet4', 'dual', 'none']).annotate({
              description:
                "Determines public IP assignment of the Instances. Type `none` is final and can't be changed later on.",
            }),
          ),
          labels: Schema.optionalKey(
            LabelsSchema.annotate({ description: 'Instance Pool Labels' }),
          ),
          'security-groups': Schema.optionalKey(
            Schema.Array(SecurityGroupRefSchema)
              .check(Schema.isUnique())
              .annotate({ description: 'Instance Pool Security Groups' }),
          ),
          'elastic-ips': Schema.optionalKey(
            Schema.Array(ElasticIpRefSchema)
              .check(Schema.isUnique())
              .annotate({ description: 'Instances Elastic IPs' }),
          ),
          name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 255, {
              expected: 'a string of at most 255 characters',
            }),
          ).annotate({ description: 'Instance Pool name' }),
          'instance-type': InstanceTypeRefSchema.annotate({ description: 'Instances type' }),
          'min-available': Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
                Schema.isGreaterThanOrEqualToBigInt(0n),
              )
              .annotate({ description: 'Minimum number of running Instances' }),
          ),
          'private-networks': Schema.optionalKey(
            Schema.Array(PrivateNetworkRefSchema)
              .check(Schema.isUnique())
              .annotate({ description: 'Instance Pool Private Networks' }),
          ),
          template: TemplateRefSchema.annotate({ description: 'Instances template' }),
          size: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
              Schema.isGreaterThanBigInt(0n),
            )
            .annotate({ description: 'Number of Instances' }),
          'ssh-key': Schema.optionalKey(
            SshKeyRefSchema.annotate({ description: 'Instances SSH key' }),
          ),
          'instance-prefix': Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 30, {
                expected: 'a string of at most 30 characters',
              }),
            ).annotate({ description: 'Prefix to apply to Instances names (default: pool)' }),
          ),
          'user-data': Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 32768, {
                expected: 'a string of at most 32768 characters',
              }),
            ).annotate({ description: 'Instances Cloud-init user-data' }),
          ),
          'deploy-target': Schema.optionalKey(
            DeployTargetRefSchema.annotate({ description: 'Deploy Target to deploy Instances on' }),
          ),
          'ipv6-enabled': Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Enable IPv6. DEPRECATED: use `public-ip-assignments`.',
            }),
          ),
          'disk-size': Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
              Schema.isGreaterThanOrEqualToBigInt(10n),
              Schema.isLessThanOrEqualToBigInt(51200n),
            )
            .annotate({ description: 'Instances disk size in GiB' }),
          'ssh-keys': Schema.optionalKey(
            Schema.Array(SshKeyRefSchema)
              .check(Schema.isUnique())
              .annotate({ description: 'Instances SSH Keys' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OperationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInstancePoolId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })))
    .output(Schema.toStandardSchemaV1(InstancePoolSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putInstancePoolId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isUUID()),
          'application-consistent-snapshot-enabled': Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Enable application consistent snapshots' }),
          ),
          'anti-affinity-groups': Schema.optionalKey(
            Schema.NullOr(
              Schema.Array(AntiAffinityGroupRefSchema).check(Schema.isUnique()),
            ).annotate({ description: 'Instance Pool Anti-affinity Groups' }),
          ),
          description: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ).annotate({ description: 'Instance Pool description' }),
          ),
          'public-ip-assignment': Schema.optionalKey(
            Schema.Literals(['inet4', 'dual']).annotate({
              description: 'Determines public IP assignment of the Instances.',
            }),
          ),
          labels: Schema.optionalKey(
            LabelsSchema.annotate({ description: 'Instance Pool Labels' }),
          ),
          'security-groups': Schema.optionalKey(
            Schema.NullOr(Schema.Array(SecurityGroupRefSchema).check(Schema.isUnique())).annotate({
              description: 'Instance Pool Security Groups',
            }),
          ),
          'elastic-ips': Schema.optionalKey(
            Schema.NullOr(Schema.Array(ElasticIpRefSchema)).annotate({
              description: 'Instances Elastic IPs',
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ).annotate({ description: 'Instance Pool name' }),
          ),
          'instance-type': Schema.optionalKey(
            InstanceTypeRefSchema.annotate({ description: 'Instances type' }),
          ),
          'min-available': Schema.optionalKey(
            Schema.NullOr(
              Schema.Union([
                Schema.BigInt,
                Schema.Number.check(Schema.isInt()),
                Schema.String.check(Schema.isPattern(/^-?\d+$/)),
              ])
                .pipe(
                  Schema.decodeTo(
                    Schema.BigInt,
                    SchemaTransformation.transform({
                      decode: (input) => BigInt(input),
                      encode: (output) => output,
                    }),
                  ),
                )
                .check(
                  Schema.isBetweenBigInt({
                    minimum: -9223372036854775808n,
                    maximum: 9223372036854775807n,
                  }),
                  Schema.isGreaterThanOrEqualToBigInt(0n),
                ),
            ).annotate({ description: 'Minimum number of running Instances' }),
          ),
          'private-networks': Schema.optionalKey(
            Schema.NullOr(Schema.Array(PrivateNetworkRefSchema).check(Schema.isUnique())).annotate({
              description: 'Instance Pool Private Networks',
            }),
          ),
          template: Schema.optionalKey(
            TemplateRefSchema.annotate({ description: 'Instances template' }),
          ),
          'ssh-key': Schema.optionalKey(
            Schema.NullOr(SshKeyRefSchema).annotate({ description: 'Instances SSH key' }),
          ),
          'instance-prefix': Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Prefix to apply to Instances names (default: pool)',
            }),
          ),
          'user-data': Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
              ),
            ).annotate({ description: 'Instances Cloud-init user-data' }),
          ),
          'deploy-target': Schema.optionalKey(
            Schema.NullOr(DeployTargetRefSchema).annotate({
              description: 'Instance Pool Deploy Target',
            }),
          ),
          'ipv6-enabled': Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Enable IPv6. DEPRECATED: use `public-ip-assignments`.',
            }),
          ),
          'disk-size': Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
                Schema.isGreaterThanOrEqualToBigInt(10n),
                Schema.isLessThanOrEqualToBigInt(51200n),
              )
              .annotate({ description: 'Instances disk size in GiB' }),
          ),
          'ssh-keys': Schema.optionalKey(
            Schema.NullOr(Schema.Array(SshKeyRefSchema).check(Schema.isUnique())).annotate({
              description: 'Instances SSH keys',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OperationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteInstancePoolId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })))
    .output(Schema.toStandardSchemaV1(OperationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteInstancePoolIdField: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isUUID()),
          field: Schema.Literals([
            'anti-affinity-groups',
            'description',
            'labels',
            'security-groups',
            'elastic-ips',
            'private-networks',
            'ssh-key',
            'user-data',
            'deploy-target',
            'ipv6-enabled',
          ]),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OperationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putInstancePoolIdEvict: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isUUID()),
          instances: Schema.optionalKey(Schema.Array(Schema.String.check(Schema.isUUID()))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OperationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
