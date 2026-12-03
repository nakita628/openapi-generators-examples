import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { MachineSchema, MachineScopeSchema } from '../components'

const t = initTRPC.create()

export const machinesRouter = t.router({
  getMachines: t.procedure
    .input(
      z.object({
        limit: z.int().min(1).max(500).default(10).exactOptional(),
        offset: z.int().min(0).default(0).exactOptional(),
        query: z.string().exactOptional(),
        order_by: z.string().default('-created_at').exactOptional(),
      }),
    )
    .output(
      z.object({
        data: z.array(MachineSchema),
        total_count: z.int().meta({ description: 'Total number of machines' }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMachines: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMachinesMachineId: t.procedure
    .input(z.object({ machine_id: z.string() }))
    .output(MachineSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMachinesMachineId: t.procedure
    .input(z.object({ machine_id: z.string() }))
    .output(
      z.object({
        object: z
          .literal('machine')
          .meta({ description: "String representing the object's type." }),
        id: z.string().meta({ description: 'The ID of the deleted machine' }),
        deleted: z
          .literal(true)
          .meta({ description: 'Whether the machine was successfully deleted' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchMachinesMachineId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMachinesMachineIdSecretKey: t.procedure
    .input(z.object({ machine_id: z.string() }))
    .output(
      z.object({
        object: z
          .literal('machine_secret_key')
          .meta({ description: "String representing the object's type." }),
        secret: z.string().meta({ description: 'The secret key for the machine.', readOnly: true }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMachinesMachineIdSecretKeyRotate: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMachinesMachineIdScopes: t.procedure
    .input(
      z.object({
        machine_id: z.string(),
        to_machine_id: z
          .string()
          .meta({
            description: 'The ID of the machine that will be scoped to the current machine',
          }),
      }),
    )
    .output(MachineScopeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMachinesMachineIdScopesOtherMachineId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
