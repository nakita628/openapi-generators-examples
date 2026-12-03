import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
    .input(z.object({ id: z.uuid() }))
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInstanceIdPassword: t.procedure
    .input(z.object({ id: z.uuid() }))
    .output(InstancePasswordSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putInstanceIdResizeDisk: t.procedure
    .input(
      z.object({
        id: z.uuid(),
        'disk-size': z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(10n).max(51200n))
          .meta({ description: 'Instance disk size in GiB' }),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putInstanceIdResetPassword: t.procedure
    .input(z.object({ id: z.uuid() }))
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putInstanceIdStart: t.procedure
    .input(
      z.object({
        id: z.uuid(),
        'rescue-profile': z
          .enum(['netboot-efi', 'netboot'])
          .meta({
            description:
              'Boot in Rescue Mode, using named profile (supported: netboot, netboot-efi)',
          })
          .exactOptional(),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInstanceIdEnableTpm: t.procedure
    .input(z.object({ id: z.uuid() }))
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putInstanceIdScale: t.procedure
    .input(
      z.object({
        id: z.uuid(),
        'instance-type': InstanceTypeRefSchema.meta({ description: 'Instance Type' }),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putInstanceIdStop: t.procedure
    .input(z.object({ id: z.uuid() }))
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putInstanceIdAddProtection: t.procedure
    .input(z.object({ id: z.uuid() }))
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteInstanceIdField: t.procedure
    .input(z.object({ id: z.uuid(), field: z.literal('labels') }))
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putInstanceIdRemoveProtection: t.procedure
    .input(z.object({ id: z.uuid() }))
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putInstanceIdReset: t.procedure
    .input(
      z.object({
        id: z.uuid(),
        template: TemplateRefSchema.meta({
          description: 'Template to recreate Instance from',
        }).exactOptional(),
        'disk-size': z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(10n).max(51200n))
          .meta({ description: 'Instance disk size in GiB' })
          .exactOptional(),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInstanceId: t.procedure
    .input(z.object({ id: z.uuid() }))
    .output(InstanceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putInstanceId: t.procedure
    .input(
      z.object({
        id: z.uuid(),
        name: z.string().min(1).max(255).meta({ description: 'Instance name' }).exactOptional(),
        'user-data': z
          .string()
          .min(1)
          .max(32768)
          .meta({ description: 'Instance Cloud-init user-data (base64 encoded)' })
          .exactOptional(),
        'public-ip-assignment': PublicIpAssignmentSchema.meta({
          description: 'Assign public IP to the Instance',
        }).exactOptional(),
        labels: LabelsSchema.nullable().meta({ description: 'Resource labels' }).exactOptional(),
        'application-consistent-snapshot-enabled': z
          .boolean()
          .meta({ description: 'Enable/Disable Application Consistent Snapshot for Instance' })
          .exactOptional(),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteInstanceId: t.procedure
    .input(z.object({ id: z.uuid() }))
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putInstanceIdReboot: t.procedure
    .input(z.object({ id: z.uuid() }))
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInstance: t.procedure
    .input(
      z.object({
        'manager-id': z.uuid().exactOptional(),
        'manager-type': z.literal('instance-pool').exactOptional(),
        'ip-address': z.string().exactOptional(),
        labels: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        instances: z
          .array(
            z
              .object({
                'public-ip-assignment': PublicIpAssignmentSchema.meta({
                  description: 'Instance public IP assignment',
                }).exactOptional(),
                labels: LabelsSchema.meta({ description: 'Resource labels' }).exactOptional(),
                'security-groups': z
                  .array(SecurityGroupSchema)
                  .meta({ description: 'Instance Security Groups' })
                  .exactOptional(),
                name: z
                  .string()
                  .min(1)
                  .max(255)
                  .meta({ description: 'Instance name' })
                  .exactOptional(),
                'instance-type': InstanceTypeSchema.meta({
                  description: 'Instance Type',
                }).exactOptional(),
                'private-networks': z
                  .array(
                    z
                      .object({
                        id: z.uuid().meta({ description: 'Private Network ID' }).exactOptional(),
                        'mac-address': z
                          .string()
                          .meta({ description: 'Private Network MAC address' })
                          .exactOptional(),
                      })
                      .meta({ description: 'Private Network' }),
                  )
                  .meta({ description: 'Instance Private Networks' })
                  .exactOptional(),
                template: TemplateSchema.meta({ description: 'Instance Template' }).exactOptional(),
                state: InstanceStateSchema.meta({ description: 'Instance state' }).exactOptional(),
                'ssh-key': SshKeySchema.meta({ description: 'Instance SSH Key' }).exactOptional(),
                'mac-address': z
                  .string()
                  .meta({ description: 'Instance MAC address' })
                  .exactOptional(),
                manager: ManagerSchema.meta({ description: 'Instance manager' }).exactOptional(),
                'ipv6-address': z
                  .string()
                  .meta({ description: 'Instance IPv6 address' })
                  .exactOptional(),
                id: z.uuid().meta({ description: 'Instance ID' }).exactOptional(),
                'ssh-keys': z
                  .array(SshKeySchema)
                  .meta({ description: 'Instance SSH Keys' })
                  .exactOptional(),
                'created-at': z.iso
                  .datetime({ offset: true })
                  .meta({ description: 'Instance creation date' })
                  .exactOptional(),
                'public-ip': z
                  .ipv4()
                  .meta({ description: 'Instance public IPv4 address' })
                  .exactOptional(),
              })
              .meta({ description: 'Instance' }),
          )
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInstance: t.procedure
    .input(
      z.object({
        'application-consistent-snapshot-enabled': z
          .boolean()
          .meta({ description: 'Enable application-consistent snapshot for the instance' })
          .exactOptional(),
        'anti-affinity-groups': z
          .array(AntiAffinityGroupRefSchema)
          .refine((val) => new Set(val).size === val.length)
          .meta({ description: 'Instance Anti-affinity Groups' })
          .exactOptional(),
        'public-ip-assignment': PublicIpAssignmentSchema.meta({
          description: 'Assign public IP to the Instance',
        }).exactOptional(),
        labels: LabelsSchema.meta({ description: 'Resource labels' }).exactOptional(),
        'auto-start': z
          .boolean()
          .meta({ description: 'Start Instance on creation (default: true)' })
          .exactOptional(),
        'security-groups': z
          .array(SecurityGroupRefSchema)
          .refine((val) => new Set(val).size === val.length)
          .meta({ description: 'Instance Security Groups' })
          .exactOptional(),
        name: z.string().min(1).max(255).meta({ description: 'Instance name' }).exactOptional(),
        'instance-type': InstanceTypeRefSchema.meta({ description: 'Instance Type' }),
        template: TemplateRefSchema.meta({ description: 'Instance Template' }),
        'secureboot-enabled': z
          .boolean()
          .meta({ description: 'Enable secure boot' })
          .exactOptional(),
        'ssh-key': SshKeyRefSchema.meta({
          description: 'Instance SSH Key',
          deprecated: true,
        }).exactOptional(),
        'user-data': z
          .string()
          .min(1)
          .max(32768)
          .meta({ description: 'Instance Cloud-init user-data (base64 encoded)' })
          .exactOptional(),
        'tpm-enabled': z
          .boolean()
          .meta({ description: 'Enable Trusted Platform Module (TPM)' })
          .exactOptional(),
        'deploy-target': DeployTargetRefSchema.meta({
          description: 'Instance Deploy Target',
        }).exactOptional(),
        'ipv6-enabled': z
          .boolean()
          .meta({ description: 'Enable IPv6. DEPRECATED: use `public-ip-assignments`.' })
          .exactOptional(),
        'disk-size': z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(10n).max(51200n))
          .meta({ description: 'Instance disk size in GiB' }),
        'ssh-keys': z
          .array(SshKeyRefSchema)
          .refine((val) => new Set(val).size === val.length)
          .meta({ description: 'Instance SSH Keys' })
          .exactOptional(),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInstanceInstanceIdRevertSnapshot: t.procedure
    .input(z.object({ 'instance-id': z.uuid(), id: z.uuid().meta({ description: 'Snapshot ID' }) }))
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
