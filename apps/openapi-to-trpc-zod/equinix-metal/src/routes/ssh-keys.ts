import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { SSHKeyListSchema, SSHKeySchema } from '../components'

const t = initTRPC.create()

export const sshKeysRouter = t.router({
  getSshKeys: t.procedure
    .input(
      z.object({
        search: z.string().exactOptional(),
        include: z.array(z.string()).exactOptional(),
      }),
    )
    .output(SSHKeyListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSshKeys: t.procedure
    .input(
      z.object({
        include: z.array(z.string()).exactOptional(),
        instances_ids: z
          .array(z.uuid())
          .meta({
            description:
              'List of instance UUIDs to associate SSH key with, when empty array is sent all instances belonging\n      to entity will be included',
          })
          .exactOptional(),
        key: z.string().exactOptional(),
        label: z.string().exactOptional(),
        tags: z.array(z.string()).exactOptional(),
      }),
    )
    .output(SSHKeySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSshKeysId: t.procedure
    .input(z.object({ id: z.uuid(), include: z.array(z.string()).exactOptional() }))
    .output(SSHKeySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSshKeysId: t.procedure
    .input(
      z.object({
        id: z.uuid(),
        include: z.array(z.string()).exactOptional(),
        key: z.string().exactOptional(),
        label: z.string().exactOptional(),
        tags: z.array(z.string()).exactOptional(),
      }),
    )
    .output(SSHKeySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSshKeysId: t.procedure.input(z.object({ id: z.uuid() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
