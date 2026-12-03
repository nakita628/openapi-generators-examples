import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { SftpHostKeyEntitySchema } from '../components'

const t = initTRPC.create()

export const sftpHostKeysRouter = t.router({
  getSftpHostKeys: t.procedure
    .input(z.object({ cursor: z.string().exactOptional(), per_page: z.int32().exactOptional() }))
    .output(z.array(SftpHostKeyEntitySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSftpHostKeys: t.procedure.output(SftpHostKeyEntitySchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getSftpHostKeysId: t.procedure
    .input(z.object({ id: z.int32() }))
    .output(SftpHostKeyEntitySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSftpHostKeysId: t.procedure.input(z.object({ id: z.int32() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchSftpHostKeysId: t.procedure
    .input(z.object({ id: z.int32() }))
    .output(SftpHostKeyEntitySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
