import { os } from '@orpc/server'
import * as z from 'zod'
import { MachineSchema, MachineScopeSchema } from '../components'

export const getMachines = os
  .route({
    method: 'GET',
    path: '/machines',
    tags: ['Machines'],
    summary: 'Get a list of machines for an instance',
    description:
      'This request returns the list of machines for an instance. The machines are\nordered by descending creation date (i.e. most recent machines will be\nreturned first)',
    successDescription: 'Success',
  })
  .input(
    z.object({
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(500),
        )
        .default(10)
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        )
        .default(0)
        .exactOptional(),
      query: z.preprocess((val) => (val === '' ? undefined : val), z.string()).exactOptional(),
      order_by: z.string().default('-created_at').exactOptional(),
    }),
  )
  .output(
    z.object({
      data: z.array(MachineSchema),
      total_count: z.int().meta({ description: 'Total number of machines' }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMachines = os
  .route({
    method: 'POST',
    path: '/machines',
    tags: ['Machines'],
    summary: 'Create a machine',
    description: 'Creates a new machine.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      name: z.string().min(1).max(255).meta({ description: 'The name of the machine' }),
      scoped_machines: z
        .array(z.string())
        .max(150)
        .meta({
          description:
            'Array of machine IDs that this machine will have access to. Maximum of 150 scopes per machine.',
        })
        .exactOptional(),
      default_token_ttl: z
        .int()
        .min(1)
        .max(315360000)
        .default(3600)
        .meta({
          description:
            'The default time-to-live (TTL) in seconds for tokens created by this machine. Must be at least 1 second.',
        })
        .exactOptional(),
    }),
  )
  .output(
    z.intersection(
      MachineSchema,
      z.object({
        secret_key: z
          .string()
          .meta({
            description: 'The secret key for the machine, only returned upon creation.',
            readOnly: true,
          }),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMachinesMachineId = os
  .route({
    method: 'GET',
    path: '/machines/{machine_id}',
    tags: ['Machines'],
    summary: 'Retrieve a machine',
    description: 'Returns the details of a machine.',
    successDescription: 'Success',
  })
  .input(z.object({ machine_id: z.string() }))
  .output(MachineSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteMachinesMachineId = os
  .route({
    method: 'DELETE',
    path: '/machines/{machine_id}',
    tags: ['Machines'],
    summary: 'Delete a machine',
    description: 'Deletes a machine.',
    successDescription: 'Success',
  })
  .input(z.object({ machine_id: z.string() }))
  .output(
    z.object({
      object: z.literal('machine').meta({ description: "String representing the object's type." }),
      id: z.string().meta({ description: 'The ID of the deleted machine' }),
      deleted: z
        .literal(true)
        .meta({ description: 'Whether the machine was successfully deleted' }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchMachinesMachineId = os
  .route({
    method: 'PATCH',
    path: '/machines/{machine_id}',
    tags: ['Machines'],
    summary: 'Update a machine',
    description: 'Updates an existing machine.\nOnly the provided fields will be updated.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      machine_id: z.string(),
      name: z
        .string()
        .min(1)
        .max(255)
        .meta({ description: 'The name of the machine' })
        .exactOptional(),
      default_token_ttl: z
        .int()
        .min(1)
        .max(315360000)
        .meta({
          description:
            'The default time-to-live (TTL) in seconds for tokens created by this machine. Must be at least 1 second.',
        })
        .exactOptional(),
    }),
  )
  .output(MachineSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMachinesMachineIdSecretKey = os
  .route({
    method: 'GET',
    path: '/machines/{machine_id}/secret_key',
    tags: ['Machines'],
    summary: 'Retrieve a machine secret key',
    description: 'Returns the secret key for a machine.',
    successDescription: 'Success',
  })
  .input(z.object({ machine_id: z.string() }))
  .output(
    z.object({
      object: z
        .literal('machine_secret_key')
        .meta({ description: "String representing the object's type." }),
      secret: z.string().meta({ description: 'The secret key for the machine.', readOnly: true }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMachinesMachineIdSecretKeyRotate = os
  .route({
    method: 'POST',
    path: '/machines/{machine_id}/secret_key/rotate',
    tags: ['Machines'],
    summary: "Rotate a machine's secret key",
    description:
      "Rotates the machine's secret key.\nWhen the secret key is rotated, make sure to update it in your machine/application.\nThe previous secret key will remain valid for the duration specified by the previous_token_ttl parameter.",
    successDescription: 'Success',
  })
  .input(
    z.object({
      machine_id: z.string(),
      previous_token_ttl: z
        .int()
        .min(0)
        .max(28800)
        .meta({
          description:
            'The time in seconds that the previous secret key will remain valid after rotation.\nThis ensures a graceful transition period for updating applications with the new secret key.\nSet to 0 to immediately expire the previous key. Maximum value is 8 hours (28800 seconds).',
        }),
    }),
  )
  .output(
    z.object({
      object: z
        .literal('machine_secret_key')
        .meta({ description: "String representing the object's type." }),
      secret: z.string().meta({ description: 'The secret key for the machine.', readOnly: true }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMachinesMachineIdScopes = os
  .route({
    method: 'POST',
    path: '/machines/{machine_id}/scopes',
    tags: ['Machines'],
    summary: 'Create a machine scope',
    description:
      'Creates a new machine scope, allowing the specified machine to access another machine.\nMaximum of 150 scopes per machine.',
    successDescription: 'Machine scope created successfully for a machine',
  })
  .input(
    z.object({
      machine_id: z.string(),
      to_machine_id: z
        .string()
        .meta({ description: 'The ID of the machine that will be scoped to the current machine' }),
    }),
  )
  .output(MachineScopeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteMachinesMachineIdScopesOtherMachineId = os
  .route({
    method: 'DELETE',
    path: '/machines/{machine_id}/scopes/{other_machine_id}',
    tags: ['Machines'],
    summary: 'Delete a machine scope',
    description: 'Deletes a machine scope, removing access from one machine to another.',
    successDescription: 'Machine scope deleted successfully for a machine',
  })
  .input(z.object({ machine_id: z.string(), other_machine_id: z.string() }))
  .output(
    z.object({
      object: z
        .literal('machine_scope')
        .meta({ description: "String representing the object's type." }),
      from_machine_id: z
        .string()
        .meta({ description: 'The ID of the machine that had access to the target machine' }),
      to_machine_id: z
        .string()
        .meta({ description: 'The ID of the machine that was being accessed' }),
      deleted: z
        .literal(true)
        .meta({ description: 'Whether the machine scope was successfully deleted' }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
