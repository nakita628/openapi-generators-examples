import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 500'),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'query?': type('unknown')
        .pipe((data) => (data === '' ? undefined : data))
        .to('string'),
      'order_by?': type('string'),
    }),
  )
  .output(
    type({
      data: type(MachineSchema).array(),
      total_count: type('number.integer').describe('Total number of machines'),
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
    type({
      name: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('The name of the machine'),
      'scoped_machines?': type('string[]')
        .and(type('unknown[] <= 150'))
        .describe(
          'Array of machine IDs that this machine will have access to. Maximum of 150 scopes per machine.',
        ),
      'default_token_ttl?': type('number.integer >= 1 & number.integer <= 315360000').describe(
        'The default time-to-live (TTL) in seconds for tokens created by this machine. Must be at least 1 second.',
      ),
    }),
  )
  .output(
    type(MachineSchema).and(
      type({
        secret_key: type('string').describe(
          'The secret key for the machine, only returned upon creation.',
        ),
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
  .input(type({ machine_id: type('string') }))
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
  .input(type({ machine_id: type('string') }))
  .output(
    type({
      object: type("'machine'").describe("String representing the object's type."),
      id: type('string').describe('The ID of the deleted machine'),
      deleted: type('true').describe('Whether the machine was successfully deleted'),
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
    type({
      machine_id: type('string'),
      'name?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('The name of the machine'),
      'default_token_ttl?': type('number.integer >= 1 & number.integer <= 315360000').describe(
        'The default time-to-live (TTL) in seconds for tokens created by this machine. Must be at least 1 second.',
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
  .input(type({ machine_id: type('string') }))
  .output(
    type({
      object: type("'machine_secret_key'").describe("String representing the object's type."),
      secret: type('string').describe('The secret key for the machine.'),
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
    type({
      machine_id: type('string'),
      previous_token_ttl: type('number.integer >= 0 & number.integer <= 28800').describe(
        'The time in seconds that the previous secret key will remain valid after rotation.\nThis ensures a graceful transition period for updating applications with the new secret key.\nSet to 0 to immediately expire the previous key. Maximum value is 8 hours (28800 seconds).',
      ),
    }),
  )
  .output(
    type({
      object: type("'machine_secret_key'").describe("String representing the object's type."),
      secret: type('string').describe('The secret key for the machine.'),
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
    type({
      machine_id: type('string'),
      to_machine_id: type('string').describe(
        'The ID of the machine that will be scoped to the current machine',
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
  .input(type({ machine_id: type('string'), other_machine_id: type('string') }))
  .output(
    type({
      object: type("'machine_scope'").describe("String representing the object's type."),
      from_machine_id: type('string').describe(
        'The ID of the machine that had access to the target machine',
      ),
      to_machine_id: type('string').describe('The ID of the machine that was being accessed'),
      deleted: type('true').describe('Whether the machine scope was successfully deleted'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
