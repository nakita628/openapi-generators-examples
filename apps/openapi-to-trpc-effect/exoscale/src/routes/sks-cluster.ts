import { initTRPC, TRPCError } from '@trpc/server'
import { Schema, SchemaTransformation } from 'effect'
import {
  AntiAffinityGroupRefSchema,
  DeployTargetRefSchema,
  InstanceTypeRefSchema,
  KubeletImageGcSchema,
  NetworkingSchema,
  NvidiaMigProfilesSchema,
  OperationSchema,
  PrivateNetworkRefSchema,
  SecurityGroupRefSchema,
  SksAuditCreateSchema,
  SksAuditUpdateSchema,
  SksClusterLabelsSchema,
  SksClusterSchema,
  SksNodepoolLabelsSchema,
  SksNodepoolSchema,
  SksNodepoolTaintsSchema,
  SksOidcSchema,
} from '../components'

const t = initTRPC.create()

export const sksClusterRouter = t.router({
  getSksClusterIdNodepoolSksNodepoolId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isUUID()),
          'sks-nodepool-id': Schema.String.check(Schema.isUUID()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SksNodepoolSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSksClusterIdNodepoolSksNodepoolId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isUUID()),
          'sks-nodepool-id': Schema.String.check(Schema.isUUID()),
          'anti-affinity-groups': Schema.optionalKey(
            Schema.Array(AntiAffinityGroupRefSchema)
              .check(Schema.isMaxLength(8), Schema.isUnique())
              .annotate({ description: 'Nodepool Anti-affinity Groups' }),
          ),
          description: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ).annotate({ description: 'Nodepool description' }),
          ),
          'public-ip-assignment': Schema.optionalKey(
            Schema.Literals(['inet4', 'dual']).annotate({
              description:
                'Configures public IP assignment of the Instances with:\n\n* IPv4 (`inet4`) addressing only;\n* both IPv4 and IPv6 (`dual`) addressing.',
            }),
          ),
          labels: Schema.optionalKey(
            SksNodepoolLabelsSchema.annotate({ description: 'Nodepool labels' }),
          ),
          taints: Schema.optionalKey(
            SksNodepoolTaintsSchema.annotate({ description: 'Nodepool taints' }),
          ),
          'security-groups': Schema.optionalKey(
            Schema.Array(SecurityGroupRefSchema)
              .check(Schema.isMaxLength(16), Schema.isUnique())
              .annotate({ description: 'Nodepool Security Groups' }),
          ),
          name: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ).annotate({ description: 'Nodepool name, lowercase only' }),
          ),
          'instance-type': Schema.optionalKey(
            InstanceTypeRefSchema.annotate({ description: 'Nodepool instances type' }),
          ),
          'private-networks': Schema.optionalKey(
            Schema.Array(PrivateNetworkRefSchema)
              .check(Schema.isMaxLength(16), Schema.isUnique())
              .annotate({ description: 'Nodepool Private Networks' }),
          ),
          'kubelet-image-gc': Schema.optionalKey(
            KubeletImageGcSchema.annotate({ description: 'Kubelet image GC options' }),
          ),
          'instance-prefix': Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 30, {
                expected: 'a string of at most 30 characters',
              }),
            ).annotate({
              description:
                'Prefix to apply to managed instances names (default: pool), lowercase only',
            }),
          ),
          'deploy-target': Schema.optionalKey(
            Schema.NullOr(DeployTargetRefSchema).annotate({
              description: 'Nodepool Deploy Target',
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
                Schema.isGreaterThanOrEqualToBigInt(20n),
                Schema.isLessThanOrEqualToBigInt(51200n),
              )
              .annotate({ description: 'Nodepool instances disk size in GiB' }),
          ),
          'nvidia-mig-profiles': Schema.optionalKey(
            Schema.NullOr(NvidiaMigProfilesSchema).annotate({ description: 'Nvidia MIG Profiles' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OperationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSksClusterIdNodepoolSksNodepoolId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isUUID()),
          'sks-nodepool-id': Schema.String.check(Schema.isUUID()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OperationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSksClusterIdAuthorityAuthorityCert: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isUUID()),
          authority: Schema.Literals(['control-plane', 'aggregation', 'kubelet']),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({ cacert: Schema.optionalKey(Schema.String) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSksClusterIdNodepoolSksNodepoolIdScale: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isUUID()),
          'sks-nodepool-id': Schema.String.check(Schema.isUUID()),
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
            .annotate({ description: 'Number of instances' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OperationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSksClusterIdUpgradeServiceLevel: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })))
    .output(Schema.toStandardSchemaV1(OperationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSksClusterIdRotateCsiCredentials: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })))
    .output(Schema.toStandardSchemaV1(OperationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSksClusterIdNodepoolSksNodepoolIdEvict: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isUUID()),
          'sks-nodepool-id': Schema.String.check(Schema.isUUID()),
          instances: Schema.optionalKey(
            Schema.Array(Schema.String.check(Schema.isUUID())).check(Schema.isUnique()),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OperationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSksCluster: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'sks-clusters': Schema.optionalKey(Schema.Array(SksClusterSchema)) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSksCluster: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          description: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 255, {
                  expected: 'a string of at most 255 characters',
                }),
              ),
            ).annotate({ description: 'Cluster description' }),
          ),
          labels: Schema.optionalKey(
            SksClusterLabelsSchema.annotate({ description: 'Cluster Labels' }),
          ),
          cni: Schema.optionalKey(
            Schema.Literals(['calico', 'cilium']).annotate({ description: 'Cluster CNI' }),
          ),
          'auto-upgrade': Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Enable auto upgrade of the control plane to the latest patch version available',
            }),
          ),
          networking: Schema.optionalKey(
            NetworkingSchema.annotate({ description: 'Cluster networking configuration' }),
          ),
          oidc: Schema.optionalKey(
            SksOidcSchema.annotate({ description: 'Cluster OpenID configmap' }),
          ),
          name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 255, {
              expected: 'a string of at most 255 characters',
            }),
          ).annotate({ description: 'Cluster name' }),
          'create-default-security-group': Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description:
                'Creates an ad-hoc security group based on the choice of the selected CNI',
            }),
          ),
          'enable-kube-proxy': Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Indicates whether to deploy the Kubernetes network proxy. When unspecified, defaults to `true` unless Cilium CNI is selected',
            }),
          ),
          level: Schema.Literals(['starter', 'pro']).annotate({
            description: 'Cluster service level',
          }),
          'feature-gates': Schema.optionalKey(
            Schema.Array(Schema.String)
              .check(Schema.isUnique())
              .annotate({
                description:
                  'A list of Kubernetes-only Alpha features to enable for API server component',
              }),
          ),
          addons: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'exoscale-cloud-controller',
                'exoscale-container-storage-interface',
                'metrics-server',
                'karpenter',
              ]),
            )
              .check(Schema.isUnique())
              .annotate({ description: 'Cluster addons' }),
          ),
          audit: Schema.optionalKey(
            SksAuditCreateSchema.annotate({ description: 'Kubernetes Audit Log Configuration' }),
          ),
          version: Schema.String.annotate({ description: 'Control plane Kubernetes version' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OperationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSksClusterId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })))
    .output(Schema.toStandardSchemaV1(SksClusterSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSksClusterId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isUUID()),
          description: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 255, {
                  expected: 'a string of at most 255 characters',
                }),
              ),
            ).annotate({ description: 'Cluster description' }),
          ),
          labels: Schema.optionalKey(
            SksClusterLabelsSchema.annotate({ description: 'Cluster labels' }),
          ),
          'auto-upgrade': Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Enable auto upgrade of the control plane to the latest patch version available',
            }),
          ),
          oidc: Schema.optionalKey(
            Schema.NullOr(SksOidcSchema).annotate({ description: 'Cluster OpenID configmap' }),
          ),
          name: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ).annotate({ description: 'Cluster name' }),
          ),
          'enable-operators-ca': Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Add or remove the operators certificate authority (CA) from the list of trusted CAs of the api server. The default value is true',
            }),
          ),
          'feature-gates': Schema.optionalKey(
            Schema.NullOr(Schema.Array(Schema.String).check(Schema.isUnique())).annotate({
              description:
                'A list of Kubernetes-only Alpha features to enable for API server component',
            }),
          ),
          addons: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'exoscale-cloud-controller',
                'exoscale-container-storage-interface',
                'metrics-server',
                'karpenter',
              ]),
            )
              .check(Schema.isUnique())
              .annotate({ description: 'Cluster addons' }),
          ),
          audit: Schema.optionalKey(
            SksAuditUpdateSchema.annotate({ description: 'Kubernetes Audit Log Configuration' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OperationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSksClusterId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })))
    .output(Schema.toStandardSchemaV1(OperationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSksClusterIdInspection: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })))
    .output(Schema.toStandardSchemaV1(Schema.Record(Schema.String, Schema.Unknown)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSksClusterIdRotateCcmCredentials: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })))
    .output(Schema.toStandardSchemaV1(OperationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSksClusterIdGenerateKarpenterNodepool: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })))
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ nodepool: Schema.optionalKey(Schema.String) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSksClusterIdGenerateKarpenterExoscaleNodeclass: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'exoscale-nodeclass': Schema.optionalKey(Schema.String) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSksClusterIdNodepool: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isUUID()),
          'anti-affinity-groups': Schema.optionalKey(
            Schema.Array(AntiAffinityGroupRefSchema)
              .check(Schema.isMaxLength(8), Schema.isUnique())
              .annotate({ description: 'Nodepool Anti-affinity Groups' }),
          ),
          description: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ).annotate({ description: 'Nodepool description' }),
          ),
          'public-ip-assignment': Schema.optionalKey(
            Schema.Literals(['inet4', 'dual']).annotate({
              description:
                'Configures public IP assignment of the Instances with:\n\n* IPv4 (`inet4`) addressing only (default);\n* both IPv4 and IPv6 (`dual`) addressing.',
            }),
          ),
          labels: Schema.optionalKey(
            SksNodepoolLabelsSchema.annotate({ description: 'Nodepool labels' }),
          ),
          taints: Schema.optionalKey(
            SksNodepoolTaintsSchema.annotate({ description: 'Nodepool taints' }),
          ),
          'security-groups': Schema.optionalKey(
            Schema.Array(SecurityGroupRefSchema)
              .check(Schema.isMaxLength(16), Schema.isUnique())
              .annotate({ description: 'Nodepool Security Groups' }),
          ),
          name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 255, {
              expected: 'a string of at most 255 characters',
            }),
          ).annotate({ description: 'Nodepool name, lowercase only' }),
          'instance-type': InstanceTypeRefSchema.annotate({
            description: 'Nodepool instances type',
          }),
          'private-networks': Schema.optionalKey(
            Schema.Array(PrivateNetworkRefSchema)
              .check(Schema.isMaxLength(16), Schema.isUnique())
              .annotate({ description: 'Nodepool Private Networks' }),
          ),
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
            .annotate({ description: 'Number of instances' }),
          'kubelet-image-gc': Schema.optionalKey(
            KubeletImageGcSchema.annotate({ description: 'Kubelet image GC options' }),
          ),
          'instance-prefix': Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 30, {
                expected: 'a string of at most 30 characters',
              }),
            ).annotate({
              description: 'Prefix to apply to instances names (default: pool), lowercase only',
            }),
          ),
          'deploy-target': Schema.optionalKey(
            DeployTargetRefSchema.annotate({ description: 'Nodepool Deploy Target' }),
          ),
          addons: Schema.optionalKey(
            Schema.Array(Schema.Literal('storage-lvm'))
              .check(Schema.isUnique())
              .annotate({ description: 'Nodepool addons' }),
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
              Schema.isGreaterThanOrEqualToBigInt(20n),
              Schema.isLessThanOrEqualToBigInt(51200n),
            )
            .annotate({ description: 'Nodepool instances disk size in GiB' }),
          'nvidia-mig-profiles': Schema.optionalKey(
            NvidiaMigProfilesSchema.annotate({ description: 'Nvidia MIG Profiles' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OperationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSksClusterIdRotateKarpenterCredentials: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })))
    .output(Schema.toStandardSchemaV1(OperationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSksClusterIdRotateOperatorsCa: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })))
    .output(Schema.toStandardSchemaV1(OperationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSksClusterIdUpgrade: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isUUID()),
          version: Schema.String.annotate({ description: 'Control plane Kubernetes version' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OperationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
