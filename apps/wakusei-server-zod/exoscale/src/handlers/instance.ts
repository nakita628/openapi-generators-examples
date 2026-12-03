import { os } from '@orpc/server'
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

export const postInstanceIdCreateSnapshot = os
  .route({
    method: 'POST',
    path: '/instance/{id}:create-snapshot',
    tags: ['instance', 'snapshot'],
    summary: 'Create a Snapshot of a Compute instance',
    successDescription: '200',
  })
  .input(z.object({ id: z.uuid() }))
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getInstanceIdPassword = os
  .route({
    method: 'GET',
    path: '/instance/{id}:password',
    tags: ['instance'],
    summary: 'Reveal the password used during instance creation or the latest password reset.',
    description:
      'Reveal the password used during instance creation or the latest password reset.\n            This is only available for VMs created against templates having the `password-enabled`\n            property set to `true`.\n\n            Passwords are transiently stored for at most 24 hours and intended to be retrieved shortly after\n            creation or resets.',
    successDescription: '200',
  })
  .input(z.object({ id: z.uuid() }))
  .output(InstancePasswordSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putInstanceIdResizeDisk = os
  .route({
    method: 'PUT',
    path: '/instance/{id}:resize-disk',
    tags: ['instance'],
    summary: 'Resize a Compute instance disk',
    description:
      "This operation resizes a Compute instance's disk volume. Note: the disk can only grow, cannot be shrunk.",
    successDescription: '200',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putInstanceIdResetPassword = os
  .route({
    method: 'PUT',
    path: '/instance/{id}:reset-password',
    tags: ['instance'],
    summary: 'Reset a compute instance password',
    successDescription: '200',
  })
  .input(z.object({ id: z.uuid() }))
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putInstanceIdStart = os
  .route({
    method: 'PUT',
    path: '/instance/{id}:start',
    tags: ['instance'],
    summary: 'Start a Compute instance',
    description:
      'This operation starts a virtual machine, potentially using a rescue profile if specified',
    successDescription: '200',
  })
  .input(
    z.object({
      id: z.uuid(),
      'rescue-profile': z
        .enum(['netboot-efi', 'netboot'])
        .meta({
          description: 'Boot in Rescue Mode, using named profile (supported: netboot, netboot-efi)',
        })
        .exactOptional(),
    }),
  )
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postInstanceIdEnableTpm = os
  .route({
    method: 'POST',
    path: '/instance/{id}:enable-tpm',
    tags: ['instance'],
    summary: 'Enable tpm for the instance.',
    successDescription: '200',
  })
  .input(z.object({ id: z.uuid() }))
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putInstanceIdScale = os
  .route({
    method: 'PUT',
    path: '/instance/{id}:scale',
    tags: ['instance'],
    summary: 'Scale a Compute instance to a new Instance Type',
    description:
      "This operation changes the Compute instance's type. Note: the new Instance Type must be within the same family (e.g. a standard instance cannot be scaled to gpu2 or storage).",
    successDescription: '200',
  })
  .input(z.object({ id: z.uuid(), 'instance-type': InstanceTypeRefSchema }))
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putInstanceIdStop = os
  .route({
    method: 'PUT',
    path: '/instance/{id}:stop',
    tags: ['instance'],
    summary: 'Stop a Compute instance',
    successDescription: '200',
  })
  .input(z.object({ id: z.uuid() }))
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putInstanceIdAddProtection = os
  .route({
    method: 'PUT',
    path: '/instance/{id}:add-protection',
    tags: ['instance'],
    summary: 'Set instance destruction protection',
    successDescription: '200',
  })
  .input(z.object({ id: z.uuid() }))
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteInstanceIdField = os
  .route({
    method: 'DELETE',
    path: '/instance/{id}/{field}',
    tags: ['instance'],
    summary: 'Reset Instance field',
    successDescription: '200',
  })
  .input(z.object({ id: z.uuid(), field: z.literal('labels') }))
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putInstanceIdRemoveProtection = os
  .route({
    method: 'PUT',
    path: '/instance/{id}:remove-protection',
    tags: ['instance'],
    summary: 'Remove instance destruction protection',
    successDescription: '200',
  })
  .input(z.object({ id: z.uuid() }))
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putInstanceIdReset = os
  .route({
    method: 'PUT',
    path: '/instance/{id}:reset',
    tags: ['instance'],
    summary: 'Reset a Compute instance to a base/target template',
    description:
      'This operation re-installs a Compute instance to a base template. If target template is provided it will be used to recreated instance from. Warning: the operation wipes all data stored on the disk.',
    successDescription: '200',
  })
  .input(
    z.object({
      id: z.uuid(),
      template: TemplateRefSchema.exactOptional(),
      'disk-size': z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64().min(10n).max(51200n))
        .meta({ description: 'Instance disk size in GiB' })
        .exactOptional(),
    }),
  )
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getInstanceId = os
  .route({
    method: 'GET',
    path: '/instance/{id}',
    tags: ['instance'],
    summary: 'Retrieve Compute instance details',
    successDescription: '200',
  })
  .input(z.object({ id: z.uuid() }))
  .output(InstanceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putInstanceId = os
  .route({
    method: 'PUT',
    path: '/instance/{id}',
    tags: ['instance'],
    summary: 'Update a Compute instance',
    successDescription: '200',
  })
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
      'public-ip-assignment': PublicIpAssignmentSchema.exactOptional(),
      labels: LabelsSchema.exactOptional(),
      'application-consistent-snapshot-enabled': z
        .boolean()
        .meta({ description: 'Enable/Disable Application Consistent Snapshot for Instance' })
        .exactOptional(),
    }),
  )
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteInstanceId = os
  .route({
    method: 'DELETE',
    path: '/instance/{id}',
    tags: ['instance'],
    summary: 'Delete a Compute instance',
    successDescription: '200',
  })
  .input(z.object({ id: z.uuid() }))
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putInstanceIdReboot = os
  .route({
    method: 'PUT',
    path: '/instance/{id}:reboot',
    tags: ['instance'],
    summary: 'Reboot a Compute instance',
    successDescription: '200',
  })
  .input(z.object({ id: z.uuid() }))
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getInstance = os
  .route({
    method: 'GET',
    path: '/instance',
    tags: ['instance'],
    summary: 'List Compute instances',
    successDescription: '200',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postInstance = os
  .route({
    method: 'POST',
    path: '/instance',
    tags: ['instance'],
    summary: 'Create a Compute instance',
    successDescription: '200',
  })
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
      'secureboot-enabled': z.boolean().meta({ description: 'Enable secure boot' }).exactOptional(),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postInstanceInstanceIdRevertSnapshot = os
  .route({
    method: 'POST',
    path: '/instance/{instance-id}:revert-snapshot',
    tags: ['instance'],
    summary: 'Revert a snapshot for an instance',
    description:
      'This operation reverts the snapshot to the Compute instance volume, restoring stored data as it was at the time of the snapshot.\nThe Compute instance must be previously stopped.',
    successDescription: '200',
  })
  .input(z.object({ 'instance-id': z.uuid(), id: z.uuid().meta({ description: 'Snapshot ID' }) }))
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
