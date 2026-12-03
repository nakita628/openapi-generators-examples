import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { OperationSchema, SshKeySchema } from '../components'

const t = initTRPC.create()

export const sshKeyRouter = t.router({
  getSshKeyName: t.procedure
    .input(v.object({ name: v.string() }))
    .output(SshKeySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSshKeyName: t.procedure
    .input(v.object({ name: v.string() }))
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSshKey: t.procedure
    .output(v.partial(v.object({ 'ssh-keys': v.array(SshKeySchema) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSshKey: t.procedure
    .input(
      v.object({
        name: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-zA-Z0-9]{1}[a-zA-Z0-9._-]{0,254}$/)),
          v.description('SSH key name'),
        ),
        'public-key': v.pipe(v.string(), v.description('Public key value')),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
