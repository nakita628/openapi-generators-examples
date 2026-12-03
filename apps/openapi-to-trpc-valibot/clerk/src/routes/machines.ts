import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { MachineSchema, MachineScopeSchema } from '../components'

const t = initTRPC.create()

export const machinesRouter = t.router({
  getMachines: t.procedure
    .input(
      v.object({
        limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(500)), 10),
        offset: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0)), 0),
        query: v.optional(v.string()),
        order_by: v.optional(v.string(), '-created_at'),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMachines: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMachinesMachineId: t.procedure
    .input(v.object({ machine_id: v.string() }))
    .output(MachineSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMachinesMachineId: t.procedure
    .input(v.object({ machine_id: v.string() }))
    .output(
      v.object({
        object: v.pipe(
          v.literal('machine'),
          v.description("String representing the object's type."),
        ),
        id: v.pipe(v.string(), v.description('The ID of the deleted machine')),
        deleted: v.pipe(
          v.literal(true),
          v.description('Whether the machine was successfully deleted'),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchMachinesMachineId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMachinesMachineIdSecretKey: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMachinesMachineIdSecretKeyRotate: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMachinesMachineIdScopes: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMachinesMachineIdScopesOtherMachineId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
