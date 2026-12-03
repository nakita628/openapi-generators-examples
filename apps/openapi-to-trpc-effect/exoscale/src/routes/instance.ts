import { initTRPC, TRPCError } from '@trpc/server'
import { Schema, SchemaTransformation } from 'effect'
import {
  AntiAffinityGroupRefSchema,
  DeployTargetRefSchema,
  InstancePasswordSchema,
  InstanceSchema,
  InstanceStateSchema,
  InstanceTypeRefSchema,
  InstanceTypeSchema,
  LabelsSchema,
  ManagerSchema,
  OperationSchema,
  PublicIpAssignmentSchema,
  SecurityGroupRefSchema,
  SecurityGroupSchema,
  SshKeyRefSchema,
  SshKeySchema,
  TemplateRefSchema,
  TemplateSchema,
} from '../components'

const t = initTRPC.create()

export const instanceRouter = t.router({
  postInstanceIdCreateSnapshot: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })))
    .output(Schema.toStandardSchemaV1(OperationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInstanceIdPassword: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })))
    .output(Schema.toStandardSchemaV1(InstancePasswordSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putInstanceIdResizeDisk: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isUUID()),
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
            .annotate({ description: 'Instance disk size in GiB' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OperationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putInstanceIdResetPassword: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })))
    .output(Schema.toStandardSchemaV1(OperationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putInstanceIdStart: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isUUID()),
          'rescue-profile': Schema.optionalKey(
            Schema.Literals(['netboot-efi', 'netboot']).annotate({
              description:
                'Boot in Rescue Mode, using named profile (supported: netboot, netboot-efi)',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OperationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInstanceIdEnableTpm: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })))
    .output(Schema.toStandardSchemaV1(OperationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putInstanceIdScale: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isUUID()),
          'instance-type': InstanceTypeRefSchema.annotate({ description: 'Instance Type' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OperationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putInstanceIdStop: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })))
    .output(Schema.toStandardSchemaV1(OperationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putInstanceIdAddProtection: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })))
    .output(Schema.toStandardSchemaV1(OperationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteInstanceIdField: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isUUID()),
          field: Schema.Literal('labels'),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OperationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putInstanceIdRemoveProtection: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })))
    .output(Schema.toStandardSchemaV1(OperationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putInstanceIdReset: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isUUID()),
          template: Schema.optionalKey(
            TemplateRefSchema.annotate({ description: 'Template to recreate Instance from' }),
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
              .annotate({ description: 'Instance disk size in GiB' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OperationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInstanceId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })))
    .output(Schema.toStandardSchemaV1(InstanceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putInstanceId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isUUID()),
          name: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ).annotate({ description: 'Instance name' }),
          ),
          'user-data': Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 32768, {
                expected: 'a string of at most 32768 characters',
              }),
            ).annotate({ description: 'Instance Cloud-init user-data (base64 encoded)' }),
          ),
          'public-ip-assignment': Schema.optionalKey(
            PublicIpAssignmentSchema.annotate({ description: 'Assign public IP to the Instance' }),
          ),
          labels: Schema.optionalKey(
            Schema.NullOr(LabelsSchema).annotate({ description: 'Resource labels' }),
          ),
          'application-consistent-snapshot-enabled': Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Enable/Disable Application Consistent Snapshot for Instance',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OperationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteInstanceId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })))
    .output(Schema.toStandardSchemaV1(OperationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putInstanceIdReboot: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })))
    .output(Schema.toStandardSchemaV1(OperationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInstance: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'manager-id': Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          'manager-type': Schema.optionalKey(Schema.Literal('instance-pool')),
          'ip-address': Schema.optionalKey(Schema.String),
          labels: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          instances: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                'public-ip-assignment': Schema.optionalKey(
                  PublicIpAssignmentSchema.annotate({
                    description: 'Instance public IP assignment',
                  }),
                ),
                labels: Schema.optionalKey(
                  LabelsSchema.annotate({ description: 'Resource labels' }),
                ),
                'security-groups': Schema.optionalKey(
                  Schema.Array(SecurityGroupSchema).annotate({
                    description: 'Instance Security Groups',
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
                  ).annotate({ description: 'Instance name' }),
                ),
                'instance-type': Schema.optionalKey(
                  InstanceTypeSchema.annotate({ description: 'Instance Type' }),
                ),
                'private-networks': Schema.optionalKey(
                  Schema.Array(
                    Schema.Struct({
                      id: Schema.optionalKey(
                        Schema.String.check(Schema.isUUID()).annotate({
                          description: 'Private Network ID',
                        }),
                      ),
                      'mac-address': Schema.optionalKey(
                        Schema.String.annotate({ description: 'Private Network MAC address' }),
                      ),
                    }).annotate({ description: 'Private Network' }),
                  ).annotate({ description: 'Instance Private Networks' }),
                ),
                template: Schema.optionalKey(
                  TemplateSchema.annotate({ description: 'Instance Template' }),
                ),
                state: Schema.optionalKey(
                  InstanceStateSchema.annotate({ description: 'Instance state' }),
                ),
                'ssh-key': Schema.optionalKey(
                  SshKeySchema.annotate({ description: 'Instance SSH Key' }),
                ),
                'mac-address': Schema.optionalKey(
                  Schema.String.annotate({ description: 'Instance MAC address' }),
                ),
                manager: Schema.optionalKey(
                  ManagerSchema.annotate({ description: 'Instance manager' }),
                ),
                'ipv6-address': Schema.optionalKey(
                  Schema.String.annotate({ description: 'Instance IPv6 address' }),
                ),
                id: Schema.optionalKey(
                  Schema.String.check(Schema.isUUID()).annotate({ description: 'Instance ID' }),
                ),
                'ssh-keys': Schema.optionalKey(
                  Schema.Array(SshKeySchema).annotate({ description: 'Instance SSH Keys' }),
                ),
                'created-at': Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ).annotate({ description: 'Instance creation date' }),
                ),
                'public-ip': Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(
                      /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/,
                    ),
                  ).annotate({ description: 'Instance public IPv4 address' }),
                ),
              }).annotate({ description: 'Instance' }),
            ),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInstance: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'application-consistent-snapshot-enabled': Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Enable application-consistent snapshot for the instance',
            }),
          ),
          'anti-affinity-groups': Schema.optionalKey(
            Schema.Array(AntiAffinityGroupRefSchema)
              .check(Schema.isUnique())
              .annotate({ description: 'Instance Anti-affinity Groups' }),
          ),
          'public-ip-assignment': Schema.optionalKey(
            PublicIpAssignmentSchema.annotate({ description: 'Assign public IP to the Instance' }),
          ),
          labels: Schema.optionalKey(LabelsSchema.annotate({ description: 'Resource labels' })),
          'auto-start': Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Start Instance on creation (default: true)' }),
          ),
          'security-groups': Schema.optionalKey(
            Schema.Array(SecurityGroupRefSchema)
              .check(Schema.isUnique())
              .annotate({ description: 'Instance Security Groups' }),
          ),
          name: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ).annotate({ description: 'Instance name' }),
          ),
          'instance-type': InstanceTypeRefSchema.annotate({ description: 'Instance Type' }),
          template: TemplateRefSchema.annotate({ description: 'Instance Template' }),
          'secureboot-enabled': Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Enable secure boot' }),
          ),
          'ssh-key': Schema.optionalKey(
            SshKeyRefSchema.annotate({
              description: 'Instance SSH Key',
              jsonSchemaDeprecated: true,
            }),
          ),
          'user-data': Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 32768, {
                expected: 'a string of at most 32768 characters',
              }),
            ).annotate({ description: 'Instance Cloud-init user-data (base64 encoded)' }),
          ),
          'tpm-enabled': Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Enable Trusted Platform Module (TPM)' }),
          ),
          'deploy-target': Schema.optionalKey(
            DeployTargetRefSchema.annotate({ description: 'Instance Deploy Target' }),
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
            .annotate({ description: 'Instance disk size in GiB' }),
          'ssh-keys': Schema.optionalKey(
            Schema.Array(SshKeyRefSchema)
              .check(Schema.isUnique())
              .annotate({ description: 'Instance SSH Keys' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OperationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInstanceInstanceIdRevertSnapshot: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'instance-id': Schema.String.check(Schema.isUUID()),
          id: Schema.String.check(Schema.isUUID()).annotate({ description: 'Snapshot ID' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OperationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
