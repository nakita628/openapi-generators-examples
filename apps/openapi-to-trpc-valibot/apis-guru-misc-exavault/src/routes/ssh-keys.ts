import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { SSHKeyCollectionResponseSchema, SSHKeyResponseSchema } from '../components'

const t = initTRPC.create()

export const sshKeysRouter = t.router({
  getSshKeys: t.procedure
    .input(
      v.partial(
        v.object({
          userId: v.string(),
          limit: v.pipe(v.number(), v.integer()),
          offset: v.pipe(v.number(), v.integer()),
        }),
      ),
    )
    .output(SSHKeyCollectionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSshKeys: t.procedure
    .input(
      v.object({
        publicKey: v.pipe(
          v.string(),
          v.description(
            'Public Key to provide ExaVault. You can provide the Public Key as formatted from the ssh-keygen command or a standard rfc-4716 format. ',
          ),
        ),
        userId: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('ID of the user to assign the new key to. '),
        ),
      }),
    )
    .output(SSHKeyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSshKeysId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(SSHKeyResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSshKeysId: t.procedure.input(v.object({ id: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
