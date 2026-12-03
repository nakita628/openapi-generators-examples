import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 500 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(500),
            ),
            '10',
          ),
          v.metadata({ default: 10 }),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
      ),
      query: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.string(),
        ),
      ),
      order_by: v.optional(v.optional(v.string(), '-created_at')),
    }),
  )
  .output(
    v.object({
      data: v.array(MachineSchema),
      total_count: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Total number of machines'),
      ),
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
    v.object({
      name: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
        v.description('The name of the machine'),
      ),
      scoped_machines: v.optional(
        v.pipe(
          v.pipe(v.array(v.string()), v.maxLength(150)),
          v.description(
            'Array of machine IDs that this machine will have access to. Maximum of 150 scopes per machine.',
          ),
        ),
      ),
      default_token_ttl: v.pipe(
        v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(315360000)), 3600),
        v.description(
          'The default time-to-live (TTL) in seconds for tokens created by this machine. Must be at least 1 second.',
        ),
      ),
    }),
  )
  .output(
    v.intersect([
      MachineSchema,
      v.object({
        secret_key: v.pipe(
          v.string(),
          v.description('The secret key for the machine, only returned upon creation.'),
          v.metadata({ readOnly: true }),
        ),
      }),
    ]),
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
  .input(v.object({ machine_id: v.string() }))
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
  .input(v.object({ machine_id: v.string() }))
  .output(
    v.object({
      object: v.pipe(v.literal('machine'), v.description("String representing the object's type.")),
      id: v.pipe(v.string(), v.description('The ID of the deleted machine')),
      deleted: v.pipe(
        v.literal(true),
        v.description('Whether the machine was successfully deleted'),
      ),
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
    v.object({
      machine_id: v.string(),
      name: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
          v.description('The name of the machine'),
        ),
      ),
      default_token_ttl: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(315360000)),
          v.description(
            'The default time-to-live (TTL) in seconds for tokens created by this machine. Must be at least 1 second.',
          ),
        ),
      ),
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
  .input(v.object({ machine_id: v.string() }))
  .output(
    v.object({
      object: v.pipe(
        v.literal('machine_secret_key'),
        v.description("String representing the object's type."),
      ),
      secret: v.pipe(
        v.string(),
        v.description('The secret key for the machine.'),
        v.metadata({ readOnly: true }),
      ),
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
    v.object({
      machine_id: v.string(),
      previous_token_ttl: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(28800)),
        v.description(
          'The time in seconds that the previous secret key will remain valid after rotation.\nThis ensures a graceful transition period for updating applications with the new secret key.\nSet to 0 to immediately expire the previous key. Maximum value is 8 hours (28800 seconds).',
        ),
      ),
    }),
  )
  .output(
    v.object({
      object: v.pipe(
        v.literal('machine_secret_key'),
        v.description("String representing the object's type."),
      ),
      secret: v.pipe(
        v.string(),
        v.description('The secret key for the machine.'),
        v.metadata({ readOnly: true }),
      ),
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
    v.object({
      machine_id: v.string(),
      to_machine_id: v.pipe(
        v.string(),
        v.description('The ID of the machine that will be scoped to the current machine'),
      ),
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
  .input(v.object({ machine_id: v.string(), other_machine_id: v.string() }))
  .output(
    v.object({
      object: v.pipe(
        v.literal('machine_scope'),
        v.description("String representing the object's type."),
      ),
      from_machine_id: v.pipe(
        v.string(),
        v.description('The ID of the machine that had access to the target machine'),
      ),
      to_machine_id: v.pipe(
        v.string(),
        v.description('The ID of the machine that was being accessed'),
      ),
      deleted: v.pipe(
        v.literal(true),
        v.description('Whether the machine scope was successfully deleted'),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
