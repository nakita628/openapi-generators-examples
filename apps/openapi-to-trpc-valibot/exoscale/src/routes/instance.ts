import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInstanceIdPassword: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(InstancePasswordSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putInstanceIdResizeDisk: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        'disk-size': v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(10n),
            v.maxValue(51200n),
          ),
          v.description('Instance disk size in GiB'),
        ),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putInstanceIdResetPassword: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putInstanceIdStart: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        'rescue-profile': v.optional(
          v.pipe(
            v.picklist(['netboot-efi', 'netboot']),
            v.description(
              'Boot in Rescue Mode, using named profile (supported: netboot, netboot-efi)',
            ),
          ),
        ),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInstanceIdEnableTpm: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putInstanceIdScale: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        'instance-type': v.pipe(InstanceTypeRefSchema, v.description('Instance Type')),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putInstanceIdStop: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putInstanceIdAddProtection: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteInstanceIdField: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        field: v.literal('labels'),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putInstanceIdRemoveProtection: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putInstanceIdReset: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        template: v.optional(
          v.pipe(TemplateRefSchema, v.description('Template to recreate Instance from')),
        ),
        'disk-size': v.optional(
          v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
              v.minValue(10n),
              v.maxValue(51200n),
            ),
            v.description('Instance disk size in GiB'),
          ),
        ),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInstanceId: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(InstanceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putInstanceId: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        name: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
            v.description('Instance name'),
          ),
        ),
        'user-data': v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(32768)),
            v.description('Instance Cloud-init user-data (base64 encoded)'),
          ),
        ),
        'public-ip-assignment': v.optional(
          v.pipe(PublicIpAssignmentSchema, v.description('Assign public IP to the Instance')),
        ),
        labels: v.optional(v.pipe(v.nullable(LabelsSchema), v.description('Resource labels'))),
        'application-consistent-snapshot-enabled': v.optional(
          v.pipe(
            v.boolean(),
            v.description('Enable/Disable Application Consistent Snapshot for Instance'),
          ),
        ),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteInstanceId: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putInstanceIdReboot: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInstance: t.procedure
    .input(
      v.partial(
        v.object({
          'manager-id': v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          'manager-type': v.literal('instance-pool'),
          'ip-address': v.string(),
          labels: v.string(),
        }),
      ),
    )
    .output(
      v.partial(
        v.object({
          instances: v.array(
            v.pipe(
              v.partial(
                v.object({
                  'public-ip-assignment': v.pipe(
                    PublicIpAssignmentSchema,
                    v.description('Instance public IP assignment'),
                  ),
                  labels: v.pipe(LabelsSchema, v.description('Resource labels')),
                  'security-groups': v.pipe(
                    v.array(SecurityGroupSchema),
                    v.description('Instance Security Groups'),
                  ),
                  name: v.pipe(
                    v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
                    v.description('Instance name'),
                  ),
                  'instance-type': v.pipe(InstanceTypeSchema, v.description('Instance Type')),
                  'private-networks': v.pipe(
                    v.array(
                      v.pipe(
                        v.partial(
                          v.object({
                            id: v.pipe(
                              v.pipe(
                                v.string(),
                                v.regex(
                                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                                ),
                              ),
                              v.description('Private Network ID'),
                            ),
                            'mac-address': v.pipe(
                              v.string(),
                              v.description('Private Network MAC address'),
                            ),
                          }),
                        ),
                        v.description('Private Network'),
                      ),
                    ),
                    v.description('Instance Private Networks'),
                  ),
                  template: v.pipe(TemplateSchema, v.description('Instance Template')),
                  state: v.pipe(InstanceStateSchema, v.description('Instance state')),
                  'ssh-key': v.pipe(SshKeySchema, v.description('Instance SSH Key')),
                  'mac-address': v.pipe(v.string(), v.description('Instance MAC address')),
                  manager: v.pipe(ManagerSchema, v.description('Instance manager')),
                  'ipv6-address': v.pipe(v.string(), v.description('Instance IPv6 address')),
                  id: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                      ),
                    ),
                    v.description('Instance ID'),
                  ),
                  'ssh-keys': v.pipe(v.array(SshKeySchema), v.description('Instance SSH Keys')),
                  'created-at': v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ),
                    v.description('Instance creation date'),
                  ),
                  'public-ip': v.pipe(
                    v.pipe(v.string(), v.ipv4()),
                    v.description('Instance public IPv4 address'),
                  ),
                }),
              ),
              v.description('Instance'),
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
      v.object({
        'application-consistent-snapshot-enabled': v.optional(
          v.pipe(
            v.boolean(),
            v.description('Enable application-consistent snapshot for the instance'),
          ),
        ),
        'anti-affinity-groups': v.optional(
          v.pipe(
            v.pipe(
              v.array(AntiAffinityGroupRefSchema),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('Instance Anti-affinity Groups'),
          ),
        ),
        'public-ip-assignment': v.optional(
          v.pipe(PublicIpAssignmentSchema, v.description('Assign public IP to the Instance')),
        ),
        labels: v.optional(v.pipe(LabelsSchema, v.description('Resource labels'))),
        'auto-start': v.optional(
          v.pipe(v.boolean(), v.description('Start Instance on creation (default: true)')),
        ),
        'security-groups': v.optional(
          v.pipe(
            v.pipe(
              v.array(SecurityGroupRefSchema),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('Instance Security Groups'),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
            v.description('Instance name'),
          ),
        ),
        'instance-type': v.pipe(InstanceTypeRefSchema, v.description('Instance Type')),
        template: v.pipe(TemplateRefSchema, v.description('Instance Template')),
        'secureboot-enabled': v.optional(v.pipe(v.boolean(), v.description('Enable secure boot'))),
        'ssh-key': v.optional(
          v.pipe(
            SshKeyRefSchema,
            v.description('Instance SSH Key'),
            v.metadata({ deprecated: true }),
          ),
        ),
        'user-data': v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(32768)),
            v.description('Instance Cloud-init user-data (base64 encoded)'),
          ),
        ),
        'tpm-enabled': v.optional(
          v.pipe(v.boolean(), v.description('Enable Trusted Platform Module (TPM)')),
        ),
        'deploy-target': v.optional(
          v.pipe(DeployTargetRefSchema, v.description('Instance Deploy Target')),
        ),
        'ipv6-enabled': v.optional(
          v.pipe(
            v.boolean(),
            v.description('Enable IPv6. DEPRECATED: use `public-ip-assignments`.'),
          ),
        ),
        'disk-size': v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(10n),
            v.maxValue(51200n),
          ),
          v.description('Instance disk size in GiB'),
        ),
        'ssh-keys': v.optional(
          v.pipe(
            v.pipe(
              v.array(SshKeyRefSchema),
              v.check((input) => new Set(input).size === input.length),
            ),
            v.description('Instance SSH Keys'),
          ),
        ),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInstanceInstanceIdRevertSnapshot: t.procedure
    .input(
      v.object({
        'instance-id': v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Snapshot ID'),
        ),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
