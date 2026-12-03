import { os } from '@orpc/server'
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

export const postInstanceIdCreateSnapshot = os
  .route({
    method: 'POST',
    path: '/instance/{id}:create-snapshot',
    tags: ['instance', 'snapshot'],
    summary: 'Create a Snapshot of a Compute instance',
    successDescription: '200',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putInstanceIdResetPassword = os
  .route({
    method: 'PUT',
    path: '/instance/{id}:reset-password',
    tags: ['instance'],
    summary: 'Reset a compute instance password',
    successDescription: '200',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postInstanceIdEnableTpm = os
  .route({
    method: 'POST',
    path: '/instance/{id}:enable-tpm',
    tags: ['instance'],
    summary: 'Enable tpm for the instance.',
    successDescription: '200',
  })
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
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      'instance-type': InstanceTypeRefSchema,
    }),
  )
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putInstanceIdAddProtection = os
  .route({
    method: 'PUT',
    path: '/instance/{id}:add-protection',
    tags: ['instance'],
    summary: 'Set instance destruction protection',
    successDescription: '200',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteInstanceIdField = os
  .route({
    method: 'DELETE',
    path: '/instance/{id}/{field}',
    tags: ['instance'],
    summary: 'Reset Instance field',
    successDescription: '200',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putInstanceIdRemoveProtection = os
  .route({
    method: 'PUT',
    path: '/instance/{id}:remove-protection',
    tags: ['instance'],
    summary: 'Remove instance destruction protection',
    successDescription: '200',
  })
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
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      template: v.optional(TemplateRefSchema),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getInstanceId = os
  .route({
    method: 'GET',
    path: '/instance/{id}',
    tags: ['instance'],
    summary: 'Retrieve Compute instance details',
    successDescription: '200',
  })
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
      'public-ip-assignment': v.optional(PublicIpAssignmentSchema),
      labels: v.optional(LabelsSchema),
      'application-consistent-snapshot-enabled': v.optional(
        v.pipe(
          v.boolean(),
          v.description('Enable/Disable Application Consistent Snapshot for Instance'),
        ),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putInstanceIdReboot = os
  .route({
    method: 'PUT',
    path: '/instance/{id}:reboot',
    tags: ['instance'],
    summary: 'Reboot a Compute instance',
    successDescription: '200',
  })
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
    v.object({
      'manager-id': v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      'manager-type': v.optional(v.literal('instance-pool')),
      'ip-address': v.optional(v.string()),
      labels: v.optional(v.string()),
    }),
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
        v.pipe(v.boolean(), v.description('Enable IPv6. DEPRECATED: use `public-ip-assignments`.')),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })
