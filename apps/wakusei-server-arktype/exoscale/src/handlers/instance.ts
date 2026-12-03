import { os } from '@orpc/server'
import { type } from 'arktype'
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
  .input(type({ id: type('string.uuid') }))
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
  .input(type({ id: type('string.uuid') }))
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
    type({
      id: type('string.uuid'),
      'disk-size': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 10n || ctx.mustBe('at least 10'))
        .narrow((data, ctx) => data <= 51200n || ctx.mustBe('at most 51200'))
        .describe('Instance disk size in GiB'),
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
  .input(type({ id: type('string.uuid') }))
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
    type({
      id: type('string.uuid'),
      'rescue-profile?': type("'netboot-efi' | 'netboot'").describe(
        'Boot in Rescue Mode, using named profile (supported: netboot, netboot-efi)',
      ),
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
  .input(type({ id: type('string.uuid') }))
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
  .input(type({ id: type('string.uuid'), 'instance-type': InstanceTypeRefSchema }))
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
  .input(type({ id: type('string.uuid') }))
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
  .input(type({ id: type('string.uuid') }))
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
  .input(type({ id: type('string.uuid'), field: type("'labels'") }))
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
  .input(type({ id: type('string.uuid') }))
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
    type({
      id: type('string.uuid'),
      'template?': TemplateRefSchema,
      'disk-size?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 10n || ctx.mustBe('at least 10'))
        .narrow((data, ctx) => data <= 51200n || ctx.mustBe('at most 51200'))
        .describe('Instance disk size in GiB'),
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
  .input(type({ id: type('string.uuid') }))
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
    type({
      id: type('string.uuid'),
      'name?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('Instance name'),
      'user-data?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 32768 || ctx.mustBe('at most 32768 characters'))
        .describe('Instance Cloud-init user-data (base64 encoded)'),
      'public-ip-assignment?': PublicIpAssignmentSchema,
      'labels?': LabelsSchema,
      'application-consistent-snapshot-enabled?': type('boolean').describe(
        'Enable/Disable Application Consistent Snapshot for Instance',
      ),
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
  .input(type({ id: type('string.uuid') }))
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
  .input(type({ id: type('string.uuid') }))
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
    type({
      'manager-id?': type('string.uuid'),
      'manager-type?': type("'instance-pool'"),
      'ip-address?': type('string'),
      'labels?': type('string'),
    }),
  )
  .output(
    type({
      'instances?': type(
        type({
          'public-ip-assignment?': PublicIpAssignmentSchema.describe(
            'Instance public IP assignment',
          ),
          'labels?': LabelsSchema.describe('Resource labels'),
          'security-groups?': type(SecurityGroupSchema)
            .array()
            .describe('Instance Security Groups'),
          'name?': type('string')
            .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
            .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
            .describe('Instance name'),
          'instance-type?': InstanceTypeSchema.describe('Instance Type'),
          'private-networks?': type(
            type({
              'id?': type('string.uuid').describe('Private Network ID'),
              'mac-address?': type('string').describe('Private Network MAC address'),
            }).describe('Private Network'),
          )
            .array()
            .describe('Instance Private Networks'),
          'template?': TemplateSchema.describe('Instance Template'),
          'state?': InstanceStateSchema.describe('Instance state'),
          'ssh-key?': SshKeySchema.describe('Instance SSH Key'),
          'mac-address?': type('string').describe('Instance MAC address'),
          'manager?': ManagerSchema.describe('Instance manager'),
          'ipv6-address?': type('string').describe('Instance IPv6 address'),
          'id?': type('string.uuid').describe('Instance ID'),
          'ssh-keys?': type(SshKeySchema).array().describe('Instance SSH Keys'),
          'created-at?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe('Instance creation date'),
          'public-ip?': type('string.ip.v4').describe('Instance public IPv4 address'),
        }).describe('Instance'),
      ).array(),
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
    type({
      'application-consistent-snapshot-enabled?': type('boolean').describe(
        'Enable application-consistent snapshot for the instance',
      ),
      'anti-affinity-groups?': type(AntiAffinityGroupRefSchema)
        .array()
        .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
        .describe('Instance Anti-affinity Groups'),
      'public-ip-assignment?': PublicIpAssignmentSchema.describe(
        'Assign public IP to the Instance',
      ),
      'labels?': LabelsSchema.describe('Resource labels'),
      'auto-start?': type('boolean').describe('Start Instance on creation (default: true)'),
      'security-groups?': type(SecurityGroupRefSchema)
        .array()
        .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
        .describe('Instance Security Groups'),
      'name?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('Instance name'),
      'instance-type': InstanceTypeRefSchema.describe('Instance Type'),
      template: TemplateRefSchema.describe('Instance Template'),
      'secureboot-enabled?': type('boolean').describe('Enable secure boot'),
      'ssh-key?': SshKeyRefSchema.describe('Instance SSH Key'),
      'user-data?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 32768 || ctx.mustBe('at most 32768 characters'))
        .describe('Instance Cloud-init user-data (base64 encoded)'),
      'tpm-enabled?': type('boolean').describe('Enable Trusted Platform Module (TPM)'),
      'deploy-target?': DeployTargetRefSchema.describe('Instance Deploy Target'),
      'ipv6-enabled?': type('boolean').describe(
        'Enable IPv6. DEPRECATED: use `public-ip-assignments`.',
      ),
      'disk-size': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 10n || ctx.mustBe('at least 10'))
        .narrow((data, ctx) => data <= 51200n || ctx.mustBe('at most 51200'))
        .describe('Instance disk size in GiB'),
      'ssh-keys?': type(SshKeyRefSchema)
        .array()
        .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
        .describe('Instance SSH Keys'),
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
  .input(
    type({ 'instance-id': type('string.uuid'), id: type('string.uuid').describe('Snapshot ID') }),
  )
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
