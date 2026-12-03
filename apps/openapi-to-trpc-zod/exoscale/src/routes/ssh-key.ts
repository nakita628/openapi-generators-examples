import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { OperationSchema, SshKeySchema } from '../components'

const t = initTRPC.create()

export const sshKeyRouter = t.router({
  getSshKeyName: t.procedure
    .input(z.object({ name: z.string() }))
    .output(SshKeySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSshKeyName: t.procedure
    .input(z.object({ name: z.string() }))
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSshKey: t.procedure
    .output(z.object({ 'ssh-keys': z.array(SshKeySchema).exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSshKey: t.procedure
    .input(
      z.object({
        name: z
          .string()
          .regex(/^[a-zA-Z0-9]{1}[a-zA-Z0-9._-]{0,254}$/)
          .meta({ description: 'SSH key name' }),
        'public-key': z.string().meta({ description: 'Public key value' }),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
