import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { OperationSchema, SnapshotSchema } from '../components'

const t = initTRPC.create()

export const snapshotRouter = t.router({
  postSnapshotIdExport: t.procedure
    .input(z.object({ id: z.uuid() }))
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSnapshotId: t.procedure
    .input(z.object({ id: z.uuid() }))
    .output(SnapshotSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSnapshotId: t.procedure
    .input(z.object({ id: z.uuid() }))
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSnapshot: t.procedure
    .output(z.object({ snapshots: z.array(SnapshotSchema).exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSnapshotIdPromote: t.procedure
    .input(
      z.object({
        id: z.uuid(),
        name: z.string().min(1).max(255).meta({ description: 'Template name' }),
        description: z
          .string()
          .max(4096)
          .meta({ description: 'Template description' })
          .exactOptional(),
        'default-user': z
          .string()
          .min(1)
          .max(255)
          .meta({ description: 'Template default user' })
          .exactOptional(),
        'ssh-key-enabled': z
          .boolean()
          .meta({ description: 'Enable SSH key-based login in the template' })
          .exactOptional(),
        'password-enabled': z
          .boolean()
          .meta({ description: 'Enable password-based login in the template' })
          .exactOptional(),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
